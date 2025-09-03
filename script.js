const menuBtn = document.getElementById("menu-btn");
const closeBtn = document.getElementById("close-btn");
const mobileNav = document.getElementById("mobile-nav");
const navLinks = document.querySelectorAll(".nav-link");
const navBar = document.querySelector("nav");

menuBtn.addEventListener("click", () => {
  mobileNav.classList.remove("translate-x-full");
});

closeBtn.addEventListener("click", () => {
  mobileNav.classList.add("translate-x-full");
});

// Close menu when clicking any nav link
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    mobileNav.classList.add("translate-x-full");
  });
});

const words = ["Web Developer", "Frontend Engineer", "Backend Engineer", "Problem Solver"];
const flipText = document.getElementById("flip-text");

let i = 0;
function showWord() {
  flipText.classList.remove("animate-flip");
  void flipText.offsetWidth; // trigger reflow
  flipText.classList.add("animate-flip");
  flipText.textContent = words[i];
  i = (i + 1) % words.length;
}
setInterval(showWord, 2500);
showWord();

// Corrected scroll event listener
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    // Add transparent background, blur, and shadow on scroll
    navBar.classList.add("bg-white/50", "backdrop-blur-lg", "shadow-sm", "dark:bg-slate-800/50");
  } else {
    // Remove background, blur, and shadow when at the top
    navBar.classList.remove("bg-white/50", "backdrop-blur-lg", "shadow-sm", "dark:bg-slate-800/50");
  }
});

// Get the theme toggle button and icon elements
const themeToggleBtn = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

// --- Theme Initialization ---
// Check for a saved theme preference in local storage
if (localStorage.getItem("theme") === "dark") {
  document.documentElement.classList.add("dark");
  themeIcon.classList.replace("fa-moon", "fa-sun");
} else {
  document.documentElement.classList.remove("dark");
  themeIcon.classList.replace("fa-sun", "fa-moon");
}

// --- Toggle Theme Function ---
function toggleTheme() {
  if (document.documentElement.classList.contains("dark")) {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("theme", "light");
    themeIcon.classList.replace("fa-sun", "fa-moon");
  } else {
    document.documentElement.classList.add("dark");
    localStorage.setItem("theme", "dark");
    themeIcon.classList.replace("fa-moon", "fa-sun");
  }
}