// Password strength checker (runs while typing)
function checkStrength() {
  var pwd = document.getElementById("password").value;
  var msg = document.getElementById("strength");
  var score = 0;

  if (pwd.length >= 8) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[a-z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[@#$%&*!]/.test(pwd)) score++;

  if (pwd.length === 0) {
    msg.innerHTML = "";
  } else if (score <= 2) {
    msg.innerHTML = "Weak";
    msg.style.color = "red";
  } else if (score <= 4) {
    msg.innerHTML = "Medium";
    msg.style.color = "orange";
  } else {
    msg.innerHTML = "Strong";
    msg.style.color = "green";
  }
}

// Main validation function
function validateForm() {
  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var mobile = document.getElementById("mobile").value.trim();
  var year = document.getElementById("year").value;
  var pwd = document.getElementById("password").value;
  var confirm = document.getElementById("confirm").value;
  var valid = true;

  // clear old errors
  document.getElementById("nameError").innerHTML = "";
  document.getElementById("emailError").innerHTML = "";
  document.getElementById("mobileError").innerHTML = "";
  document.getElementById("yearError").innerHTML = "";
  document.getElementById("passwordError").innerHTML = "";
  document.getElementById("confirmError").innerHTML = "";

  // Name: only letters and spaces, minimum 3 characters
  if (!/^[A-Za-z ]{3,}$/.test(name)) {
    document.getElementById("nameError").innerHTML = "Enter a valid name (letters only, min 3)";
    valid = false;
  }

  // Email format
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById("emailError").innerHTML = "Enter a valid email address";
    valid = false;
  }

  // Mobile: 10 digits, starting with 6-9
  if (!/^[6-9][0-9]{9}$/.test(mobile)) {
    document.getElementById("mobileError").innerHTML = "Enter a valid 10 digit mobile number";
    valid = false;
  }

  // Year must be selected
  if (year === "") {
    document.getElementById("yearError").innerHTML = "Please select your year";
    valid = false;
  }

  // Password: min 8, upper, lower, digit, special character
  if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@#$%&*!]).{8,}$/.test(pwd)) {
    document.getElementById("passwordError").innerHTML =
      "Min 8 characters with uppercase, lowercase, number and special character";
    valid = false;
  }

  // Confirm password
  if (confirm !== pwd || confirm === "") {
    document.getElementById("confirmError").innerHTML = "Passwords do not match";
    valid = false;
  }

    if (valid) {
    alert("Registration Successful! Welcome to JEE Mock Test Portal.");
    window.location.href = "../exp3/survey.html";
  }
  return false;
}