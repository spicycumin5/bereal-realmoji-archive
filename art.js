// Illustrated stand-ins for photos. To use real photos instead, set `image` in data.js.

const INK = "#1d1512";

const HAIR_BACK = {
  short: "",
  buzz: "",
  bob: `<path d="M23 50C19 15 81 15 77 50L79 70Q50 80 21 70Z"/>`,
  long: `<path d="M24 48C20 15 80 15 76 48L82 98H18Z"/>`,
  bun: `<circle cx="50" cy="15" r="10"/><path d="M25 48C22 18 78 18 75 48Z"/>`,
  curly: `<circle cx="27" cy="38" r="11"/><circle cx="73" cy="38" r="11"/><circle cx="24" cy="52" r="9"/><circle cx="76" cy="52" r="9"/><circle cx="37" cy="26" r="12"/><circle cx="63" cy="26" r="12"/><circle cx="50" cy="22" r="12"/>`,
};

const PARTED = `<path d="M26 53C23 26 38 20 50 21C62 20 77 26 74 53C72 41 62 36 50 28C40 36 29 41 26 53Z"/>`;
const HAIR_FRONT = {
  short: `<path d="M26 47C23 20 40 16 53 17C71 17 78 30 74 47C72 39 67 35 60 33C49 37 37 33 32 36C28 39 27 43 26 47Z"/>`,
  buzz: `<path d="M27 43C28 16 72 16 73 43C66 31 34 31 27 43Z"/>`,
  bob: PARTED,
  long: PARTED,
  bun: `<path d="M26 47C26 18 74 18 74 47C68 33 32 33 26 47Z"/>`,
  curly: `<circle cx="34" cy="32" r="7"/><circle cx="43" cy="28" r="8"/><circle cx="54" cy="27" r="8"/><circle cx="65" cy="31" r="7"/>`,
};

