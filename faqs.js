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

// ACCORDION FUNCTIONALITY
const accordions = document.getElementsByClassName("accordion");
for (let i = 0; i < accordions.length; i++) {
    accordions[i].addEventListener("click", function() {
        this.classList.toggle("active");
        const panel = this.nextElementSibling;
        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
}
