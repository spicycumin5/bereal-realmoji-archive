const $ = (selector, root = document) => root.querySelector(selector);
const screen_ = $("#screen");
const overlay = $("#overlay");
const toast = $("#toast");

const DEPTH = { feed: 0, memories: 0, profile: 1, archive: 2, face: 3 };

const state = {
  faces: REALMOJIS,
  reactions: {},      // feed post id -> RealMoji id
  tray: null,         // feed post id with its reaction menu open
  filter: "all",
  find: null,         // RealMoji to point out when the archive opens
  landed: null,       // feed post id whose reaction was just sent
  camera: null,
  shots: 0,
};

/* Helpers */

const photo = (image, drawing, alt, className = "") =>
  `<span class="photo ${className}" role="img" aria-label="${alt}">${image ? `<img src="${image}" alt="">` : drawing}</span>`;

const personPhoto = (person, className = "round") =>
  photo(person.image, drawFace(person, { expression: "happy", bg: "#8fa7b5" }), person.name, className);

const realmoji = (face, person = ME) =>
  `<span class="realmoji">${photo(face.image, drawFace(person, face.shot), `${EMOJI_NAMES[face.emoji]} RealMoji`, "round")}<span class="emoji" aria-hidden="true">${face.emoji}</span></span>`;

const icon = (path) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`;
const BACK = icon(`<path d="M20 12H4M11 5l-7 7 7 7"/>`);
const SEND = `<svg viewBox="0 0 20 20" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M1 2L19 10L1 18L5 10Z"/></svg>`;
const SMILE = `<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#fff"/><circle cx="11" cy="13" r="2.100"/><circle cx="21" cy="13" r="2.100"/><path d="M9.500 19Q16 25.500 22.500 19" fill="none" stroke="#000" stroke-width="2.400" stroke-linecap="round"/></svg>`;
const FRIENDS_ICON = `<svg viewBox="0 0 28 20" width="28" height="20" fill="currentColor" aria-hidden="true"><circle cx="9.500" cy="5.500" r="4"/><path d="M1 18Q1 11.500 9.500 11.500T18 18Z"/><path d="M16 1.800A4 4 0 1 1 16 9.200Q18.600 5.500 16 1.800ZM20 18Q20 14 17.200 11.700Q27 11.500 27 18Z"/></svg>`;
const solid = (path) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">${path}</svg>`;
const BELL = solid(`<path d="M12 2.500a6.300 6.300 0 0 0-6.300 6.300c0 4.700-1.200 6.200-2.300 7.400-.6.700-.2 1.800.8 1.800h15.600c1 0 1.400-1.100.8-1.800-1.100-1.200-2.300-2.700-2.300-7.400A6.300 6.300 0 0 0 12 2.500ZM9.300 19.500a2.800 2.800 0 0 0 5.400 0Z"/>`);
const CLOSE = icon(`<path d="M5 5l14 14M19 5L5 19"/>`);
const LOCK = `<svg viewBox="0 0 10 13" width="9" height="12" aria-hidden="true"><rect y="5" width="10" height="8" rx="1.500" fill="currentColor"/><path d="M2.500 6V3.500a2.500 2.500 0 0 1 5 0V6" fill="none" stroke="currentColor" stroke-width="1.500"/></svg>`;

const dateOf = (daysAgo) => {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() - daysAgo);
  return date;
};
const monthOf = (daysAgo) => dateOf(daysAgo).toLocaleDateString("en-US", { month: "long", year: "numeric" });
const dayOf = (daysAgo) => {
  if (daysAgo < 2) return daysAgo ? "Yesterday" : "Today";
  const date = dateOf(daysAgo);
  const year = date.getFullYear() === new Date().getFullYear() ? undefined : "numeric";
  return date.toLocaleDateString("en-US", { month: "long", day: "numeric", year });
};

const faceById = (id) => state.faces.find((face) => face.id === id);
// A face is in the archive once it has been sent. `kept` covers one swapped for another reaction.
const archived = () =>
  state.faces.filter((face) => face.sentTo.length || face.kept).sort((a, b) => a.daysAgo - b.daysAgo);

const bar = (title) =>
  `<div class="bar"><button data-do="back" aria-label="Back">${BACK}</button><h1>${title}</h1></div>`;

/* Screens */

