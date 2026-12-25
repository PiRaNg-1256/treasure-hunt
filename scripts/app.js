const WORDS = [
  "ORBIT", "NEXUS", "COMET", "PIXEL", "EMBER", "QUARTZ", "RIVER", "FALCON",
  "MANGO", "TIGER", "CORAL", "SAFFRON", "MONSOON", "LOTUS", "BANYAN", "COBALT",
];

// Turns text into a number. The same text always gives the same number.
function hash(text) {
  let value = 0x811c9dc5;
  for (const letter of text) {
    value ^= letter.charCodeAt(0);
    value = Math.imul(value, 0x01000193) >>> 0;
  }
  return value;
}

function makeClue(username, number) {
  const value = hash(`${username}:clue:${number}`);
  return `${WORDS[value % WORDS.length]}-${100 + ((value >>> 8) % 900)}`;
}

function missingParts() {
  const missing = [];
  const style = getComputedStyle(document.documentElement);
  if (style.getPropertyValue("--hunt-style").trim() !== "ready") missing.push("styles");
  if (document.querySelector("#logo").naturalWidth === 0) missing.push("logo");
  return missing;
}

const status = document.querySelector("#status");
const form = document.querySelector("#player-form");
const smallNote = document.querySelector("#small-note");
const smallScreen = window.matchMedia("(max-width: 500px)");
const hiddenNote = document.createElement("p");
let player = "";

function showSmallNote() {
  smallNote.hidden = !(player && smallScreen.matches);
  smallNote.textContent = smallNote.hidden ? "" : `Clue 3: ${makeClue(player, 3)}`;
}

function startHunt(username) {
  player = username;
  console.log(`Clue 1: ${makeClue(player, 1)}`);
  hiddenNote.hidden = true;
  hiddenNote.textContent = `Clue 2: ${makeClue(player, 2)}`;
  document.querySelector("main").append(hiddenNote);
  showSmallNote();
  status.textContent = `Clues are ready for ${player}. Three are on this page. The fourth is not.`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = document.querySelector("#username").value.trim().toLowerCase();
  if (/^[a-z0-9][a-z0-9-]{0,38}$/.test(username)) {
    startHunt(username);
  } else {
    status.textContent = "That is not a GitHub username. Type only the username, not the link.";
  }
});

smallScreen.addEventListener("change", showSmallNote);

window.addEventListener("load", () => {
  const missing = missingParts();
  if (missing.length > 0) {
    status.textContent = `The hunt has not started. Not loading yet: ${missing.join(", ")}.`;
    return;
  }
  status.textContent = "The hunt has started. Type your GitHub username.";
  form.hidden = false;
});
