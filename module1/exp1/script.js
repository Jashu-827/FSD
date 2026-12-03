// Get the form and the message paragraph
const form = document.getElementById("registerForm");
const message = document.getElementById("message");

// Run when the Register button is clicked
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  // Read the values entered by the student
  const name = document.getElementById("name").value;
  const group = document.getElementById("group").value;
  const year = document.getElementById("year").value;

  // Show a welcome message
  message.textContent =
    "Welcome, " + name + "! You are registered for " + group + " (" + year + ") mock tests.";

  form.reset(); // clear the form
});