function feedScreen() {
  return `<div class="bar home"><button data-do="go" data-to="profile" data-key="profile" aria-label="Your profile">${personPhoto(ME)}</button><h1 class="logo">BeReal.</h1><span class="bell" aria-hidden="true">${BELL}</span></div>
    ${myPost()}${lookBacks()}${FEED.map(postCard).join("")}`;
}

function myPost() {
  const heads = MY_POST.reactions.map(([id, shot]) => realmoji({ emoji: "😃", shot }, FRIENDS[id])).join("");
  return `<section class="my-post">
    <span class="glow" aria-hidden="true">${MY_POST.image ? `<img src="${MY_POST.image}" alt="">` : drawScene(MY_POST.scene)}</span>
    <p class="tabs"><b>My Friends</b><span>Friends of Friends</span></p>
    <div class="shot">${photo(MY_POST.image, drawScene(MY_POST.scene), "Your BeReal")}${photo(MY_POST.selfieImage, drawFace(ME, MY_POST.selfie), "Your selfie", "selfie")}<div class="sent">${heads}</div>
      <span class="more" aria-hidden="true"><i>+</i>2 left</span></div>
    <p>${MY_POST.caption}</p><p class="quiet">${MY_POST.time}</p></section>`;
}

function lookBacks() {
  const found = LOOK_BACKS.map(([label, daysAgo]) => {
    for (const face of archived()) {
      const use = face.sentTo.find((item) => !item.gone && item[2] === daysAgo);
      if (use) return { label, face, use };
    }
  }).filter(Boolean);
  if (!found.length) return "";

  const cards = found.map(({ label, face, use: [friendId, scene, , image] }) => {
    const name = FRIENDS[friendId].name;
    return `<button data-do="go" data-to="face/${face.id}" data-key="look-${face.id}">
      <span class="pair">${photo(image, drawScene(scene), `${name}'s BeReal`)}${realmoji(face)}</span>
      <strong>${label}</strong><span class="quiet">${name}'s BeReal</span></button>`;
  }).join("");
  return `<section class="look-back"><h2>You made ${found.length === 1 ? "this face" : "these faces"}</h2><div>${cards}</div></section>`;
}

function dualPhoto(post) {
  const friend = FRIENDS[post.friend];
  return photo(post.image, drawScene(post.scene), `${friend.name}'s BeReal`) +
    photo(post.selfieImage, drawFace(friend, post.selfie), `${friend.name}'s selfie`, "selfie");
}

function postCard(post) {
  const friend = FRIENDS[post.friend];
  const mine = faceById(state.reactions[post.id]);
  const others = post.others.map(([id, emoji, shot]) => realmoji({ emoji, shot }, FRIENDS[id])).join("");
  return `<article class="post">
    <header>${personPhoto(friend)}<div><h3>${friend.name}</h3><p class="quiet">${post.info}</p></div><span class="dots" aria-hidden="true">•••</span></header>
    <div class="shot">${dualPhoto(post)}
      ${state.tray === post.id ? tray(mine) : `
        <div class="sent">${mine ? `<span class="mine ${state.landed === post.id ? "new" : ""}">${realmoji(mine)}</span>` : ""}${others}</div>
        <button class="smile" data-do="tray" data-post="${post.id}" data-key="smile-${post.id}" aria-label="React to ${friend.name}'s BeReal">${SMILE}</button>`}
    </div>
    ${post.caption ? `<p class="caption">${post.caption}</p>` : ""}
  </article>`;
}

function tray(mine) {
  const slots = EMOJIS.map((emoji) => {
    const face = state.faces.find((item) => item.inMenu && item.emoji === emoji);
    return face
      ? `<button data-do="send" data-face="${face.id}" data-key="slot-${emoji}" aria-pressed="${face === mine}" aria-label="${EMOJI_NAMES[emoji]}">${realmoji(face)}</button>`
      : `<button class="slot blank" data-do="camera" data-emoji="${emoji}" data-key="slot-${emoji}" aria-label="Take a ${EMOJI_NAMES[emoji]} RealMoji">${emoji}</button>`;
  }).join("");
  return `<div class="tray">${slots}<button class="slot instant" data-do="camera" data-emoji="${INSTANT}" data-key="slot-instant" aria-label="Take an Instant RealMoji">${INSTANT}</button></div>`;
}

