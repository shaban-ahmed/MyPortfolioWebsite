/* ==========================================================================
   MAIN
   The phone menu and the up button. Every page loads this file.
   ========================================================================== */

/* --------------------------------------------------------------------------
   Phone menu
   -------------------------------------------------------------------------- */
const nav = document.querySelector(".site-nav");
const menuButton = document.querySelector(".site-nav__button");

function setMenu(isOpen) {
  nav.classList.toggle("is-open", isOpen);
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.textContent = isOpen ? "✕" : "☰";
}

menuButton.addEventListener("click", () => {
  setMenu(!nav.classList.contains("is-open"));
});

// Close the menu after a link is chosen
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

/* --------------------------------------------------------------------------
   Up button: appears after scrolling down
   -------------------------------------------------------------------------- */
const SHOW_AFTER = 600; // pixels
const backToTop = document.querySelector(".back-to-top");

function updateBackToTop() {
  backToTop.classList.toggle("is-visible", window.scrollY > SHOW_AFTER);
}

window.addEventListener("scroll", updateBackToTop, { passive: true });
updateBackToTop();

backToTop.addEventListener("click", () => {
  // The scroll is smooth or instant depending on base.css
  window.scrollTo({ top: 0 });
  // Move keyboard users to the top as well
  document.querySelector(".site-logo").focus({ preventScroll: true });
});
