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

const goalForm = document.querySelector("#goal-form");
const goalInput = document.querySelector("#goal-input");
const goalList = document.querySelector("#goal-list");

function addGoal(text) {
  const item = document.createElement("li");
  const goalText = document.createElement("span");
  goalText.textContent = text;

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "remove-button";
  removeButton.textContent = "Remove";
  removeButton.setAttribute("aria-label", "Remove " + text);

  removeButton.addEventListener("click", function () {
    item.remove();
    goalInput.focus();
  });

  item.appendChild(goalText);
  item.appendChild(removeButton);
  goalList.appendChild(item);
}

if (goalForm && goalInput && goalList) {
  const startingGoals = ["Google Cybersecurity Certificate", "Network security", "IT support"];

  startingGoals.forEach(function (goal) {
    addGoal(goal);
  });

  goalInput.addEventListener("input", function () {
    if (goalInput.value.trim() !== "") {
      setError(goalInput, "");
    }
  });

  goalForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const newGoal = goalInput.value.trim();

    if (newGoal === "") {
      setError(goalInput, "Please type a skill or topic first.");
      goalInput.focus();
      return;
    }

    setError(goalInput, "");
    addGoal(newGoal);
    goalForm.reset();
    goalInput.focus();
  });
}

if (form) {
  const messageCounter = document.createElement("p");
  messageCounter.id = "message-counter";
  messageCounter.textContent = "0 / 10 characters minimum";
  messageCounter.style.margin = "0";
  messageCounter.style.fontSize = "0.875rem";
  messageCounter.style.color = "#c9d3e6";
  messageInput.after(messageCounter);

  function updateMessageCounter() {
    const length = messageInput.value.trim().length;
    messageCounter.textContent = length + " / 10 characters minimum";

    if (length >= 10) {
      messageCounter.style.color = "#7dd3fc";
      messageInput.style.borderColor = "#38bdf8";
    } else {
      messageCounter.style.color = "#c9d3e6";
      messageInput.style.borderColor = "";
    }
  }

  messageInput.addEventListener("input", updateMessageCounter);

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
    updateMessageCounter();
    status.hidden = false;
  });
}


const adviceButton = document.getElementById('advice-button');

if (adviceButton) {
  const adviceResult = document.getElementById('advice-result');
  const adviceError = document.getElementById('advice-error');

  adviceButton.addEventListener('click', () => {
    adviceError.hidden = true;
    adviceResult.textContent = 'Loading...';

    fetch('https://api.adviceslip.com/advice', { cache: 'no-store' })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Server responded with status ' + response.status);
        }
        return response.json();
      })
      .then((data) => {
        adviceResult.textContent = data.slip.advice;
      })
      .catch((error) => {
        adviceResult.textContent = '';
        adviceError.textContent = 'Could not load advice. Please try again. (' + error.message + ')';
        adviceError.hidden = false;
      });
  });
}