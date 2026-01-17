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
