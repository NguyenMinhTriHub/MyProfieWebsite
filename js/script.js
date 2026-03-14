// script.js: Hiệu ứng nâng cao cho website cá nhân.
// - Dark/Light mode toggle
// - Email copy-to-clipboard + toast
// - Scroll reveal animation

const STORAGE_KEY_THEME = "portfolio_theme";

function setTheme(theme) {
  document.body.classList.remove("light-mode", "dark-mode");
  document.body.classList.add(theme);
  localStorage.setItem(STORAGE_KEY_THEME, theme);
}

function toggleTheme() {
  const isDark = document.body.classList.contains("dark-mode");
  setTheme(isDark ? "light-mode" : "dark-mode");
}

function createToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast-message";
  toast.textContent = message;

  document.body.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("visible");
  }, 50);

  setTimeout(() => {
    toast.classList.remove("visible");
    setTimeout(() => toast.remove(), 350);
  }, 1900);
}

function setupCopyEmail() {
  const emailAnchor = document.querySelector(".email a");
  if (!emailAnchor) return;

  emailAnchor.addEventListener("click", async (e) => {
    e.preventDefault();
    const email = emailAnchor.textContent.trim();

    try {
      await navigator.clipboard.writeText(email);
      createToast("Đã sao chép email vào clipboard!");
    } catch (err) {
      createToast("Không thể sao chép, xin hãy thử lại");
    }
  });
}

function setupScrollReveal() {
  const card = document.querySelector(".profile-card");
  if (!card) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  observer.observe(card);
}

function init() {
  const savedTheme = localStorage.getItem(STORAGE_KEY_THEME);
  setTheme(savedTheme === "light-mode" ? "light-mode" : "dark-mode");

  const toggleBtn = document.getElementById("colorModeBtn");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", toggleTheme);
  }

  setupCopyEmail();
  setupScrollReveal();
}

document.addEventListener("DOMContentLoaded", init);
