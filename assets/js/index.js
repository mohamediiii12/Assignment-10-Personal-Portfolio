"use strict";

const scrollBtn = document.querySelector("#scroll-to-top");
const btnTheme = document.querySelector("#theme-toggle-button");
const htmlTheme = document.documentElement;
const filterButtons = document.querySelectorAll(".portfolio-filter");
const portfolioItems = document.querySelectorAll(".portfolio-item");
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("section");
const settingsToggle = document.getElementById("settings-toggle");
const settingsSidebar = document.getElementById("settings-sidebar");
const closeSettings = document.getElementById("close-settings");
const buttons = document.querySelectorAll("button.btn-color");
const savedTheme = localStorage.getItem("theme");
const mobileMenuBtn = document.querySelector("#mobile-menu-toggle");
const navLink = document.querySelector(".nav-links");
const fontButtons = document.querySelectorAll(".font-option");
const resetBtn = document.getElementById("reset-settings");
const carousel = document.querySelector("#testimonials-carousel");
const cards = document.querySelectorAll(".testimonial-card");
const nextBtn = document.querySelector("#next-testimonial");
const prevBtn = document.querySelector("#prev-testimonial");
const indicators = document.querySelectorAll(".carousel-indicator");
// start theme button
if (savedTheme === "dark") {
  htmlTheme.classList.add("dark");
} else {
  htmlTheme.classList.remove("dark");
}
btnTheme.addEventListener("click", () => {
  const isDark = htmlTheme.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});
// end theme button
// start  scrollSpy
window.addEventListener("scroll", () => {
  let currentSection = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;
    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      currentSection = section.getAttribute("id");
    }
  });
  navLinks.forEach((link) => {
    link.style.cssText = "border-bottom: none; padding-bottom: 0;";
    link.classList.remove("text-primary", "font-bold");
    link.classList.add("text-slate-600", "dark:text-slate-300");
    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("text-primary", "font-bold");
      link.style.cssText = "border-bottom: 3px solid var(--color-primary); padding-bottom: 3px;";
      link.classList.remove("text-slate-600", "dark:text-slate-300");
    }
  });
});
// end  scrollSpy
// start portofolio buttons
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((btn) => {
      btn.classList.remove(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white"
      );
      btn.classList.add(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300"
      );
    });
    button.classList.add(
      "active",
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white"
    );
    button.classList.remove(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300"
    );
    portfolioItems.forEach((item) => {
      const category = item.dataset.category;
      if (filter === "all" || category === filter) {
        item.classList.remove("hidden");
        item.classList.add("block");
      } else {
        item.classList.add("hidden");
        item.classList.remove("block");
      }
    });
  });
});
// end portofolio buttons
// start settings
settingsToggle.addEventListener("click", () => {
  const isOpen = settingsSidebar.classList.contains("translate-x-0");
  if (isOpen) {
    closeSidebar();
  } else {
    openSidebar();
  }
});

