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

document.addEventListener('DOMContentLoaded', () => {
    const carouselTrack = document.getElementById('carousel-track');
    const projectCards = document.querySelectorAll('.project-card');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    let currentIndex = 2; // Start with the 3rd card (index 2) as prominent
    const cardWidth = projectCards[0].offsetWidth + (parseInt(getComputedStyle(carouselTrack).gap) || 0); // Get card width + gap

    // Function to update card prominence
    function updateCarousel() {
        // Remove prominence from all cards
        projectCards.forEach((card, index) => {
            card.classList.add('opacity-50', 'scale-90', 'shadow-md');
            card.classList.remove('opacity-100', 'scale-100', 'shadow-lg'); // Assuming active has shadow-lg
        });

        // Add prominence to the current active card
        if (projectCards[currentIndex]) {
            projectCards[currentIndex].classList.remove('opacity-50', 'scale-90', 'shadow-md');
            projectCards[currentIndex].classList.add('opacity-100', 'scale-100', 'shadow-lg');
        }

        // Calculate scroll position to center the current card
        // This is a simplified calculation and might need adjustment for perfect centering
        const offset = (carouselTrack.offsetWidth / 2) - (cardWidth / 2) - (currentIndex * cardWidth);
        carouselTrack.style.transform = `translateX(${offset}px)`;
    }

    // Initialize carousel state
    updateCarousel();

    // Event listeners for navigation
    nextBtn.addEventListener('click', () => {
        if (currentIndex < projectCards.length - 1) {
            currentIndex++;
            updateCarousel();
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    });

    // Optional: Add responsiveness for cardWidth recalculation on resize
    window.addEventListener('resize', () => {
        cardWidth = projectCards[0].offsetWidth + (parseInt(getComputedStyle(carouselTrack).gap) || 0);
        updateCarousel(); // Re-center the current card
    });

    // Optional: Add drag/swipe functionality for touch devices
    // This would involve more complex event handling (touchstart, touchmove, touchend)
});