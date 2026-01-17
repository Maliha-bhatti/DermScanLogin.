// ================= NAVBAR TOGGLE =================
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
if(hamburger){
    hamburger.addEventListener('click',()=>{navLinks.classList.toggle('show');});
}

// ================= DARK / LIGHT MODE =================
const toggleBtn = document.getElementById('toggleMode');
if(toggleBtn){
    toggleBtn.addEventListener('click',()=>{
        document.body.classList.toggle('dark-mode');
        toggleBtn.textContent = document.body.classList.contains('dark-mode')?'☀️':'🌙';
    });
}

// ================= CARDS ANIMATION =================
const cards = document.querySelectorAll('.disease-card');
window.addEventListener('load',()=>{
    cards.forEach((card,index)=>{
        setTimeout(()=>{
            card.style.opacity=1;
            card.style.transform='translateY(0)';
        },index*150);
    });
});

// ================= DISEASE CARD CLICK =================
cards.forEach(card=>{
    card.addEventListener('click',()=>{
        card.classList.toggle('active');
    });
});

// ================= START SCAN BUTTON =================
const startScanBtn = document.querySelector('.btn-primary');
const fileInput = document.getElementById('fileInput');

if(startScanBtn && fileInput){
    startScanBtn.addEventListener('click',()=>{ fileInput.click(); });
    fileInput.addEventListener('change',(e)=>{
        console.log(e.target.files);
        // future: process scan
    });
}