function profileScreen() {
  const recent = archived().slice(0, 5);
  const heading = (title) => `<header><h2>${title}</h2><span class="quiet">${LOCK} Only visible to you</span></header>`;
  const days = MEMORIES.map((scene, i) => `<div class="day ${scene && i % 3 === 0 ? "on-time" : ""}">${scene ? photo(null, drawScene(scene), "Your BeReal") : ""}<span>${dateOf(i).getDate()}</span></div>`);
  return `${bar(ME.handle)}
    <div class="hero">${photo(ME.image, drawFace(ME, { expression: "happy", bg: "#83b6d3", place: "outside", top: "#e9e6df", zoom: 0.86 }), ME.name)}<div><h2>${ME.name}</h2><p class="quiet">${ME.place}</p></div></div>
    <section class="section">${heading("All Memories")}<div class="card"><p>Last 14 days</p><div class="days">${days.reverse().join("")}</div><button class="outline" data-do="go" data-to="memories">View all my Memories</button></div></section>
    <section class="section">${heading("All RealMojis")}<div class="card">${recent.length
      ? `<p>Most recent</p><div class="recent">${recent.map((face) => realmoji(face)).join("")}</div><button class="outline" data-do="go" data-to="archive" data-key="archive">View all my RealMojis</button>`
      : `<p>React to a friend's BeReal and your RealMoji will be kept here.</p>`}</div></section>`;
}

// Three months, newest at the bottom, as in the app.
function memoriesScreen() {
  const today = dateOf(0);
  const names = Object.keys(SCENES);
  const weekdays = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((day) => `<small>${day}</small>`).join("");
  const months = [2, 1, 0].map((back) => {
    const first = new Date(today.getFullYear(), today.getMonth() - back, 1, 12);
    const length = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    const days = Array.from({ length }, (_, i) => {
      const daysAgo = Math.round((today - new Date(first.getFullYear(), first.getMonth(), i + 1, 12)) / 86400000);
      const scene = daysAgo < 0 ? null : daysAgo < MEMORIES.length ? MEMORIES[daysAgo] : daysAgo % 6 ? names[(daysAgo * 7) % names.length] : null;
      const kind = daysAgo < 0 ? "future" : scene && daysAgo % 3 === 0 ? "on-time" : "";
      return `<div class="day ${kind}" ${i ? "" : `style="grid-column-start:${first.getDay() + 1}"`}>${scene ? photo(null, drawScene(scene), "Your BeReal") : ""}<span>${i + 1}</span></div>`;
    }).join("");
    return `<section class="month"><h2>${first.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</h2><div class="days">${weekdays}${days}</div></section>`;
  }).join("");
  return `<div class="bar"><span></span><h1>Memories</h1></div>${months}`;
}

function archiveScreen() {
  const all = archived();
  const shown = all.filter((face) => state.filter === "all" || face.emoji === state.filter);
  const months = new Map();
  shown.forEach((face) => {
    const month = monthOf(face.daysAgo);
    months.set(month, [...(months.get(month) || []), face]);
  });
  const filters = `<div class="filters" role="group" aria-label="Filter by emoji"><button class="all" data-do="filter" data-filter="all" data-key="filter-all" aria-pressed="${state.filter === "all"}">All</button>${[...EMOJIS, INSTANT]
    .map((emoji) => `<button data-do="filter" data-filter="${emoji}" data-key="filter-${emoji}" aria-pressed="${state.filter === emoji}" aria-label="${EMOJI_NAMES[emoji]}">${emoji}</button>`).join("")}</div>`;

  if (!all.length)
    return `${bar("RealMojis")}<div class="empty"><h2>No RealMojis yet</h2><p class="quiet">React to a friend's BeReal and your RealMoji will be kept here.</p><button class="button primary" data-do="go" data-to="feed">See friends' BeReals</button></div>`;
  if (!shown.length)
    return `${bar("RealMojis")}<div class="empty"><h2>No ${state.filter} RealMojis yet</h2><p class="quiet">Send one to a friend and it will be kept here.</p></div>${filters}`;

  return `${bar("RealMojis")}${[...months].map(([month, faces]) => `<section class="month"><h2>${month}</h2><div class="wall">${faces
    .map((face) => `<button data-do="go" data-to="face/${face.id}" data-key="${face.id}" aria-label="${EMOJI_NAMES[face.emoji]}, ${dayOf(face.daysAgo)}">${realmoji(face)}</button>`).join("")}</div></section>`).join("")}${filters}`;
}

