const loginBtn = document.getElementById('loginBtn');
const loginEmail = document.getElementById('loginEmail');
const loginPass = document.getElementById('loginPass');

loginBtn.addEventListener('click', () => {
    const email = loginEmail.value.trim();
    const pass = loginPass.value.trim();

    if (!email || !pass) {
        alert('Please fill all fields');
        return;
    }

    // Check against localStorage signup data
   var allusers = JSON.parse(localStorage.getItem('allusers')) || []
    var userFound = allusers.find(u => u.email === email && u.password === pass);

    localStorage.setItem('loggedIn', JSON.stringify(userFound))
    console.log(userFound);

    if (userFound) {
        alert('Login successful!');
        window.location = 'profile.html'; // Redirect to newsfeed
    } else {
        alert('Invalid email or password');
    }
});