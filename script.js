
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
   START MENU
============================== */

const startMenu = document.getElementById("start-menu");

if (startButton && startMenu) {
  startButton.addEventListener("click", function () {
    const isOpen = window.getComputedStyle(startMenu).display !== "none";

    startMenu.style.display = isOpen ? "none" : "block";
  });
} else {
  console.error("NovaOS: Start button or Start Menu was not found.");
}


/* ==============================
   DESKTOP APP ICONS
============================== */

const desktopIcons = document.querySelectorAll(".desktop-icon");
const startApps = document.querySelectorAll(".start-app");

function showAppMessage(appName) {
  alert(appName + " app will be built in a future step!");
}

desktopIcons.forEach(function (icon) {
  icon.addEventListener("dblclick", function () {
    showAppMessage(icon.dataset.app);
  });
});

startApps.forEach(function (app) {
  app.addEventListener("click", function () {
    startMenu.style.display = "none";
    showAppMessage(app.dataset.app);
  });
});

/* ==============================
   START MENU SEARCH
============================== */

const appSearch = document.getElementById("app-search");

appSearch.addEventListener("input", function () {
  const searchText = appSearch.value.toLowerCase();

  startApps.forEach(function (app) {
    const appName = app.textContent.toLowerCase();

    if (appName.includes(searchText)) {
      app.style.display = "flex";
    } else {
      app.style.display = "none";
    }
  });
});

/* ==============================
   POWER BUTTON
============================== */

const powerButton = document.getElementById("power-button");

powerButton.addEventListener("click", function () {
  startMenu.style.display = "none";
  alert("NovaOS power options will be built in a future step!");
});
