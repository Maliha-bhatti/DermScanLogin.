// NAVBAR & DARK MODE
const toggleBtn = document.getElementById("toggleMode");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    toggleBtn.textContent =
        document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});
const logoutBtn = document.querySelector(".btn-primary");

logoutBtn.addEventListener("click", () => {
    alert("Logged out (UI simulation only) ✅");
    // future: window.location.href = "login.html";
});
