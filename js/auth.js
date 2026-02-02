// js/auth.js

// Dummy credentials
const dummyUsers = [
  { username: "user1", password: "user123", role: "nasabah" },
  { username: "user2", password: "user123", role: "nasabah" }
];

// Handle login
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const errorMsg = document.getElementById("loginError");

    const user = dummyUsers.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      localStorage.setItem("loggedInUser", JSON.stringify(user));
      window.location.href = "index.html"; // Redirect to dashboard
    } else {
      errorMsg.textContent = "Username atau password salah.";
    }
  });
}

// Handle logout
function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
}

// Proteksi halaman
function protectPage() {
  const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!currentUser) {
    window.location.href = "login.html";
  }
}
