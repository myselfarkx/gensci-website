// Particle setup
tsParticles.load("tsparticles", {
  fullScreen: { enable: true, zIndex: -1 },
  background: { color: { value: "#0d0d0d" } },
  fpsLimit: 60,
  interactivity: {
    events: {
      onHover: { enable: true, mode: "grab" },
      onClick: { enable: true, mode: "push" },
      resize: true
    },
    modes: {
      grab: { distance: 200, line_linked: { opacity: 0.5 } },
      push: { quantity: 4 }
    }
  },
  particles: {
    color: { value: "#00ffff" },
    links: {
      color: "#00ffff",
      distance: 150,
      enable: true,
      opacity: 0.4,
      width: 1
    },
    move: {
      direction: "none",
      enable: true,
      speed: 2,
      outMode: "bounce"
    },
    number: { value: 70, density: { enable: true, area: 800 } },
    opacity: { value: 0.5 },
    shape: { type: "circle" },
    size: { value: 3, random: true }
  },
  detectRetina: true
});

// Toggle login/register forms
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");

document.getElementById("show-login").onclick = () => {
  registerForm.classList.add("hidden");
  loginForm.classList.remove("hidden");
};

document.getElementById("show-register").onclick = () => {
  loginForm.classList.add("hidden");
  registerForm.classList.remove("hidden");
};

// Utility: Get accounts from localStorage
function getStoredAccounts() {
  return JSON.parse(localStorage.getItem("accounts")) || [];
}

// Utility: Save accounts to localStorage
function saveAccounts(accounts) {
  localStorage.setItem("accounts", JSON.stringify(accounts));
}

// Register
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const fullname = document.getElementById("reg-fullname").value.trim();
  const username = document.getElementById("reg-username").value.trim();
  const email = document.getElementById("reg-email").value.trim();
  const password = document.getElementById("reg-password").value;
  const confirm = document.getElementById("reg-confirm").value;

  if (password !== confirm) {
    alert("Passwords do not match.");
    return;
  }

  const accounts = getStoredAccounts();
  const exists = accounts.find(acc => acc.username === username || acc.email === email);
  if (exists) {
    alert("Account already exists.");
    return;
  }

  accounts.push({ fullname, username, email, password });
  saveAccounts(accounts);
  alert("Registration successful!");
  registerForm.reset();
  document.getElementById("show-login").click();
});

// Login
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.getElementById("login-username").value.trim();
  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value;

  const accounts = getStoredAccounts();
  const found = accounts.find(acc => acc.username === username && acc.email === email && acc.password === password);

  if (found) {
    alert(`Welcome back, ${found.fullname}! Login successful.`);
    // Save the current logged-in user
    localStorage.setItem("currentUser", JSON.stringify(found));
    loginForm.reset();
    // Redirect to dashboard
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid login credentials.");
  }
});
