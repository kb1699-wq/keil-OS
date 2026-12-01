
/* ==============================
   NOVAOS - SYSTEM STARTUP
============================== */

const bootScreen = document.getElementById("boot-screen");
const desktop = document.getElementById("desktop");
const clock = document.getElementById("clock");
const startButton = document.getElementById("start-button");

/* ==============================
   BOOT SYSTEM
============================== */

function startNovaOS() {
  bootScreen.style.display = "none";
  desktop.style.display = "block";
}

window.addEventListener("load", function () {
  setTimeout(startNovaOS, 2000);
});

/* ==============================
   LIVE CLOCK
============================== */

function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();

  const ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  hours = hours || 12;

  const formattedHours = String(hours).padStart(2, "0");
  const formattedMinutes = String(minutes).padStart(2, "0");

  clock.textContent = formattedHours + ":" + formattedMinutes + " " + ampm;
}

updateClock();

setInterval(updateClock, 1000);

/* ==============================
   START BUTTON
============================== */

startButton.addEventListener("click", function () {
  alert("NovaOS Start Menu will be built in a future step!");
});

/* ==============================
   DESKTOP APP ICONS
============================== */

const desktopIcons = document.querySelectorAll(".desktop-icon");

desktopIcons.forEach(function (icon) {
  icon.addEventListener("dblclick", function () {
    const appName = icon.dataset.app;

    alert(appName + " will be available soon!");
  });
});
