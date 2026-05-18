const form = document.getElementbyId('loginForm');
const emailInput = document.getElementbyId('email');
const passwordInput = document.getElementbyId('password');
const emailError = document.getElementbyId('emailError');
const passwordError = document.getElementbyId ('passwordError');
const successMessage = document.getElementbyId ('successMessage');

form.addEventListener('submit', function(event)) {
   event.preventDefault();

   let isValid = true;

emailError.textContent='';
passwordError.textContent='';
successMessage.textContent='';

emailInput.style.borderColor='#cbd5e1';
passwordInput.style.borderColor='#cbd5e1';

const emailValue = emailInput.value.trim();
const passwordValue = passwordInput.value.trim();

if (emailValue === ''){
emailError.textContent='Email address is required.';