const line = (d, w = 2.4) =>
  `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const dots = `<circle cx="41" cy="49" r="2.7" fill="${INK}"/><circle cx="59" cy="49" r="2.7" fill="${INK}"/>`;
const brows = (y) => line(`M36 ${y}Q41 ${y - 3} 45 ${y}M55 ${y}Q59 ${y - 3} 64 ${y}`, 2.2);
const closedEyes = line("M36 50Q41 45 45 50M55 50Q59 45 64 50");
const blush = `<g fill="#e8604c" opacity=".35"><ellipse cx="34" cy="58" rx="5" ry="3"/><ellipse cx="66" cy="58" rx="5" ry="3"/></g>`;
const openMouth = (x1, x2, top, low) =>
  `<path d="M${x1} ${top}Q50 ${low} ${x2} ${top}Z" fill="#5b1a1c" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/><path d="M${x1 + 3} ${top + 0.8}H${x2 - 3}L${x2 - 5} ${top + 3.5}H${x1 + 5}Z" fill="#fff"/>`;

const EXPRESSIONS = {
  neutral: dots + brows(42) + line("M44 64Q50 66 56 64"),
  happy: dots + brows(41) + openMouth(39, 61, 59, 79),
  wow:
    `<g fill="#fff"><circle cx="41" cy="49" r="5.4"/><circle cx="59" cy="49" r="5.4"/></g>` +
    dots + brows(38) + `<ellipse cx="50" cy="67" rx="5" ry="7" fill="#5b1a1c"/>`,
  love: blush + closedEyes + brows(41) + line("M41 61Q50 70 59 61", 2.8),
  laugh: blush + closedEyes + brows(42) + openMouth(36, 64, 57, 86),
  thumb: `<circle cx="41" cy="49" r="2.7" fill="${INK}"/>` + line("M55 50Q59 47 64 50") + brows(41) + line("M41 61Q52 70 60 60", 2.8),
  tongue: dots + brows(39) + `<path d="M45 64V70Q50 78 55 70V64Z" fill="#e8717a"/>` + line("M40 62Q50 68 60 62"),
  side: `<g fill="#fff"><ellipse cx="41" cy="49" rx="5" ry="3.8"/><ellipse cx="59" cy="49" rx="5" ry="3.8"/></g><circle cx="44" cy="49" r="2.5" fill="${INK}"/><circle cx="62" cy="49" r="2.5" fill="${INK}"/>` + line("M36 43H46M54 41L64 38") + line("M45 65H57"),
  sleepy: line("M36 49H46M54 49H64") + brows(43) + `<ellipse cx="50" cy="66" rx="6" ry="5" fill="#5b1a1c"/>`,
};

const hands = {
  thumb: (skin) =>
    `<g transform="translate(70 62) rotate(8)" fill="${skin}" stroke="${INK}" stroke-opacity=".35" stroke-width="1"><rect x="1" y="-11" width="9" height="24" rx="4.5"/><rect x="0" y="6" width="21" height="23" rx="7"/><path d="M11 12H20M11 18H20M11 24H19" fill="none"/></g>`,
  love: (skin) =>
    `<g fill="${skin}" stroke="${INK}" stroke-opacity=".3" stroke-width="1"><rect x="20" y="60" width="13" height="34" rx="6.5" transform="rotate(-14 26 77)"/><rect x="67" y="60" width="13" height="34" rx="6.5" transform="rotate(14 74 77)"/></g>`,
};

const EXTRAS = {
  glasses: `<g fill="none" stroke="${INK}" stroke-width="2"><circle cx="41" cy="49" r="7.5"/><circle cx="59" cy="49" r="7.5"/><path d="M48.5 48H51.5M33.5 47L28 45M66.5 47L72 45"/></g>`,
  beanie: `<path d="M23 37C23 -2 77 -2 77 37Z" fill="#d8482f"/><rect x="23" y="31" width="54" height="10" rx="5" fill="#b53521"/>`,
  cap: `<path d="M23 35C23 -2 77 -2 77 35Z" fill="#2456a6"/><path d="M24 33H82Q84 40 74 39H26Z" fill="#183f7e"/>`,
  headphones: `<path d="M24 50C20 8 80 8 76 50" fill="none" stroke="#e9e9e9" stroke-width="4.5"/><rect x="19" y="43" width="9" height="17" rx="4.5" fill="#e9e9e9"/><rect x="72" y="43" width="9" height="17" rx="4.5" fill="#e9e9e9"/>`,
  towel: `<path d="M19 42C14 -8 86 -8 81 42Q50 24 19 42Z" fill="#f3f3f0"/><path d="M42 14Q62 8 70 26" fill="none" stroke="#cfcfca" stroke-width="3"/>`,
  hood: `<path fill-rule="evenodd" d="M15 104C9 -8 91 -8 85 104ZM28 56C28 24 72 24 72 56C72 74 62 84 50 84C38 84 28 74 28 56Z" fill="#59636f"/>`,
};

const PLACES = {
  room: `<rect x="62" y="6" width="30" height="36" fill="#fff" opacity=".28"/><path d="M77 6V42M62 24H92" stroke="#000" stroke-opacity=".18" stroke-width="2"/>`,
  outside: `<circle cx="14" cy="72" r="24" fill="#2f7d4a" opacity=".75"/><circle cx="90" cy="76" r="20" fill="#3c9158" opacity=".75"/>`,
  night: `<g fill="#ffd56b"><circle cx="12" cy="20" r="5" opacity=".8"/><circle cx="85" cy="14" r="7" opacity=".6"/><circle cx="91" cy="48" r="4" opacity=".9"/></g>`,
  tiles: `<path d="M0 20H100M0 45H100M0 70H100M20 0V100M50 0V100M80 0V100" stroke="#fff" stroke-opacity=".4" stroke-width="1.5"/>`,
  plain: "",
};

function drawFace(person, shot = {}) {
  const { expression = "neutral", bg = "#8fa7b5", place = "plain", top = "#e8e4da", extra, tilt = 0, zoom = 1 } = shot;
  const { skin, hair, style } = person;
  const covered = ["beanie", "cap", "towel"].includes(extra);
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="100" height="100" fill="${bg}"/>${PLACES[place]}
    <g transform="translate(50 56) scale(${zoom}) rotate(${tilt}) translate(-50 -56)">
      <g fill="${hair}">${covered && style === "bun" ? "" : HAIR_BACK[style]}</g>
      <path d="M10 130C10 92 32 86 50 86C68 86 90 92 90 130Z" fill="${top}"/>
      <path d="M42 70H58V86Q50 94 42 86Z" fill="${skin}"/><path d="M42 76Q50 83 58 76V80Q50 86 42 80Z" opacity=".16"/>
      <circle cx="26" cy="51" r="4.5" fill="${skin}"/><circle cx="74" cy="51" r="4.5" fill="${skin}"/>
      <path d="M26 45C26 20 74 20 74 45C75 67 63 80 50 80C37 80 25 67 26 45Z" fill="${skin}"/>
      <path d="M50 51L48 57H51" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="1.6" stroke-linecap="round"/>
      ${EXPRESSIONS[expression]}
      <g fill="${hair}">${covered ? "" : HAIR_FRONT[style]}</g>
      ${extra ? EXTRAS[extra] : ""}
      ${hands[expression] ? hands[expression](skin) : ""}
    </g></svg>`;
}