function faceScreen(face) {
  const status = face.emoji === INSTANT ? "Instant RealMoji" : face.inMenu ? "In your reactions" : "Deleted from your reactions, kept here";
  const uses = face.sentTo.map((use) => {
    if (use.gone) return `<li><span class="photo gone">This BeReal is no longer available</span></li>`;
    const [friendId, scene, daysAgo, image] = use;
    const name = FRIENDS[friendId].name;
    return `<li>${photo(image, drawScene(scene), `${name}'s BeReal`)}<h3>${name}</h3><p class="quiet">${dayOf(daysAgo)}</p></li>`;
  }).join("");
  return `${bar("RealMoji")}<div class="detail">${realmoji(face)}
    <div class="about"><h2>${dayOf(face.daysAgo)}</h2><p class="quiet">${status}</p></div>
    ${uses ? `<h3>Sent to ${face.sentTo.length} ${face.sentTo.length === 1 ? "BeReal" : "BeReals"}</h3><ul class="uses">${uses}</ul>` : `<p class="quiet about">You swapped this for another reaction.</p>`}
    <button class="button danger" data-do="remove" data-face="${face.id}">Remove from archive</button></div>`;
}

/* Navigation */

screen_.insertAdjacentHTML("afterend", `<nav id="tabs" aria-label="Main">
  <button data-do="home" data-tab="feed">${solid(`<path d="M12 1.800L1.300 10.600l1.300 1.600L12 4.500l9.400 7.700 1.300-1.600-2.700-2.200V3.200h-2.800v2.900Z"/><path fill-rule="evenodd" d="M12 6.400L4.300 12.700V20q0 1.700 1.700 1.700h12q1.700 0 1.700-1.700v-7.300ZM9.700 13.600h4.600v5.200H9.700Z"/>`)}Home</button>
  <span>${FRIENDS_ICON}Friends</span>
  <span class="camera-tab" role="img" aria-label="Camera">${solid(`<path fill-rule="evenodd" d="M8.300 4.500L7 6.500H3.500Q1.500 6.500 1.500 8.500v9.500q0 2 2 2h17q2 0 2-2V8.500q0-2-2-2H17l-1.300-2q-.4-.6-1.200-.6h-5q-.8 0-1.200.6ZM12 8.300a4.700 4.700 0 1 1 0 9.400a4.700 4.700 0 1 1 0-9.400Zm0 1.900a2.800 2.800 0 1 0 0 5.600a2.800 2.800 0 1 0 0-5.600ZM18.700 8.600a1 1 0 1 1 0 2a1 1 0 1 1 0-2Z"/>`)}</span>
  <span>${solid(`<path d="M22 2L1.800 9.600q-.9.400 0 .9l7.300 3.100L22 2L10.600 14.800l2.900 7q.5.900.9 0Z"/>`)}Chat</span>
  <button data-do="go" data-to="memories" data-tab="memories">${solid(`<path fill-rule="evenodd" d="M5.500 2.500h13q3 0 3 3v13q0 3-3 3h-13q-3 0-3-3v-13q0-3 3-3ZM4.700 8.500v9.800q0 1 1 1h12.600q1 0 1-1V8.500Z"/><path d="M7 11h2v2H7zM11 11h2v2h-2zM15 11h2v2h-2zM7 15h2v2H7zM11 15h2v2h-2zM15 15h2v2h-2z"/>`)}Memories</button>
</nav>`);
const tabs = $("#tabs");

const scrolls = {};
let current = null;

// Scrolls inside the phone only, so a page around it stays put.
function reveal(element, center) {
  const box = element.getBoundingClientRect();
  const view = screen_.getBoundingClientRect();
  if (center) screen_.scrollTop += box.top - view.top - (view.height - box.height) / 2;
  else screen_.scrollTop += Math.max(0, box.bottom + 12 - tabs.getBoundingClientRect().top);
}

