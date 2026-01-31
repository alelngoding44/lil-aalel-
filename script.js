// 1. FUNGSI UNTUK MOBILE MENU (HAMBURGER)
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');

// saat tombol di klik
hamburgerBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// fungsi tambahan tutup menu saat link diklik
function togglemenu() {
    mobileMenu.classList.add('hidden');
}

// 2. FUNGSI UNTUK CONTACT FORM
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function (e) {
    // 3. mencegah reload
    e.preventDefault();

    // 4. ambil nama
    const nama = document.getElementById('nameinput').value;

    // 5. alert
    alert(`Terima kasih ${nama}! Pesan anda telah dikirim (Simulasi).`);

    // 6. reset form
    contactForm.reset();
});

// 3. NAVBAR SHADOW SAAT SCROLL
window.addEventListener('scroll', function () {
    const navbar = document.getElementById('navbar');

    if (window.scrollY > 50) {
        navbar.classList.add('shadow-lg');
    } else {
        navbar.classList.remove('shadow-lg');
    }
});
