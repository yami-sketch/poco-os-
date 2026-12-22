// PROJECT POCO OS — Core JavaScript

const clock = document.getElementById("clock");
const dateDisplay = document.getElementById("date");

// Live clock and date
function updateClock() {
  const now = new Date();

  clock.textContent = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });

  dateDisplay.textContent = now.toLocaleDateString([], {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

updateClock();
setInterval(updateClock, 1000);

// Small notification message
function notify(message = "") {
  let toast = document.getElementById("poco-toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.id = "poco-toast";

    Object.assign(toast.style, {
      position: "fixed",
      left: "50%",
      bottom: "90px",
      transform: "translateX(-50%)",
      background: "rgba(35, 42, 65, 0.96)",
      color: "white",
      padding: "13px 18px",
      borderRadius: "14px",
      border: "1px solid rgba(255,255,255,0.2)",
      fontSize: "13px",
      zIndex: "999",
      width: "max-content",
      maxWidth: "85%",
      textAlign: "center"
    });

    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.style.display = "block";

  clearTimeout(window.pocoToastTimer);
  window.pocoToastTimer = setTimeout(() => {
    toast.style.display = "none";
  }, 2500);
}

// Quick access actions
const messages = {
  wifi: "Open Android Settings → Wi-Fi to manage your connection.",
  battery: "Open Android Settings → Battery to check battery details.",
  storage: "Open Android Settings → Storage to inspect device storage.",
  settings: "Open your phone's Settings app for system controls.",
  apps: "Your app launcher is still available. App launching will be added later."
};

document.querySelectorAll("[data-action]").forEach(button => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    notify(messages[action] || "Feature coming soon.");
  });
});

// Profile button
const profileButton = document.querySelector(".profile");

if (profileButton) {
  profileButton.addEventListener("click", () => {
    notify("PROJECT POCO OS — Personal device companion.");
  });
}

// Prevent accidental form-style reloads
document.querySelectorAll("button").forEach(button => {
  button.type = "button";
});

console.log("PROJECT POCO OS initialized successfully.");
// PROJECT POCO OS — Dynamic Island Controller

const island = document.getElementById("dynamicIsland");
const islandText = document.getElementById("islandText");

function showIsland(message) {
  if (!island || !islandText) return;

  islandText.textContent = message;
  island.style.width = "220px";

  clearTimeout(window.islandTimer);

  window.islandTimer = setTimeout(() => {
    islandText.textContent = "POCO OS READY";
    island.style.width = "145px";
  }, 3000);
}

// Connect dashboard notifications to the island
const originalNotify = notify;

notify = function(message) {
  originalNotify(message);
  showIsland(message);
};

console.log("POCO OS Dynamic Island initialized.");