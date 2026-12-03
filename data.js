// Sample content. Dates are "days ago", so the demo always looks current.
//
// To use a real photo, put it in this folder and add its name, for example:
//   { id: "f1", emoji: "😂", daysAgo: 2, image: "laughing.jpg", ... }
// `image` works on people, feed posts, RealMojis and sentTo entries.
// Feed posts also accept `selfieImage` for the small front-camera photo.

const EMOJIS = ["👍", "😃", "😲", "😍", "😂"];
const INSTANT = "⚡";
const EMOJI_NAMES = { "👍": "Thumbs up", "😃": "Happy", "😲": "Surprised", "😍": "Love", "😂": "Laughing", "⚡": "Instant" };

const ME = { name: "Alex", handle: "alex.real", place: "Lisbon, Portugal", skin: "#c98d62", hair: "#2b1a14", style: "curly" };

const FRIENDS = {
  maya: { name: "Maya", skin: "#8a5638", hair: "#17100e", style: "bun" },
  theo: { name: "Theo", skin: "#efc3a0", hair: "#b5652b", style: "short" },
  priya: { name: "Priya", skin: "#b87a50", hair: "#1c1210", style: "long" },
  jonas: { name: "Jonas", skin: "#f2cfb3", hair: "#d8b066", style: "buzz" },
  lina: { name: "Lina", skin: "#e8b48e", hair: "#5a2d1c", style: "bob" },
};

// Your own BeReal, shown at the top of the feed.
const MY_POST = { scene: "desk", caption: "back to it", time: "4:42:21 PM", selfie: { expression: "side", bg: "#c7b393", place: "room", top: "#2f5d50" }, reactions: [["maya", { expression: "laugh", bg: "#8cc3da" }], ["theo", { expression: "happy", bg: "#d8a24a" }], ["lina", { expression: "wow", bg: "#b8604a" }]] };

const FEED = [
  { id: "p1", friend: "maya", scene: "dog", info: "Riverside Park • 4 min late", caption: "he followed me home", selfie: { expression: "laugh", bg: "#8cc3da", place: "outside", top: "#e0b04c" }, others: [["theo", "😍", { expression: "love", bg: "#d8a24a" }]] },
  { id: "p2", friend: "theo", scene: "eggs", info: "On time", caption: "dinner for one", selfie: { expression: "side", bg: "#7f9492", place: "tiles", top: "#34536b" }, others: [] },
  { id: "p3", friend: "priya", scene: "gig", info: "The Lantern • 2 hr late", caption: "front row!!", selfie: { expression: "wow", bg: "#49307a", place: "night", top: "#d86a7a" }, others: [["jonas", "😲", { expression: "wow", bg: "#6f93a8" }], ["lina", "😃", { expression: "happy", bg: "#b8604a" }]] },
  { id: "p4", friend: "jonas", scene: "laundry", info: "31 min late", caption: "", selfie: { expression: "sleepy", bg: "#b7c9c6", top: "#59636f" }, others: [] },
];

// RealMojis sent exactly this long ago come back at the top of the feed.
const daysSince = (months) => {
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const then = new Date(today);
  then.setMonth(then.getMonth() - months);
  return Math.round((today - then) / 86400000);
};
const WEEK_AGO = 7;
const MONTH_AGO = daysSince(1);
const YEAR_AGO = daysSince(12);
const LOOK_BACKS = [["A year ago", YEAR_AGO], ["A month ago", MONTH_AGO], ["A week ago", WEEK_AGO]];

