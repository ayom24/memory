// غيّري الباسورد هنا للرقم اللي تحبيه
const PASSCODE = "882006";

// تاريخ البداية: 11 فبراير 2024
const START_DATE = new Date("2024-02-11T00:00:00");

const lockScreen = document.getElementById("lockScreen");
const memoriesApp = document.getElementById("memoriesApp");
const passcodeForm = document.getElementById("passcodeForm");
const passcodeInput = document.getElementById("passcodeInput");
const lockMsg = document.getElementById("lockMsg");

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

const playBtn = document.getElementById("playBtn");
const bgAudio = document.getElementById("bgAudio");

function padZero(value) {
  return String(value).padStart(2, "0");
}

function updateCounter() {
  const now = new Date();
  const diffMs = Math.max(0, now - START_DATE);

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (daysEl) daysEl.textContent = String(days);
  if (hoursEl) hoursEl.textContent = padZero(hours);
  if (minutesEl) minutesEl.textContent = padZero(minutes);
  if (secondsEl) secondsEl.textContent = padZero(seconds);
}

passcodeForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const entered = passcodeInput.value.trim();

  if (entered === PASSCODE) {
    lockMsg.textContent = "";
    lockScreen.hidden = true;
    memoriesApp.hidden = false;
    updateCounter();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    lockMsg.textContent = "Wrong passcode, try again.";
    passcodeInput.select();
  }
});

playBtn?.addEventListener("click", async () => {
  if (!bgAudio) return;

  try {
    if (bgAudio.paused) {
      await bgAudio.play();
      playBtn.textContent = "pause";
    } else {
      bgAudio.pause();
      playBtn.textContent = "press play";
    }
  } catch {
    playBtn.textContent = "audio unavailable";
  }
});

updateCounter();
setInterval(updateCounter, 1000);
