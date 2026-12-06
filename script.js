const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const topicError = document.getElementById("topic-error");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setError(input, message) {
  const error = document.getElementById(input.id + "-error");

  if (message) {
    error.textContent = message;
    error.hidden = false;
    input.setAttribute("aria-invalid", "true");
  } else {
    error.textContent = "";
    error.hidden = true;
    input.removeAttribute("aria-invalid");
  }
}

const toggleButton = document.querySelector("#toggle-certs");
const certsPanel = document.querySelector("#certs-panel");

if (toggleButton && certsPanel) {
  toggleButton.addEventListener("click", function () {
    const isOpen = toggleButton.getAttribute("aria-expanded") === "true";

    if (isOpen) {
      certsPanel.style.display = "none";
      toggleButton.textContent = "Show certifications";
      toggleButton.setAttribute("aria-expanded", "false");
    } else {
      certsPanel.style.display = "";
      toggleButton.textContent = "Hide certifications";
      toggleButton.setAttribute("aria-expanded", "true");
    }
  });
}

if (form) {
  nameInput.addEventListener("input", function () {
    if (nameInput.value.trim() !== "") {
      setError(nameInput, "");
    }
  });

  emailInput.addEventListener("input", function () {
    if (emailPattern.test(emailInput.value.trim())) {
      setError(emailInput, "");
    }
  });

  messageInput.addEventListener("input", function () {
    if (messageInput.value.trim().length >= 10) {
      setError(messageInput, "");
    }
  });

  document.querySelectorAll('input[name="topic"]').forEach(function (radio) {
    radio.addEventListener("change", function () {
      topicError.hidden = true;
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    status.hidden = true;

    const problems = [];

    if (nameInput.value.trim() === "") {
      setError(nameInput, "Please enter your name.");
      problems.push(nameInput);
    } else {
      setError(nameInput, "");
    }

    if (!emailPattern.test(emailInput.value.trim())) {
      setError(emailInput, "Please enter a valid email address, like name@example.com.");
      problems.push(emailInput);
    } else {
      setError(emailInput, "");
    }

    const chosenTopic = form.querySelector('input[name="topic"]:checked');
    if (!chosenTopic) {
      topicError.hidden = false;
      problems.push(document.getElementById("topic-job"));
    } else {
      topicError.hidden = true;
    }

    if (messageInput.value.trim().length < 10) {
      setError(messageInput, "Please write a message of at least 10 characters.");
      problems.push(messageInput);
    } else {
      setError(messageInput, "");
    }

    if (problems.length > 0) {
      problems[0].focus();
      return;
    }

    form.reset();
    status.hidden = false;
  });
}
