const form = document.getElementById("registrationForm");
const password = document.getElementById("password");
const strengthFill = document.getElementById("strengthFill");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  let isValid = true;

  const firstName = document.getElementById("firstName");
  const middleName = document.getElementById("middleName");
  const lastName = document.getElementById("lastName");
  const course = document.getElementById("course");
  const gender = document.getElementsByName("gender");
  const terms = document.getElementById("terms");

  const nameRegex = /^[A-Za-z]+$/;
  const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  document.querySelectorAll(".error").forEach(e => e.textContent = "");

  // First Name
  if (!nameRegex.test(firstName.value)) {
    showError(firstName, "Only letters allowed");
    isValid = false;
  }

  // Middle Name (optional)
  if (middleName.value && !nameRegex.test(middleName.value)) {
    showError(middleName, "Only letters allowed");
    isValid = false;
  }

  // Last Name
  if (!nameRegex.test(lastName.value)) {
    showError(lastName, "Only letters allowed");
    isValid = false;
  }

  // Course
  if (course.value === "") {
    showError(course, "Please select a course");
    isValid = false;
  }

  // Password
  if (!passwordRegex.test(password.value)) {
    showError(password, "Min 8 chars, 1 uppercase, 1 number, 1 special char");
    isValid = false;
  }

  // Gender
  let genderSelected = false;
  gender.forEach(g => { if (g.checked) genderSelected = true; });
  if (!genderSelected) {
    showError(gender[0], "Select gender");
    isValid = false;
  }

  // Terms
  if (!terms.checked) {
    showError(terms, "You must accept terms");
    isValid = false;
  }

  if (isValid) {
    alert("Registration Successful!");
    form.reset();
    strengthFill.style.width = "0%";
  }
});

// Error function
function showError(input, message) {
  const formGroup = input.closest(".form-group");
  formGroup.querySelector(".error").textContent = message;
}

// Auto-format names (capitalize first letter)
document.querySelectorAll("#firstName, #middleName, #lastName").forEach(input => {
  input.addEventListener("blur", () => {
    if (input.value) {
      input.value = input.value.charAt(0).toUpperCase() + input.value.slice(1).toLowerCase();
    }
  });
});

// Password strength bar logic
password.addEventListener("input", () => {
  let strength = 0;

  if (password.value.length >= 8) strength++;
  if (/[A-Z]/.test(password.value)) strength++;
  if (/\d/.test(password.value)) strength++;
  if (/[@$!%*?&]/.test(password.value)) strength++;

  const percentage = (strength / 4) * 100;
  strengthFill.style.width = percentage + "%";
});