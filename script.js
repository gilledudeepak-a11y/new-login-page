const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

loginForm.addEventListener('submit', function (event) {
  event.preventDefault();
  let isValid = true;

  if (!emailInput.value.trim()) {
    emailError.textContent = 'Email is required.';
    isValid = false;
  } else if (!validateEmail(emailInput.value.trim())) {
    emailError.textContent = 'Enter a valid email address.';
    isValid = false;
  } else {
    emailError.textContent = '';
  }

  if (!passwordInput.value.trim()) {
    passwordError.textContent = 'Password is required.';
    isValid = false;
  } else if (passwordInput.value.length < 6) {
    passwordError.textContent = 'Password must be at least 6 characters.';
    isValid = false;
  } else {
    passwordError.textContent = '';
  }

  if (isValid) {
    alert('Login successful!');
    loginForm.reset();
  }
});
