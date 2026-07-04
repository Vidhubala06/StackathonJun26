const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

function setError(field, message) {
  field.classList.add('is-invalid');
  const feedback = field.parentElement.querySelector('.invalid-feedback');
  if (feedback) feedback.textContent = message;
}

function clearError(field) {
  field.classList.remove('is-invalid');
}

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();
  let isValid = true;

  // First Name: required, letters only, min 2 characters
  const firstName = document.getElementById('firstName');
  const namePattern = /^[A-Za-z\s]+$/;
  if (firstName.value.trim() === '') {
    setError(firstName, 'First name is required.');
    isValid = false;
  } else if (firstName.value.trim().length < 2) {
    setError(firstName, 'First name must be at least 2 characters.');
    isValid = false;
  } else if (!namePattern.test(firstName.value.trim())) {
    setError(firstName, 'First name can only contain letters.');
    isValid = false;
  } else {
    clearError(firstName);
  }

  // Last Name: required, letters only, min 1 character
  const lastName = document.getElementById('lastName');
  if (lastName.value.trim() === '') {
    setError(lastName, 'Last name is required.');
    isValid = false;
  } else if (lastName.value.trim().length < 1) {
    setError(lastName, 'Last name must be at least 1 character.');
    isValid = false;
  } else if (!namePattern.test(lastName.value.trim())) {
    setError(lastName, 'Last name can only contain letters.');
    isValid = false;
  } else {
    clearError(lastName);
  }

  // Message: required, min 10 characters, max 500 characters
  const message = document.getElementById('message');
  if (message.value.trim() === '') {
    setError(message, 'Message is required.');
    isValid = false;
  } else if (message.value.trim().length < 10) {
    setError(message, 'Message must be at least 10 characters.');
    isValid = false;
  } else if (message.value.trim().length > 500) {
    setError(message, 'Message cannot exceed 500 characters.');
    isValid = false;
  } else {
    clearError(message);
  }

  // Email: required, valid format
  const email = document.getElementById('email');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (email.value.trim() === '') {
    setError(email, 'E-mail is required.');
    isValid = false;
  } else if (!emailPattern.test(email.value.trim())) {
    setError(email, 'Enter a valid e-mail, e.g. name@example.com.');
    isValid = false;
  } else {
    clearError(email);
  }

  // Phone: required, 7-15 characters (allows +, -, spaces, parentheses)
  const phone = document.getElementById('phone');
  const phonePattern = /^[0-9+\-\s()]{7,15}$/;
  if (phone.value.trim() === '') {
    setError(phone, 'Phone number is required.');
    isValid = false;
  } else if (!phonePattern.test(phone.value.trim())) {
    setError(
      phone,
      'Enter a valid phone number (7-15 digits, may include +, -, spaces).',
    );
    isValid = false;
  } else {
    clearError(phone);
  }

  if (isValid) {
    // 1. Log all form data to the console
    console.log('---- Form Submitted ----');
    console.log({
      firstName: firstName.value.trim(),
      lastName: lastName.value.trim(),
      email: email.value.trim(),
      phone: phone.value.trim(),
      message: message.value.trim(),
    });

    // 2. Show the specific thank-you message
    formSuccess.innerHTML =
      '<i class="bi bi-check-circle me-2"></i>Thank you for getting in touch. One of our team members will reply shortly. During busy periods, it can take up to 24 hours.';
    formSuccess.classList.remove('d-none');

    contactForm.reset();
    document.querySelectorAll('.underline-input').forEach(function (field) {
      field.classList.remove('is-valid');
    });

    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });

    setTimeout(function () {
      formSuccess.classList.add('d-none');
    }, 10000);
  } else {
    formSuccess.classList.add('d-none');
  }
});

// Clear red state as soon as user starts correcting the field
// (moved OUTSIDE the submit handler — attached only once, on page load)
document.querySelectorAll('.underline-input').forEach(function (field) {
  field.addEventListener('input', function () {
    clearError(field);
  });
});
