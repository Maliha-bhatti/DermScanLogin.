
// ================= NAVBAR TOGGLE =================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

// ================= DARK / LIGHT MODE =================
const toggleBtn = document.getElementById('toggleMode');

toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    toggleBtn.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

// ================= START SCAN BUTTON =================
const startScanBtn = document.getElementById('startScan');
const fileInput = document.getElementById('fileInput');

startScanBtn.addEventListener('click', () => {
    fileInput.click(); // open file dialog
});

fileInput.addEventListener('change', (event) => {
    const files = event.target.files;
    console.log(files); // future: scan processing
});



