import "./style.css";

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;
  const form = e.target;
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  const successMsg = document.getElementById("successMsg");

  document.querySelectorAll(".error").forEach((el) => {
    el.textContent = "";
    el.classList.remove("show");
  });

  successMsg.classList.remove("show");
  successMsg.textContent = "";

  if (name.value.trim() === "") {
    showError(name, "Name is required.");
    isValid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email.value.trim() === "") {
    showError(email, "Email is required.");
    isValid = false;
  } else if (!emailRegex.test(email.value.trim())) {
    showError(email, "Enter a valid email.");
    isValid = false;
  }

  if (message.value.trim() === "") {
    showError(message, "Message is required.");
    isValid = false;
  }

  if (isValid) {
    successMsg.textContent = "✅ Form submitted successfully!";
    successMsg.classList.add("show");
    name.value = "";
    email.value = "";
    message.value = "";
    setTimeout(() => {
      successMsg.classList.remove("show");
    }, 3000);
  } else {
    form.classList.add("shake");
    setTimeout(() => form.classList.remove("shake"), 400);
  }
});

function showError(input, message) {
  const errorEl = input.nextElementSibling;
  errorEl.textContent = message;
  errorEl.classList.add("show");
}
