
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
  openNovaApp(appName);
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

/* ==============================
   NOVAOS WINDOW SYSTEM
============================== */

const windowArea = document.getElementById("window-area");
const taskbarApps = document.getElementById("taskbar-apps");


/* ==============================
   NOVAOS VIRTUAL DESKTOP SYSTEM
============================== */

const desktopSwitcher = document.getElementById("desktop-switcher");
const addDesktopButton = document.getElementById("add-desktop");

let virtualDesktops = [
  {
    id: 1,
    name: "Desktop 1"
  }
];

let currentDesktop = 1;
let nextDesktopId = 2;

function renderDesktopSwitcher() {

  document.querySelectorAll(".desktop-switch").forEach(function(button) {
    button.remove();
  });

  virtualDesktops.forEach(function(virtualDesktop) {

    const button = document.createElement("button");

    button.className = "desktop-switch";
    button.textContent = virtualDesktop.name;

    if (virtualDesktop.id === currentDesktop) {
      button.classList.add("active-desktop");
    }

    button.addEventListener("click", function() {
      switchDesktop(virtualDesktop.id);
    });

    desktopSwitcher.insertBefore(button, addDesktopButton);

  });

}

function switchDesktop(desktopId) {

  currentDesktop = desktopId;

  document.querySelectorAll(".app-window").forEach(function(appWindow) {

    appWindow.style.display =
      Number(appWindow.dataset.desktopId) === currentDesktop
        ? "flex"
        : "none";

  });

  document.querySelectorAll(".taskbar-app-button").forEach(function(button) {

    button.style.display =
      Number(button.dataset.desktopId) === currentDesktop
        ? "block"
        : "none";

  });

  renderDesktopSwitcher();

}

addDesktopButton.addEventListener("click", function() {

  const newDesktop = {
    id: nextDesktopId,
    name: "Desktop " + nextDesktopId
  };

  nextDesktopId++;

  virtualDesktops.push(newDesktop);

  switchDesktop(newDesktop.id);

});

// Display the initial desktop
renderDesktopSwitcher();

let windowCount = 0;
let highestWindow = 100;

/* ==============================
   CREATE APPLICATION WINDOW
============================== */

function openApp(appName, appIcon) {

  const existingWindow = document.querySelector(
    '.app-window[data-app="' + appName + '"]'
  );

  if (existingWindow) {
    existingWindow.style.display = "flex";
    existingWindow.classList.remove("maximized");
    bringWindowToFront(existingWindow);
    return;
  }

  windowCount++;

  const appWindow = document.createElement("div");

  appWindow.className = "app-window";
  appWindow.dataset.app = appName;
appWindow.dataset.desktopId = currentDesktop;
  appWindow.style.left = (40 + windowCount * 25) + "px";
  appWindow.style.top = (40 + windowCount * 20) + "px";

  appWindow.style.zIndex = ++highestWindow;

  appWindow.innerHTML = `
    <div class="window-titlebar">

      <div class="window-title">
        <span>${appIcon}</span>
        <span>${appName}</span>
      </div>

      <div class="window-controls">

        <button class="minimize-window" title="Minimize">−</button>

        <button class="maximize-window" title="Maximize">□</button>

        <button class="close-window" title="Close">×</button>

      </div>

    </div>

    <div class="window-content">
      <h2>${appIcon} ${appName}</h2>
      <p>Welcome to NovaOS ${appName}!</p>
      <p>This application is being developed.</p>
    </div>
  `;

  windowArea.appendChild(appWindow);

  // Create a taskbar button for this application
  const taskbarButton = document.createElement("button");

  taskbarButton.className = "taskbar-app-button";
   taskbarButton.dataset.desktopId = currentDesktop;
  taskbarButton.textContent = appIcon + " " + appName;
  taskbarButton.title = "Open " + appName;

  
taskbarButton.addEventListener("click", function () {

  appWindow.style.display = "flex";

  appWindow.classList.remove("maximized");

  taskbarButton.classList.remove("app-minimized");

  bringWindowToFront(appWindow);

});


  taskbarApps.appendChild(taskbarButton);
appWindow.taskbarButton = taskbarButton;
  setupWindowControls(appWindow);

  bringWindowToFront(appWindow);
}

