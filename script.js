const formatButtons = document.querySelectorAll(".seg-btn");
const themeToggleBtn = document.getElementById("theme-toggle");

const dateLine = document.getElementById("date-line");
const clockGrid = document.getElementById("clock-grid");
const primaryLabel = document.getElementById("primary-label");
const primaryHours = document.getElementById("primary-hours");
const primaryMinutes = document.getElementById("primary-minutes");
const primarySeconds = document.getElementById("primary-seconds");
const primaryPeriod = document.getElementById("primary-period");

const secondaryClock = document.getElementById("secondary-clock");
const secondaryHours = document.getElementById("secondary-hours");
const secondaryMinutes = document.getElementById("secondary-minutes");
const secondarySeconds = document.getElementById("secondary-seconds");

const secondCounter = document.getElementById("second-counter");
const secondsScale = document.getElementById("seconds-scale");
const ref12h = document.getElementById("ref-12h");
const ref24h = document.getElementById("ref-24h");
const colons = document.querySelectorAll(".colon");

let formatMode = "12h";

// Build the 60-second tick ruler once
const tickElements = [];
for (let i = 0; i < 60; i++) {
  const tick = document.createElement("div");
  tick.className = "tick";
  if (i % 15 === 0 || i === 59) tick.classList.add("major");
  else if (i % 5 === 0) tick.classList.add("five");
  secondsScale.appendChild(tick);
  tickElements.push(tick);
}

function padTwo(value) {
  return String(value).padStart(2, "0");
}

function updateClock() {
  const now = new Date();

  const hours24Num = now.getHours();
  const minutesNum = now.getMinutes();
  const secondsNum = now.getSeconds();

  const period = hours24Num >= 12 ? "PM" : "AM";
  const hours12Num = hours24Num % 12 === 0 ? 12 : hours24Num % 12;

  const hours24 = padTwo(hours24Num);
  const hours12 = padTwo(hours12Num);
  const minutes = padTwo(minutesNum);
  const seconds = padTwo(secondsNum);

  // Update date and timezone line
  const formattedDate = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Local";
  dateLine.textContent = `${formattedDate} · ${timeZone}`;

  // Update primary and dual clock digits simultaneously
  if (formatMode === "24h") {
    clockGrid.classList.remove("dual");
    secondaryClock.classList.add("hidden");
    primaryLabel.textContent = "24-Hour Clock";
    primaryHours.textContent = hours24;
    primaryMinutes.textContent = minutes;
    primarySeconds.textContent = seconds;
    primaryPeriod.classList.add("hidden");
  } else if (formatMode === "12h") {
    clockGrid.classList.remove("dual");
    secondaryClock.classList.add("hidden");
    primaryLabel.textContent = "12-Hour Clock";
    primaryHours.textContent = hours12;
    primaryMinutes.textContent = minutes;
    primarySeconds.textContent = seconds;
    primaryPeriod.textContent = period;
    primaryPeriod.classList.remove("hidden");
  } else {
    clockGrid.classList.add("dual");
    secondaryClock.classList.remove("hidden");
    primaryLabel.textContent = "12-Hour Clock";
    primaryHours.textContent = hours12;
    primaryMinutes.textContent = minutes;
    primarySeconds.textContent = seconds;
    primaryPeriod.textContent = period;
    primaryPeriod.classList.remove("hidden");

    secondaryHours.textContent = hours24;
    secondaryMinutes.textContent = minutes;
    secondarySeconds.textContent = seconds;
  }

  // Subtle alternating colon cadence
  const dimmed = secondsNum % 2 === 1;
  colons.forEach((colon) => colon.classList.toggle("dimmed", dimmed));

  // Update 60-second tick bar and dual reference values
  secondCounter.textContent = `Second ${seconds} of 59`;
  tickElements.forEach((tick, index) => {
    tick.classList.toggle("current", index === secondsNum);
    tick.classList.toggle("passed", index < secondsNum);
  });

  ref12h.textContent = `${hours12}:${minutes}:${seconds} ${period}`;
  ref24h.textContent = `${hours24}:${minutes}:${seconds}`;
}

formatButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    formatMode = btn.dataset.mode;
    formatButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    updateClock();
  });
});

themeToggleBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const isLight = root.getAttribute("data-theme") === "light";
  root.setAttribute("data-theme", isLight ? "dark" : "light");
  themeToggleBtn.textContent = isLight ? "Light Mode" : "Dark Mode";
});

// Run immediately, then synchronize via setInterval
updateClock();
setInterval(updateClock, 200);