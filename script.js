const form = document.getElementById("contact-form");
const fullName = document.getElementById("full-name");
const email = document.getElementById("email");
const message = document.getElementById("message");
const feedback = document.getElementById("feedback");

function showError(field, text) {
  feedback.textContent = text;
  feedback.className = "error";
  field.setAttribute("aria-invalid", "true");
  field.setAttribute("aria-describedby", "feedback");
  field.focus();
}

form.addEventListener("submit", function (event) {
  // Keep the page open and do not send any data.
  event.preventDefault();

  // Clear the previous validation state.
  feedback.textContent = "";
  feedback.className = "";
  for (const field of [fullName, email, message]) {
    field.removeAttribute("aria-invalid");
    field.removeAttribute("aria-describedby");
  }

  // trim() treats spaces-only input as empty.
  const nameValue = fullName.value.trim();
  const emailValue = email.value.trim();
  const messageValue = message.value.trim();

  if (!nameValue) {
    showError(fullName, "Please enter your name.");
    return;
  }

  if (!emailValue) {
    showError(email, "Please enter your email address.");
    return;
  }

  // Require a valid email input and a domain with a dot.
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email.validity.typeMismatch || !emailPattern.test(emailValue)) {
    showError(email, "Please check your email address.");
    return;
  }

  if (!messageValue) {
    showError(message, "Please enter your message.");
    return;
  }

  // This is a practice form: display a message and reset the fields only.
  feedback.textContent = `Thanks, ${nameValue}! Your form is complete.`;
  feedback.className = "success";
  form.reset();
});
