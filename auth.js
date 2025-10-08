function handleSignup(event) {
  event.preventDefault();
  const username = document.getElementById('signup-username').value;
  const password = document.getElementById('signup-password').value;

  if (localStorage.getItem(username)) {
    alert("User already exists!");
  } else {
    localStorage.setItem(username, JSON.stringify({ password }));
    alert("Signup successful!");
    window.location.href = 'login.html';
  }
}

function handleLogin(event) {
  event.preventDefault();
  const username = document.getElementById('login-username').value;
  const password = document.getElementById('login-password').value;

  const user = JSON.parse(localStorage.getItem(username));
  if (user && user.password === password) {
    localStorage.setItem('loggedInUser', username);
    alert("Login successful!");
    window.location.href = 'index.html';
  } else {
    alert("Invalid credentials!");
  }
}