closeSettings.addEventListener("click", closeSidebar);
function openSidebar() {
  settingsSidebar.classList.remove("translate-x-full");
  settingsSidebar.classList.add("translate-x-0");
  settingsToggle.style.cssText = "right: 20rem;";
}
function closeSidebar() {
  settingsSidebar.classList.remove("translate-x-0");
  settingsSidebar.classList.add("translate-x-full");
  settingsToggle.style.cssText = "right:0;";
}
// end settings
// start scroll to top
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollBtn.classList.remove("opacity-0", "invisible");
    scrollBtn.classList.add("opacity-100", "visible");
  } else {
    scrollBtn.classList.add("opacity-0", "invisible");
    scrollBtn.classList.remove("opacity-100", "visible");
  }
});
scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
// end scroll to top
// start theme
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    themecolor(btn.id)
  });
});
const getTheme = localStorage.getItem("selectedTheme")
if (getTheme) {
  themecolor(getTheme)
}
function themecolor(theme) {
  if (theme === "themeBlue") {
    document.documentElement.style.setProperty("--color-primary", "#3b82f6");
    document.documentElement.style.setProperty("--color-secondary", "#06b6d4");
    document.documentElement.style.setProperty("--color-accent", "#22d3ee");
    localStorage.setItem("selectedTheme", "themeBlue");
  } else if (theme === "themePurple") {
    document.documentElement.style.setProperty("--color-primary", "#6366f1");
    document.documentElement.style.setProperty("--color-secondary", "#8b5cf6");
    document.documentElement.style.setProperty("--color-accent", "#a855f7");
    localStorage.setItem("selectedTheme", "themePurple");
  } else if (theme === "themeRed") {
    document.documentElement.style.setProperty("--color-primary", "#ef4444");
    document.documentElement.style.setProperty("--color-secondary", "#f43f5e");
    document.documentElement.style.setProperty("--color-accent", "#fb7185");
    localStorage.setItem("selectedTheme", "themeRed");
  } else if (theme === "themePink") {
    document.documentElement.style.setProperty("--color-primary", "#ec4899");
    document.documentElement.style.setProperty("--color-secondary", "#f97316");
    document.documentElement.style.setProperty("--color-accent", "#fb923c");
    localStorage.setItem("selectedTheme", "themePink");
  } else if (theme === "themeGreen") {
    document.documentElement.style.setProperty("--color-primary", "#10b981");
    document.documentElement.style.setProperty("--color-secondary", "#059669");
    document.documentElement.style.setProperty("--color-accent", "#34d399");
    localStorage.setItem("selectedTheme", "themeGreen");
  } else if (theme === "themeOrange") {
    document.documentElement.style.setProperty("--color-primary", "#f59e0b");
    document.documentElement.style.setProperty("--color-secondary", "#ea580c");
    document.documentElement.style.setProperty("--color-accent", "#fbbf24");
    localStorage.setItem("selectedTheme", "themeOrange");
  }
}
// end theme
// start mobile menu
mobileMenuBtn.onclick = () => {
  if (navLink.className.includes("active")) {
    navLink.className = navLink.className.replace(" active", "");
  } else {
    navLink.className += " active";
  }
};
// end mobile menu
// start font
fontButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const font = button.dataset.font;
    document.body.style.fontFamily = font;
    fontButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    localStorage.setItem("selectedFont", font);
  });
});
const savedFont = localStorage.getItem("selectedFont");
if (savedFont) {
  document.body.style.fontFamily = savedFont;
  fontButtons.forEach((btn) => {
    if (btn.dataset.font === savedFont) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}
// end font
// start reset button
resetBtn.addEventListener("click", () => {
  const defaultFont = "tajawal";
  document.body.style.fontFamily = defaultFont;
  const fontButtons = document.querySelectorAll(".font-option");
  fontButtons.forEach((btn) => {
    btn.setAttribute(
      "aria-checked",
      btn.dataset.font === defaultFont ? "true" : "false"
    );
    btn.classList.toggle("active", btn.dataset.font === defaultFont);
  });
  localStorage.removeItem("selectedFont");
  const defaultTheme = "themePurple";
  themecolor(defaultTheme);
  const colorButtons = document.querySelectorAll(".btn-color");
  colorButtons.forEach((btn) => btn.classList.remove("active"));
  const defaultColorBtn = document.getElementById("themePurple");
  if (defaultColorBtn) defaultColorBtn.classList.add("active");
});
// end reset button
// start slider
let currentIndex = 0;
function cardsPerView() {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}
function maxIndex() {
  return cards.length - cardsPerView();
}
function cardWidth() {
  return cards[0].offsetWidth;
}
function updateSlider() {
  if (currentIndex < 0) currentIndex = maxIndex();
  if (currentIndex > maxIndex()) currentIndex = 0;
  const moveX = currentIndex * cardWidth();
  carousel.style.transform = `translateX(${moveX}px)`;
  indicators.forEach((btn, i) => {
    const isActive = i === currentIndex;
    btn.classList.toggle("bg-accent", isActive);
    btn.classList.toggle("bg-slate-400", !isActive);
  });
}
nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex > maxIndex()) {
    currentIndex = 0;
  }
  updateSlider();
});
prevBtn.addEventListener("click", () => {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = maxIndex();
  }
  updateSlider();
});
indicators.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentIndex = Number(btn.dataset.index);
    updateSlider();
  });
});
window.addEventListener("resize", updateSlider);
updateSlider();
// end slider
