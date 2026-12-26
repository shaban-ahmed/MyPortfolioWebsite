/* ==========================================================================
   CONTACT FORM
   Sends the homepage form to Formspree without leaving the page.
   The Formspree address is in index.html, in the form's "action".
   ========================================================================== */

const form = document.querySelector(".contact-form");
const formStatus = form.querySelector(".contact-form__status");
const sendButton = form.querySelector("button[type=submit]");

const MESSAGES = {
  sending: "Sending…",
  success: "Thank you! Your message was sent. I will reply by email soon.",
  error:
    "Sorry, the message could not be sent. Please try again, or email contact@shaabanahmed.com.",
};

function showStatus(type) {
  formStatus.textContent = MESSAGES[type];
  formStatus.classList.toggle("is-success", type === "success");
  formStatus.classList.toggle("is-error", type === "error");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  sendButton.disabled = true;
  showStatus("sending");

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });
    if (!response.ok) {
      throw new Error(`Formspree answered with ${response.status}`);
    }
    form.reset();
    showStatus("success");
  } catch (error) {
    console.error(error);
    showStatus("error");
  } finally {
    sendButton.disabled = false;
  }
});
