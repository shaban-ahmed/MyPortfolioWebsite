/* ==========================================================================
   IMAGE VIEWER
   Opens a picture in a large window when its .zoom-button is clicked.
   With .zoom-button--wide, a click zooms in and dragging moves the picture.
   Used by the CLEAR page and the customer service page.
   ========================================================================== */

const viewer = document.querySelector(".image-viewer");
const viewerTitle = viewer.querySelector("h3");
const viewerHint = viewer.querySelector(".image-viewer__hint");
const viewerBody = viewer.querySelector(".image-viewer__body");
const viewerImage = viewerBody.querySelector("img");

const DRAG_DISTANCE = 4; // pixels: a shorter move counts as a click

let dragStart = null;
let wasDragged = false;

/* --------------------------------------------------------------------------
   Open and close
   -------------------------------------------------------------------------- */
function openViewer(button) {
  const picture = button.querySelector("img");
  const isWide = button.classList.contains("zoom-button--wide");

  viewer.classList.toggle("is-wide", isWide);
  viewerBody.classList.remove("is-zoomed");
  viewerTitle.textContent = button.dataset.title;
  viewerHint.textContent = isWide ? "Click the map to zoom in" : "";
  viewerImage.src = picture.src;
  viewerImage.alt = picture.alt;

  viewer.showModal(); // the browser returns the focus to the button on close
  viewer.querySelector(".dialog__close").focus();
}

document.querySelectorAll(".zoom-button").forEach((button) => {
  button.addEventListener("click", () => openViewer(button));
});

viewer.querySelector(".dialog__close").addEventListener("click", () => viewer.close());

// A click on the dark area around the window closes it
viewer.addEventListener("click", (event) => {
  if (event.target === viewer) viewer.close();
});

/* --------------------------------------------------------------------------
   Zoom: the clicked point moves to the centre
   -------------------------------------------------------------------------- */
viewerImage.addEventListener("click", (event) => {
  if (!viewer.classList.contains("is-wide") || wasDragged) {
    wasDragged = false;
    return;
  }

  const box = viewerImage.getBoundingClientRect();
  const clickedX = (event.clientX - box.left) / box.width;
  const clickedY = (event.clientY - box.top) / box.height;

  const isZoomed = viewerBody.classList.toggle("is-zoomed");
  viewerHint.textContent = isZoomed ? "Drag to move · click to fit" : "Click the map to zoom in";

  if (isZoomed) {
    viewerBody.scrollLeft = clickedX * viewerImage.offsetWidth - viewerBody.clientWidth / 2;
    viewerBody.scrollTop = clickedY * viewerImage.offsetHeight - viewerBody.clientHeight / 2;
  }
});

/* --------------------------------------------------------------------------
   Drag
   -------------------------------------------------------------------------- */
viewerBody.addEventListener("pointerdown", (event) => {
  if (!viewerBody.classList.contains("is-zoomed")) return;
  event.preventDefault();
  dragStart = {
    x: event.clientX,
    y: event.clientY,
    left: viewerBody.scrollLeft,
    top: viewerBody.scrollTop,
  };
  wasDragged = false;
  viewerBody.classList.add("is-dragging");
});

window.addEventListener("pointermove", (event) => {
  if (!dragStart) return;
  const moveX = event.clientX - dragStart.x;
  const moveY = event.clientY - dragStart.y;
  if (Math.abs(moveX) + Math.abs(moveY) > DRAG_DISTANCE) wasDragged = true;
  viewerBody.scrollLeft = dragStart.left - moveX;
  viewerBody.scrollTop = dragStart.top - moveY;
});

window.addEventListener("pointerup", () => {
  dragStart = null;
  viewerBody.classList.remove("is-dragging");
});
