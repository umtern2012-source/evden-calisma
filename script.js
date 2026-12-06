const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
  menuButton.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Menüyü aç");
  menuButton.textContent = "☰";
}));

// Six independent hero photos: show one at a time, then advance when the bar fills.
const slides = Array.from(document.querySelectorAll(".hero-slide"));
const progressFill = document.querySelector("#heroProgressFill");
const slideCounter = document.querySelector(".hero-count b");
let slideIndex = 0;
const slideDuration = 5000;
function restartHeroProgress() {
  if (!progressFill) return;
  progressFill.classList.remove("running");
  progressFill.style.width = "0%";
  void progressFill.offsetWidth;
  progressFill.classList.add("running");
}
if (slides.length === 6 && progressFill) {
  slides.forEach((slide, index) => slide.classList.toggle("active", index === 0));
  restartHeroProgress();
  window.setInterval(() => {
    slides[slideIndex].classList.remove("active");
    slideIndex = (slideIndex + 1) % slides.length;
    slides[slideIndex].classList.add("active");
    if (slideCounter) slideCounter.textContent = String(slideIndex + 1).padStart(2, "0");
    restartHeroProgress();
  }, slideDuration);
}

// Separate sun and moon buttons: sun = light, moon = dark.
const lightButton = document.querySelector("#lightMode");
const darkButton = document.querySelector("#darkMode");
function setTheme(theme) {
  document.body.classList.toggle("dark-mode", theme === "dark");
  localStorage.setItem("aksesuar-theme", theme);
  lightButton.classList.toggle("selected", theme === "light");
  darkButton.classList.toggle("selected", theme === "dark");
  lightButton.setAttribute("aria-pressed", String(theme === "light"));
  darkButton.setAttribute("aria-pressed", String(theme === "dark"));
}
setTheme(localStorage.getItem("aksesuar-theme") === "dark" ? "dark" : "light");
lightButton.addEventListener("click", () => setTheme("light"));
darkButton.addEventListener("click", () => setTheme("dark"));
