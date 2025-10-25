const userNameInput = document.createElement('input');
userNameInput.type = 'text';
userNameInput.id = 'userName';
userNameInput.placeholder = 'User Name';

const passwordInput = document.createElement('input');
passwordInput.type = 'password';
passwordInput.id = 'password';
passwordInput.placeholder = 'Password';

// Create a form element to hold the input fields
const form = document.createElement('form');
form.id = 'userForm';
form.appendChild(userNameInput);
form.appendChild(passwordInput);

// Add event listener to handle form submission
form.addEventListener('submit', function (event) {
    event.preventDefault(); // Prevent form submission from reloading the page

    // Get the values from the input fields
    const userName = userNameInput.value;
    const password = passwordInput.value;

    // Store the values in local storage
    localStorage.setItem('userName', userName);
    localStorage.setItem('password', password);

    // Clear the input fields
    userNameInput.value = '';
    passwordInput.value = '';
});

// Append the form to the document body
document.body.appendChild(form);