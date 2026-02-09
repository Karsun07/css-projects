const obj = {
    username: "Kartik",
    password: "2@elephant",
};

const res = document.getElementById('result');
const form = document.querySelector('form');

form.addEventListener('submit', (e) => {
    e.preventDefault(); 
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === obj.username && password === obj.password) {
        res.textContent = "Welcome Kartik";
    } else {
        res.textContent = "Invalid username or password";
    }
});