/* ==============================
   BRING WINDOW TO FRONT
============================== */


function bringWindowToFront(appWindow) {

  highestWindow++;

  appWindow.style.zIndex = highestWindow;

  // Remove active status from all taskbar buttons
  document.querySelectorAll(".taskbar-app-button").forEach(function(button) {
    button.classList.remove("app-active");
  });

  // Highlight the active application's taskbar button
  if (appWindow.taskbarButton) {
    appWindow.taskbarButton.classList.add("app-active");
  }

}


/* ==============================
   WINDOW CONTROLS
============================== */

function setupWindowControls(appWindow) {

  const minimizeButton =
    appWindow.querySelector(".minimize-window");

  const maximizeButton =
    appWindow.querySelector(".maximize-window");

  const closeButton =
    appWindow.querySelector(".close-window");

  const titleBar =
    appWindow.querySelector(".window-titlebar");

 
minimizeButton.addEventListener("click", function () {

  appWindow.style.display = "none";

  if (appWindow.taskbarButton) {
    appWindow.taskbarButton.classList.add("app-minimized");
  }

});


  maximizeButton.addEventListener("click", function () {

    appWindow.classList.toggle("maximized");

  });

  closeButton.addEventListener("click", function () {

    appWindow.remove();

  });

  appWindow.addEventListener("mousedown", function () {

    bringWindowToFront(appWindow);

  });

  /* ==============================
     WINDOW DRAGGING
  ============================== */

  let dragging = false;
  let offsetX = 0;
  let offsetY = 0;

  titleBar.addEventListener("mousedown", function(event) {

    if (event.target.closest("button")) return;

    if (appWindow.classList.contains("maximized")) return;

    dragging = true;

    const rect = appWindow.getBoundingClientRect();

    offsetX = event.clientX - rect.left;
    offsetY = event.clientY - rect.top;

    bringWindowToFront(appWindow);

  });

  document.addEventListener("mousemove", function(event) {

    if (!dragging) return;

    const areaRect = windowArea.getBoundingClientRect();

    let newX = event.clientX - areaRect.left - offsetX;
    let newY = event.clientY - areaRect.top - offsetY;

    newX = Math.max(0, Math.min(
      newX,
      windowArea.clientWidth - appWindow.offsetWidth
    ));

    newY = Math.max(0, Math.min(
      newY,
      windowArea.clientHeight - 45
    ));

    appWindow.style.left = newX + "px";
    appWindow.style.top = newY + "px";

  });

 


document.addEventListener("mouseup", function() {

  if (!dragging) return;

  dragging = false;

  const areaRect = windowArea.getBoundingClientRect();

  const currentX = parseFloat(appWindow.style.left) || 0;
  const currentY = parseFloat(appWindow.style.top) || 0;

  appWindow.classList.remove("snap-left", "snap-right");

  // Snap to the top edge to maximize
  if (currentY <= 20) {

    appWindow.classList.remove("snap-left", "snap-right");
    appWindow.classList.add("maximized");

  }

  // Snap to the left edge
  else if (currentX <= 20) {

    appWindow.classList.remove("maximized");
    appWindow.classList.add("snap-left");

  }

  // Snap to the right edge
  else if (
    currentX + appWindow.offsetWidth >= windowArea.clientWidth - 20
  ) {

    appWindow.classList.remove("maximized");
    appWindow.classList.add("snap-right");

  }

});


}

/* ==============================
   OPEN PINNED APPLICATIONS
============================== */

function openNovaApp(appName) {

  const appIcons = {
    explorer: "📁",
    notepad: "📝",
    calculator: "🧮",
    settings: "⚙️"
  };

  const appNames = {
    explorer: "File Explorer",
    notepad: "Notepad",
    calculator: "Calculator",
    settings: "Settings"
  };

  if (!appIcons[appName]) return;

  openApp(appNames[appName], appIcons[appName]);

}
