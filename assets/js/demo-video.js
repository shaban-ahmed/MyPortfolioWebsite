/* ==========================================================================
   DEMO VIDEO
   Plays the silent header video. Visitors who prefer less movement, or whose
   browser blocks autoplay, get play controls instead.
   Used by the xAPI page.
   ========================================================================== */

const video = document.querySelector(".case-header video");
const prefersLessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function showControls() {
  video.controls = true;
}

if (prefersLessMotion) {
  showControls();
} else {
  video.play().catch(showControls);
}