// inMenu: currently one of your saved reactions.
// sentTo: [friend, scene, days ago]. Add { gone: true } for a post that is no longer available.
const REALMOJIS = [
  { id: "f1", emoji: "😂", daysAgo: 6, inMenu: true, shot: { expression: "laugh", bg: "#e3a13c", place: "room", top: "#2f5d50", tilt: -9 }, sentTo: [["theo", "ramen", 1], ["maya", "laundry", 3], ["jonas", "rain", 6]] },
  { id: "f2", emoji: "⚡", daysAgo: 1, shot: { expression: "tongue", bg: "#4b8fc4", place: "outside", top: "#d8482f", extra: "cap", tilt: 7 }, sentTo: [["lina", "beach", 1]] },
  { id: "f3", emoji: "👍", daysAgo: 19, inMenu: true, shot: { expression: "thumb", bg: "#79a9a0", place: "tiles", top: "#f0ede4" }, sentTo: [["priya", "desk", 4], ["theo", "train", 8], ["lina", "library", 13], ["jonas", "eggs", 19]] },
  { id: "f4", emoji: "⚡", daysAgo: 9, shot: { expression: "sleepy", bg: "#6b5a7e", place: "night", top: "#59636f", extra: "hood" }, sentTo: [["maya", "desk", 9]] },
  { id: "f5", emoji: "😍", daysAgo: 24, inMenu: true, shot: { expression: "love", bg: "#d4747c", place: "room", top: "#f0d9b8", tilt: 5 }, sentTo: [["maya", "dog", 5], ["lina", "ramen", 16], ["priya", "beach", 24]] },
  { id: "f6", emoji: "😲", daysAgo: 37, inMenu: true, shot: { expression: "wow", bg: "#5579a8", place: "room", top: "#e0b04c", extra: "glasses", zoom: 1.12 }, sentTo: [["theo", "rain", WEEK_AGO], ["priya", "gig", 11], ["theo", "dog", 37]] },
  { id: "f7", emoji: "⚡", daysAgo: 33, shot: { expression: "laugh", bg: "#b9d3d2", place: "tiles", top: "#c98d62", extra: "towel", tilt: 8 }, sentTo: [["jonas", "laundry", 33]] },
  { id: "f8", emoji: "😃", daysAgo: 41, inMenu: true, shot: { expression: "happy", bg: "#85b068", place: "outside", top: "#f2f2f2" }, sentTo: [["jonas", "train", 14], ["maya", "library", 29], ["lina", "eggs", 41]] },
  { id: "f9", emoji: "😂", daysAgo: 52, shot: { expression: "laugh", bg: "#8a3f5c", place: "night", top: "#1f2a44", extra: "headphones", tilt: 10 }, sentTo: [["theo", "gig", 45], { gone: true }, ["priya", "eggs", 52]] },
  { id: "f10", emoji: "⚡", daysAgo: 48, shot: { expression: "side", bg: "#c7b393", place: "room", top: "#7a3d2c", extra: "glasses" }, sentTo: [["theo", "desk", 48]] },
  { id: "f11", emoji: "😍", daysAgo: 66, shot: { expression: "love", bg: "#e8b25a", place: "outside", top: "#3e6d9c", extra: "beanie" }, sentTo: [["maya", "ramen", 58], ["jonas", "dog", 66]] },
  { id: "f12", emoji: "⚡", daysAgo: 71, shot: { expression: "wow", bg: "#25395a", place: "night", top: "#d8482f", zoom: 1.25, tilt: -6 }, sentTo: [["lina", "rain", 71]] },
  { id: "f13", emoji: "👍", daysAgo: 78, shot: { expression: "thumb", bg: "#d9825b", place: "room", top: "#24483f", extra: "headphones", tilt: -5 }, sentTo: [["lina", "library", 74], ["theo", "laundry", 78]] },
  { id: "f14", emoji: "😃", daysAgo: 95, shot: { expression: "happy", bg: "#64a5cf", place: "outside", top: "#f1c64d", extra: "cap", tilt: -6 }, sentTo: [["priya", "beach", 92], ["maya", "beach", 95]] },
  { id: "f15", emoji: "⚡", daysAgo: 99, shot: { expression: "tongue", bg: "#e6d3b0", place: "plain", top: "#53825c", zoom: 1.3, tilt: 12 }, sentTo: [["jonas", "beach", 99]] },
  { id: "f17", emoji: "⚡", daysAgo: MONTH_AGO, shot: { expression: "tongue", bg: "#c9607a", place: "room", top: "#2f5d50", extra: "headphones", tilt: 7 }, sentTo: [["priya", "eggs", MONTH_AGO]] },
  { id: "f16", emoji: "⚡", daysAgo: YEAR_AGO, shot: { expression: "laugh", bg: "#3d6f8e", place: "night", top: "#e0b04c", extra: "beanie", tilt: -8 }, sentTo: [["maya", "ramen", YEAR_AGO]] },
];

// What the simulated camera captures. Retaking moves to the next one.
const CAMERA = [
  { bg: "#d7a15d", place: "room", top: "#314c74", tilt: -6 },
  { bg: "#6d9c8c", place: "room", top: "#e9dfcf", extra: "glasses", tilt: 6 },
  { bg: "#a2586b", place: "night", top: "#e9e9e9", extra: "beanie" },
];
const CAMERA_FACE = { "👍": "thumb", "😃": "happy", "😲": "wow", "😍": "love", "😂": "laugh" };
const INSTANT_FACES = ["wow", "tongue", "laugh"];

// Scenes shown in Memories on the profile, newest first. null means no BeReal that day.
const MEMORIES = ["desk", "train", "eggs", null, "library", "rain", "dog", "ramen", "desk", "beach", null, "laundry", "gig", "train"];