function render() {
  let [name, id] = location.hash.slice(1).split("/");
  if (!(name in DEPTH)) name = "feed";
  const face = faceById(id);
  if (name === "face" && !archived().includes(face)) name = "archive";

  const key = document.activeElement?.dataset?.key;
  const route = name === "face" ? `face/${id}` : name;
  const changed = route !== current;
  if (changed && current) scrolls[current] = screen_.scrollTop;

  const content = { feed: feedScreen, memories: memoriesScreen, profile: profileScreen, archive: archiveScreen, face: () => faceScreen(face) }[name]();
  const step = changed && current ? DEPTH[name] - DEPTH[current.split("/")[0]] : 0;
  const direction = step > 0 ? "forward" : step < 0 ? "backward" : "";
  screen_.innerHTML = `<div class="${direction}">${content}</div>`;

  if (changed) {
    const start = name === "memories" ? screen_.scrollHeight : 0;
    screen_.scrollTop = direction === "forward" ? start : scrolls[route] ?? start;
    if (current) screen_.focus({ preventScroll: true });
    current = route;
    tabs.querySelectorAll("[data-tab]").forEach((tab) => tab.toggleAttribute("aria-current", tab.dataset.tab === name));
  } else if (key) {
    $(`[data-key="${key}"]`, screen_)?.focus({ preventScroll: true });
  }

  if (name === "archive" && state.find) {
    const tile = $(`[data-key="${state.find}"]`, screen_);
    if (tile) reveal(tile, true);
    tile?.classList.add("found");
    state.find = null;
  }
}

/* Reactions */

function unsend(postId, keep) {
  const face = faceById(state.reactions[postId]);
  if (!face) return;
  face.sentTo = face.sentTo.filter((use) => use.post !== postId);
  if (keep) face.kept = true;
  delete state.reactions[postId];
}

function send(face, postId) {
  const undo = state.reactions[postId] === face.id;
  unsend(postId, !undo);
  state.tray = null;
  if (undo) return render();

  const post = FEED.find((item) => item.id === postId);
  const use = [post.friend, post.scene, 0, post.image];
  use.post = postId;
  face.sentTo = [use, ...face.sentTo];
  state.reactions[postId] = face.id;
  state.landed = postId;
  render();
  state.landed = null;
  $(`[data-key="smile-${postId}"]`)?.focus({ preventScroll: true });
  showToast(face);
}

let toastTimer;
function showToast(face) {
  toast.innerHTML = `${photo(face.image, drawFace(ME, face.shot), "")}<div><strong>BeReal.</strong><span>Saved to your archive</span></div><button data-do="find" data-face="${face.id}">View</button>`;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, 5000);
}
const hideToast = () => toast.classList.remove("show");

/* Confirmation and camera */

let onConfirm = null;
let returnKey = null;

function openOverlay(html) {
  if (overlay.hidden) returnKey = document.activeElement?.dataset?.key;
  hideToast();
  overlay.innerHTML = html;
  overlay.hidden = false;
  screen_.inert = tabs.inert = true;
  $("[data-first]", overlay)?.focus({ preventScroll: true });
}
function closeOverlay() {
  overlay.hidden = true;
  overlay.innerHTML = "";
  screen_.inert = tabs.inert = false;
  state.camera = null;
  if (returnKey) $(`[data-key="${returnKey}"]`, screen_)?.focus({ preventScroll: true });
}

function confirmFirst(title, text, action, run) {
  onConfirm = run;
  openOverlay(`<div class="confirm" role="dialog" aria-modal="true" aria-label="${title}"><div><h2>${title}</h2><p>${text}</p><button class="button danger" data-do="confirm">${action}</button><button class="button" data-do="close" data-first>Cancel</button></div></div>`);
}

function askDelete(face) {
  confirmFirst("Delete this RealMoji?", "It will leave your reactions. If you've sent it, it stays in your archive.", "Delete", () => {
    face.inMenu = false;
    render();
  });
}

function cameraScreen() {
  const { emoji, taken, face } = state.camera;
  const friend = FRIENDS[FEED.find((item) => item.id === state.tray).friend];
  const prompt = emoji === INSTANT ? `React to ${friend.name}` : `Reproduce this emoji ${emoji}`;
  openOverlay(`<div class="camera" role="dialog" aria-modal="true" aria-label="Take a RealMoji">
    <div class="bar">${taken ? "<span></span>" : `<button data-do="close" aria-label="Cancel">${CLOSE}</button>`}<span class="logo">BeReal.</span></div>
    <div class="shot">${photo(face.image, drawFace(ME, { ...face.shot, zoom: 0.72 }), "Your face")}<span class="crop"></span>${taken ? `<button class="retake" data-do="retake" aria-label="Retake">${CLOSE}</button>` : `<p>${prompt}</p>`}</div>
    <div class="actions">${taken
      ? `<button class="send" data-do="use" data-first>SEND ${SEND}</button>`
      : `${icon(`<path d="M13 3L6 13h5l-1 8 7-10h-5zM4 4l16 16"/>`)}<button class="shutter" data-do="shutter" data-first aria-label="Take photo"></button>${icon(`<path d="M4 11a8 8 0 0 1 14-5l2 2M20 3v5h-5M20 13a8 8 0 0 1-14 5l-2-2M4 21v-5h5"/>`)}`}</div></div>`);
}