const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join("");

const SCENES = {
  desk: `<rect width="300" height="400" fill="#c9b79c"/><rect y="230" width="300" height="170" fill="#8a5a3a"/><rect x="60" y="120" width="180" height="122" rx="8" fill="#30343b"/><rect x="69" y="129" width="162" height="104" fill="#dfe9f2"/><path d="M82 150H180M82 166H210M82 182H160M82 198H196" stroke="#7d93a8" stroke-width="5"/><path d="M42 242H258L282 290H18Z" fill="#b9bec5"/><path d="M62 252H238L246 270H54Z" fill="#6f757d"/><circle cx="238" cy="338" r="31" fill="#f5f2ea"/><circle cx="238" cy="338" r="23" fill="#4a2a1a"/><rect x="40" y="316" width="112" height="60" rx="3" fill="#fff" transform="rotate(-7 96 346)"/>`,
  ramen: `<rect width="300" height="400" fill="#a84a32"/><path d="M0 90H300M0 190H300M0 290H300" stroke="#91402b" stroke-width="5"/><circle cx="150" cy="215" r="118" fill="#f4efe4"/><circle cx="150" cy="215" r="100" fill="#d9913a"/>${repeat(7, (i) => `<path d="M${80 + i * 5} ${180 + i * 13}q35 -26 70 0t70 0" fill="none" stroke="#f6d98b" stroke-width="7"/>`)}<ellipse cx="112" cy="170" rx="28" ry="23" fill="#fff"/><circle cx="112" cy="170" r="13" fill="#f29a1f"/><rect x="172" y="122" width="50" height="62" rx="4" fill="#1f3a2c" transform="rotate(14 197 153)"/><g fill="#5fa348"><circle cx="192" cy="258" r="7"/><circle cx="176" cy="274" r="6"/><circle cx="208" cy="240" r="6"/></g><path d="M220 400L292 40M238 400L300 80" stroke="#3c1d14" stroke-width="7"/>`,
  train: `<rect width="300" height="400" fill="#39465a"/><rect x="26" y="54" width="248" height="212" rx="22" fill="#9fd0e6"/><path d="M26 190Q90 120 150 176T274 158V244Q274 266 252 266H48Q26 266 26 244Z" fill="#5c9560"/><path d="M26 226Q120 190 274 220V244Q274 266 252 266H48Q26 266 26 244Z" fill="#3f7549"/><circle cx="218" cy="98" r="18" fill="#fff3c2"/><rect y="292" width="300" height="108" fill="#2b5f9e"/><path d="M150 292V400" stroke="#1f4a7e" stroke-width="5"/><rect x="18" y="276" width="264" height="16" fill="#cfd5dc"/>`,
  dog: `<rect width="300" height="400" fill="#a9d4e8"/><rect y="170" width="300" height="230" fill="#6cab4d"/><circle cx="46" cy="130" r="60" fill="#3d7f45"/><circle cx="262" cy="138" r="50" fill="#4b9152"/><path d="M84 400C80 270 112 240 150 240C188 240 220 270 216 400Z" fill="#c98743"/><ellipse cx="150" cy="212" rx="58" ry="54" fill="#d89a55"/><path d="M98 180Q68 190 82 250Q104 244 108 200ZM202 180Q232 190 218 250Q196 244 192 200Z" fill="#8d5526"/><ellipse cx="150" cy="232" rx="28" ry="23" fill="#f5e3c8"/><circle cx="130" cy="200" r="6" fill="#1d1512"/><circle cx="170" cy="200" r="6" fill="#1d1512"/><ellipse cx="150" cy="222" rx="10" ry="7" fill="#1d1512"/><path d="M143 240V254Q150 264 157 254V240Z" fill="#e8717a"/>`,
  gig: `<rect width="300" height="400" fill="#1c1238"/><path d="M60 0L-30 290H130ZM150 0L80 290H220ZM240 0L170 290H330Z" fill="#b64be0" opacity=".42"/><path d="M110 0L30 290H170ZM200 0L130 290H290Z" fill="#35a6e8" opacity=".32"/><rect y="250" width="300" height="20" fill="#0e0922"/><path d="M140 250V190H160V250Z" fill="#0e0922"/><circle cx="150" cy="178" r="13" fill="#0e0922"/><path d="M128 216L176 202" stroke="#0e0922" stroke-width="8"/>${repeat(7, (i) => `<circle cx="${12 + i * 46}" cy="${318 + (i % 3) * 12}" r="28" fill="#080512"/>`)}<rect y="336" width="300" height="64" fill="#080512"/><path d="M70 330L56 262M222 332L238 256" stroke="#080512" stroke-width="13" stroke-linecap="round"/>`,
  library: `<rect width="300" height="400" fill="#6b452c"/>${repeat(3, (r) => `<rect x="14" y="${22 + r * 96}" width="272" height="82" fill="#3b2517"/>` + repeat(12, (i) => { const h = 50 + ((i * 7 + r * 5) % 4) * 8; return `<rect x="${20 + i * 22}" y="${104 + r * 96 - h}" width="19" height="${h}" fill="${["#c14f3a", "#e0b04c", "#3f6f7f", "#e8dfcb", "#5c7f4d"][(i * 3 + r) % 5]}"/>`; }))}<rect y="310" width="300" height="90" fill="#b98455"/><path d="M60 350Q105 328 150 350Q195 328 240 350V386Q195 366 150 386Q105 366 60 386Z" fill="#faf6ea"/><path d="M150 350V386" stroke="#b7ad95" stroke-width="3"/>`,
  beach: `<rect width="300" height="400" fill="#f3a66b"/><rect width="300" height="90" fill="#e77f67"/><circle cx="196" cy="186" r="40" fill="#fff0b8"/><rect y="196" width="300" height="100" fill="#31708e"/><path d="M160 214H232M150 234H242M170 254H222" stroke="#ffe3a0" stroke-width="5"/><path d="M0 290Q75 272 150 290T300 286V400H0Z" fill="#dcbf8c"/><path d="M0 290Q75 272 150 290T300 286" stroke="#fff" stroke-width="7" fill="none"/><path d="M60 372L88 310L116 372Z" fill="#fff"/><path d="M88 310L98 372H116Z" fill="#d8482f"/>`,
  laundry: `<rect width="300" height="400" fill="#dbe6e4"/>${repeat(2, (r) => repeat(2, (c) => `<g transform="translate(${18 + c * 138} ${24 + r * 160})"><rect width="126" height="148" rx="6" fill="#fff"/><rect x="10" y="10" width="62" height="12" fill="#b8c7c6"/><circle cx="106" cy="16" r="6" fill="#e0684b"/><circle cx="63" cy="86" r="46" fill="#9fb0b0"/><circle cx="63" cy="86" r="36" fill="#2f4c5a"/><path d="M34 98Q50 70 66 92T94 96Q80 120 62 121Q44 120 34 98Z" fill="${["#e0b04c", "#d86a7a", "#62a39b", "#7c84d6"][r * 2 + c]}"/></g>`))}<rect y="350" width="300" height="50" fill="#7a9a96"/>`,
  rain: `<rect width="300" height="400" fill="#1c2b3d"/><rect x="16" y="60" width="78" height="240" fill="#26394f"/><rect x="108" y="20" width="84" height="280" fill="#2d435c"/><rect x="206" y="90" width="80" height="210" fill="#26394f"/><g fill="#ffd56b">${repeat(11, (i) => `<rect x="${30 + (i % 4) * 66}" y="${106 + Math.floor(i / 4) * 54}" width="16" height="22"/>`)}</g><rect y="300" width="300" height="100" fill="#111c29"/><path d="M60 310V390M150 310V376M236 310V392" stroke="#ffd56b" stroke-opacity=".5" stroke-width="12"/><g stroke="#b8d5ea" stroke-opacity=".5" stroke-width="2">${repeat(22, (i) => `<path d="M${(i * 53) % 300} ${(i * 89) % 380}l-7 24"/>`)}</g>`,
  eggs: `<rect width="300" height="400" fill="#50605f"/><rect x="18" y="20" width="264" height="360" rx="12" fill="#262b2c"/><circle cx="142" cy="190" r="104" fill="#111"/><circle cx="142" cy="190" r="90" fill="#33383a"/><rect x="194" y="262" width="34" height="140" rx="14" fill="#111" transform="rotate(-32 210 270)"/><path d="M78 170Q88 128 124 142T156 188Q136 224 104 210T78 170Z" fill="#fff"/><circle cx="114" cy="176" r="18" fill="#f6a821"/><path d="M146 212Q160 176 192 190T204 232Q182 262 158 250T146 212Z" fill="#fff"/><circle cx="176" cy="220" r="17" fill="#f6a821"/>`,
};

const drawScene = (name) =>
  `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SCENES[name]}</svg>`;
