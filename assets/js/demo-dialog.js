/* ==========================================================================
   DEMO WINDOW
   Opens the "Try the demo" link in a window on the page.
   On phones, the link opens in a new tab as usual.
   Used by the GROW page.
   ========================================================================== */

const demoLink = document.querySelector(".demo-button");
const demoDialog = document.querySelector(".demo-dialog");
const demoFrame = demoDialog.querySelector("iframe");

const EMPTY_PAGE = "about:blank";

demoLink.addEventListener("click", (event) => {
  const isPhone = window.matchMedia("(max-width: 760px)").matches;
  const isInsideFrame = window.self !== window.top;
  if (isPhone || isInsideFrame) return;

  event.preventDefault();
  demoFrame.src = demoLink.href;
  demoDialog.showModal(); // the browser returns the focus to the link on close
  demoDialog.querySelector(".dialog__close").focus();
});

demoDialog.querySelector(".dialog__close").addEventListener("click", () => demoDialog.close());

// A click on the dark area around the window closes it
demoDialog.addEventListener("click", (event) => {
  if (event.target === demoDialog) demoDialog.close();
});

// Stop the demo and its sound when the window closes
demoDialog.addEventListener("close", () => {
  demoFrame.src = EMPTY_PAGE;
});
