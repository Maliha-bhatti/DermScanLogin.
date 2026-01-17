const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const toggleBtn = document.getElementById("toggleMode");

hamburger?.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    toggleBtn.textContent =
        document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});

function openCase() {
    alert("This is a UI prototype. Backend will be integrated later.");
}