function aimCamera(emoji) {
  const shot = CAMERA[state.shots % CAMERA.length];
  state.camera = { emoji, taken: false, face: { emoji, shot: { ...shot, expression: "neutral", tilt: 0 } } };
  cameraScreen();
}

/* Actions */

const actions = {
  back: () => (current === "feed" ? null : history.back()),
  go: ({ to }) => { hideToast(); location.hash = to; },
  home: () => {
    hideToast();
    if (current === "feed") return void (screen_.scrollTop = 0);
    scrolls.feed = 0;
    location.hash = "feed";
  },
  find: ({ face }) => { hideToast(); state.filter = "all"; state.find = face; location.hash = "archive"; },
  tray: ({ post }) => { state.tray = post; hideToast(); render(); $(".tray button")?.focus({ preventScroll: true }); reveal($(".tray")); },
  send: ({ face }) => send(faceById(face), state.tray),
  filter: ({ filter }) => { state.filter = filter; render(); screen_.scrollTop = 0; },
  camera: ({ emoji }) => aimCamera(emoji),
  shutter: () => {
    const { emoji } = state.camera;
    const expression = emoji === INSTANT ? INSTANT_FACES[state.shots % INSTANT_FACES.length] : CAMERA_FACE[emoji];
    state.camera = { emoji, taken: true, face: { emoji, shot: { ...CAMERA[state.shots % CAMERA.length], expression } } };
    state.shots += 1;
    cameraScreen();
  },
  retake: () => aimCamera(state.camera.emoji),
  use: () => {
    const { emoji, face } = state.camera;
    const saved = { ...face, id: `new${state.shots}`, daysAgo: 0, inMenu: emoji !== INSTANT, sentTo: [] };
    state.faces.unshift(saved);
    closeOverlay();
    send(saved, state.tray);
  },
  remove: ({ face }) =>
    confirmFirst("Remove from archive?", "You can't get it back. It stays on any BeReals you sent it to.", "Remove", () => {
      const item = faceById(face);
      item.sentTo = [];
      item.kept = false;
      history.back();
    }),
  confirm: () => { const run = onConfirm; closeOverlay(); run(); },
  close: closeOverlay,
};

let holdTimer;
let held = false;
const heldFace = (event) => faceById(event.target.closest?.('[data-do="send"]')?.dataset.face);

document.addEventListener("pointerdown", (event) => {
  held = false;
  clearTimeout(holdTimer);
  const face = heldFace(event);
  if (face) holdTimer = setTimeout(() => { held = true; askDelete(face); }, 500);
});
["pointerup", "pointercancel", "scroll"].forEach((type) => document.addEventListener(type, () => clearTimeout(holdTimer), true));
// Long-press on touch screens, right-click, or the Delete key also delete a saved RealMoji.
document.addEventListener("contextmenu", (event) => {
  const face = heldFace(event);
  if (face || held) event.preventDefault();
  if (face && !held) { clearTimeout(holdTimer); held = true; askDelete(face); }
});

document.addEventListener("click", (event) => {
  if (held) { held = false; return; }
  const button = event.target.closest("[data-do]");
  if (button) return actions[button.dataset.do](button.dataset);
  if (state.tray && overlay.hidden && !event.target.closest(".tray")) { state.tray = null; render(); }
});

document.addEventListener("keydown", (event) => {
  held = false;
  const face = heldFace(event);
  if (event.key === "Delete" && face) askDelete(face);
  if (event.key !== "Escape") return;
  if (!overlay.hidden) closeOverlay();
  else if (state.tray) { const post = state.tray; state.tray = null; render(); $(`[data-key="smile-${post}"]`)?.focus(); }
});

window.addEventListener("hashchange", () => {
  if (!overlay.hidden) closeOverlay();
  state.tray = null;
  render();
});

history.scrollRestoration = "manual";

// Refreshing always starts the demo again from the feed.
if (location.hash && location.hash !== "#feed") location.replace("#feed");
render();
