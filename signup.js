"use strict";

window.dataLayer = window.dataLayer || [];
const signup = document.querySelector("#signup");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const success = document.querySelector("#success");
const submit = signup.querySelector("button[type=submit]");
let accepted = false;

function fieldError(field, message) {
  const error = document.getElementById(field.id + "-error");
  error.hidden = !message;
  error.textContent = message;
  if (message) field.setAttribute("aria-invalid", "true");
  else field.removeAttribute("aria-invalid");
}

signup.addEventListener("submit", event => {
  event.preventDefault();
  if (accepted) return;

  const nameMessage = nameInput.value.trim() ? "" : "Enter your name.";
  const emailValue = emailInput.value.trim();
  const emailMessage = emailInput.validity.valid && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)
    ? ""
    : "Enter a valid email address, like you@example.com.";
  fieldError(nameInput, nameMessage);
  fieldError(emailInput, emailMessage);
  if (nameMessage || emailMessage) {
    (nameMessage ? nameInput : emailInput).focus();
    return;
  }

  accepted = true;
  submit.disabled = true;
  window.dataLayer.push({event: "generate_lead", plan: "starter"});
  success.textContent = "Thanks! Your Starter signup was successful.";
});

[nameInput, emailInput].forEach(field => {
  field.addEventListener("input", () => {
    fieldError(field, "");
    if (!accepted) return;
    accepted = false;
    submit.disabled = false;
    success.textContent = "";
  });
});
