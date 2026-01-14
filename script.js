const loginForm = document.querySelector('#loginForm');
const usernameInput = document.querySelector('#username');
const passwordInput = document.querySelector('#password');
const roleSelect = document.querySelector('#role');
const togglePassword = document.querySelector('#togglePassword');

// Password Visibility Toggle
togglePassword.addEventListener('click', function () {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    this.textContent = type === 'password' ? 'Show' : 'Hide';
});

// Login and Redirect Logic
loginForm.addEventListener('submit', function (e) {
    const role = roleSelect.value;
    const username = usernameInput.value;
    const password = passwordInput.value;

    // Local validation for Admin
    if (role === 'admin' && username === 'admin' && password === 'admin123') {
        e.preventDefault(); // Stop form submission to PHP for local testing
        window.location.href = 'admin.html';
    } else if (role !== 'admin') {
        // If it's not admin, let the form submit to login.php to check database
        // No e.preventDefault() here means it will try to send data to your PHP file
    } else {
        e.preventDefault();
        alert('Invalid Admin Credentials!');
    }
});
