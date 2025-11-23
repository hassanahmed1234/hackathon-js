const btn = document.getElementById('signupBtn');


btn.addEventListener('click', () => {
  var allusers = JSON.parse(localStorage.getItem('allusers')) || []

  const fname = document.getElementById('fname').value;
  const lname = document.getElementById('lname').value;
  const email = document.getElementById('email').value;
  const pass = document.getElementById('pass').value;
  const bio = document.getElementById('bio').value;

  if (fname === '' || lname === '' || email === '' || pass === '') {
    alert('Please fill all fields!');
    return;
  }

  const user = {
    firstname :fname,
    lastname : lname,
    email:  email,
     password : pass 
    }
  allusers.push(user)
  console.log(user);
  console.log(allusers);
  

   localStorage.setItem('allusers',JSON.stringify(allusers))
  alert('Account created successfully!');
  window.location = 'login.html';
});