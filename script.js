function toggleMenu() {
    const nav = document.getElementById('nav-links');
    if (nav.style.display === 'flex') {
        nav.style.display = 'none';
    } else {
        nav.style.display = 'flex';
        nav.style.flexDirection = 'column';
        nav.style.position = 'absolute';
        nav.style.top = '80px';
        nav.style.left = '0';
        nav.style.width = '100%';
        nav.style.background = '#0b0b0b';
        nav.style.padding = '20px';
        nav.style.textAlign = 'center';
    }
}

// Efek scroll halus (Smooth Scroll)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Inisialisasi Swiper Slider
var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1, // Default untuk HP
    spaceBetween: 20,
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
        dynamicBullets: true, // Titik navigasi mengecil jika banyak
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    breakpoints: {
        // Saat lebar layar >= 768px (Tablet)
        768: {
            slidesPerView: 2,
        },
        // Saat lebar layar >= 1024px (Laptop/Desktop)
        1024: {
            slidesPerView: 3, // Menampilkan 3 foto sekaligus
        }
    }
});

// Kode Menu Toggle sebelumnya tetap di sini
function toggleMenu() {
    const nav = document.getElementById('nav-links');
    // ... (sesuai kode sebelumnya)
}

// Smooth Scroll (Sudah otomatis mengarah ke #gallery)

const audio = document.getElementById('birthdaySong');
const musicIcon = document.getElementById('music-icon');
let isPlaying = false;

// Fungsi untuk play/pause manual
function toggleMusic() {
    if (isPlaying) {
        audio.pause();
        musicIcon.innerHTML = "🔇";
    } else {
        audio.play();
        musicIcon.innerHTML = "🎵";
    }
    isPlaying = !isPlaying;
}

// Trik Autoplay: Jalankan musik saat user melakukan klik pertama kali di mana saja
document.addEventListener('click', function() {
    if (!isPlaying) {
        audio.play().then(() => {
            isPlaying = true;
            musicIcon.innerHTML = "🎵";
        }).catch(error => {
            console.log("Autoplay dicegah oleh browser.");
        });
    }
}, { once: true }); // 'once: true' memastikan ini hanya berjalan sekali

window.addEventListener('load', function() {
    const loader = document.getElementById('loader-wrapper');
    
    // Memberikan waktu 3 detik agar Natalia bisa melihat boarding pass-nya
    setTimeout(() => {
        loader.classList.add('loader-hidden');
    }, 3500); 
});