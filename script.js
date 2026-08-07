// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-analytics.js";
  import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyBhHbCiVrW8MX8bBIOsIunYTCUcK-leWMY",
    authDomain: "my-personal-website-98d52.firebaseapp.com",
    projectId: "my-personal-website-98d52",
    storageBucket: "my-personal-website-98d52.firebasestorage.app",
    messagingSenderId: "361489444515",
    appId: "1:361489444515:web:77d7e0c0ce01a7a7c99916",
    measurementId: "G-E388XGE157"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const db = getFirestore(app);

const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section, main');

// ==========================================
// FITUR HAMBURGER MENU (MOBILE)
// ==========================================
const hamburger = document.getElementById('hamburger');
const navLinksContainer = document.querySelector('.nav-links');

if (hamburger && navLinksContainer) {
    // Buka/tutup menu saat ikon hamburger diklik
    hamburger.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
        hamburger.classList.toggle('active');

        // Ganti ikon antara garis tiga (menu) dan silang (x)
        const icon = hamburger.querySelector('i');
        if (navLinksContainer.classList.contains('active')) {
            icon.classList.replace('bx-menu', 'bx-x');
        } else {
            icon.classList.replace('bx-x', 'bx-menu');
        }
    });

    // Tutup menu otomatis saat salah satu link navigasi diklik
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.querySelector('i').classList.replace('bx-x', 'bx-menu');
        });
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', function(e) { 
        if (this.getAttribute('href') === '#beranda') {
            e.preventDefault(); 
            window.scrollTo({
                top: 0, 
                behavior: 'smooth'
            });
        }
    });
});

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        
        if (window.scrollY >= (sectionTop - 150)) { 
            current = section.getAttribute('id'); 
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ==========================================
// FITUR MULTI-BAHASA (TOGGLE ID/EN)
// ==========================================

// 1. Buat Kamus Terjemahan
const translations = {
    "id": {
        "nav_home": "Beranda",
        "nav_about": "Tentang",
        "nav_edu": "Pendidikan",
        "nav_awards": "Prestasi",
        "nav_portfolio": "Portofolio",
        "nav_gallery": "Galeri",
        "nav_contact": "Kontak",
        "hero_greeting": "Halo, Saya",
        "hero_role": "Mahasiswa Teknik Informatika",
        "hero_location": "BTP, Makassar, Sulawesi Selatan, Indonesia",
        "btn_cv": "Unduh CV",
        "btn_contact": "Hubungi Saya",
        "title_about": "Tentang Saya",
        "title_edu": "Pendidikan",
        "title_awards": "Prestasi & Penghargaan",
        "title_portfolio": "Portofolio",
        "title_gallery": "Galeri",
        "title_contact": "Hubungi Saya",
        "about_text": "Mahasiswa Teknik Informatika Universitas Hasanuddin dengan minat besar dalam dunia teknologi dan pemrograman. Sebagai anggota GDGoC Unhas dan Coder Institute, saya terbiasa aktif berkolaborasi dalam komunitas untuk memperluas wawasan teknis dan mengasah kemampuan problem-solving. Berdedikasi untuk memberikan kontribusi nyata melalui kerja tim dan pembelajaran berkelanjutan.",
        "edu_date": "2025 - Sekarang",
        "edu_institution": "Universitas Hasanuddin",
        "edu_major": "Program Studi Teknik Informatika",
        "edu_description": "Mempelajari fondasi ilmu komputer, struktur data, dasar pemrograman, sistem digital, serta analisis sistem. Keterampilan teknis dan kemampuan kolaborasi tim ini dikembangkan lebih lanjut melalui keaktifan di organisasi teknologi mahasiswa seperti GDGoC Unhas dan Coder Institute, khususnya dalam implementasi praktis pengembangan web dan pembuatan proyek digital.",
        "edu_major2": "Jurusan Matematika dan Ilmu Pengetahuan Alam",
        "edu_description2": "Membangun fondasi akademik yang kuat dan latihan kedisplinan diri, serta aktif dalam berbagai kegiatan internal sekolah berupa perlombaan dan kepanitiaan untuk melatih kemampuan komunikasi, manajemen waktu, dan problem solving.",
        "awards_title": "Juara 1 Hifdzhil Qur'an 10 Juz MTQM",
        "award_issuer": "Universitas Hasanuddin",
        "awards_title2": "Juara 3 Hifdzhil Qur'an UFTC",
        "awards_title3": "Santri Terbaik Asrama Al-Ghazali",
        "awards_title4": "Santri Teladan 1 Kelas XI MA MIPA",
        "awards_title5": "Menyelesaikan Setoran Al-Qur'an 30 Juz",
        "awards_title6": "Juara 1 Hifdzhil Qur'an 2 Juz Fadeli Luran Cup",
        "awards_title7": "Juara Harapan 2 Fisika Terintegrasi KSM Tingkat Kota",
        "award_issuer2": "Kementrian Agama Republik Indonesia",
        "awards_title8": "Juara 1 Ceramah Bahasa Arab ILITYUM",
        "portfolio_title": "Website GDGoC Unhas",
        "portfolio_desc": "Website untuk memperkenalkan organisasi GDGoC Unhas kepada para mahasiswa baru khususnya mahasiswa Teknik Informatika.",
        "btn_project": "Lihat Proyek",
        "portfolio_desc2": "Aplikasi berbasis webcam yang dapat mendeteksi angka yang ditunjukkan oleh jari menggunakan teachable machine.",
        "portfolio_desc3": "Rancangan desain antarmuka mobile untuk aplikasi pembelajaran adaptif bernama LearnAdapt.",
        "portfolio_title2": "Video Animasi 2D",
        "portfolio_desc4": "Animasi 2D sederhana untuk mengedukasi mahasiswa mengenai dampak begadang terhadap kehidupan.",
        "portfolio_desc5": "Sebuah website pribadi yang menampilkan informasi tentang saya meliputi prestasi, portofolio, galeri dan kontak.",
        "contact_info": "Informasi Kontak",
        "contact_phone": "Telepon",
        "contact_message": "Kirim Pesan",
        "contact_name": "Nama",
        "contact_message2": "Pesan",
        "contact_message3": "Kirim Pesan",
        "footer_copyright": "Hak Cipta Dilindungi.",
        "footer_made": "Dibuat dengan ❤️ di Makassar",
        "place_name": "Nama Anda",
        "place_message": "Tulis pesan Anda...",
        "place_email": "email@contoh.com",
        "btn_cert": "Lihat Sertifikat",
    },

    "en": {
        "nav_home": "Home",
        "nav_about": "About",
        "nav_edu": "Education",
        "nav_awards": "Awards",
        "nav_portfolio": "Portfolio",
        "nav_gallery": "Gallery",
        "nav_contact": "Contact",
        "hero_greeting": "Hello, I'm",
        "hero_role": "Informatics Engineering Student",
        "hero_location": "BTP, Makassar, South Sulawesi, Indonesia",
        "btn_cv": "Download CV",
        "btn_contact": "Contact Me",
        "title_about": "About Me",
        "title_edu": "Education",
        "title_awards": "Awards & Achievements",
        "title_portfolio": "Portfolio",
        "title_gallery": "Gallery",
        "title_contact": "Contact Me",
        "about_text": "Informatics Engineering student at Hasanuddin University with a strong interest in technology and programming. As a member of GDGoC Unhas and Coder Institute, I am accustomed to actively collaborating within communities to expand technical knowledge and hone problem-solving skills. Committed to making tangible contributions through teamwork and continuous learning.",
        "edu_date": "2025 - Present",
        "edu_institution": "Hasanuddin University",
        "edu_major": "Informatics Engineering Program",
        "edu_description": "Studying the foundations of computer science, data structures, programming basics, digital systems, and system analysis. These technical skills and teamwork abilities are further developed through active participation in student technology organizations such as GDGoC Unhas and Coder Institute, particularly in practical implementations of web development and digital project creation.",
        "edu_major2": "Department of Mathematics and Natural Sciences",
        "edu_description2": "Building a strong academic foundation and practicing self-discipline, while actively participating in various internal school activities such as competitions and committees to enhance communication skills, time management, and problem-solving abilities.",
        "awards_title": "1st Place in Hifdzhil Qur'an 10 Juz MTQM",
        "award_issuer": "Hasanuddin University",
        "awards_title2": "3rd Place in Hifdzhil Qur'an UFTC",
        "awards_title3": "Best Student at Al-Ghazali Dormitory",
        "awards_title4": "1st Place Exemplary Student in Class XI MA MIPA",
        "awards_title5": "Completed Al-Qur'an 30 Juz Recitation",
        "awards_title6": "1st Place in Hifdzhil Qur'an 2 Juz Fadeli Luran Cup",
        "awards_title7": "5th Place in Integrated Physics KSM City Level",
        "award_issuer2": "Ministry of Religious Affairs of the Republic of Indonesia",
        "awards_title8": "1st Place in Arabic Speech ILITYUM",
        "portfolio_title": "GDGoC Unhas Website",
        "portfolio_desc": "A website to introduce the GDGoC Unhas organization to new students, especially Informatics Engineering students.",
        "btn_project": "View Project",
        "portfolio_desc2": "A webcam-based application that can detect numbers shown by fingers using teachable machine.",
        "portfolio_desc3": "A mobile interface design for an adaptive learning application called LearnAdapt.",
        "portfolio_title2": "2D Animation Video",
        "portfolio_desc4": "A simple 2D animation to educate students about the impact of staying up late on life.",
        "portfolio_desc5": "A personal website that showcases information about me, including achievements, portfolio, gallery, and contact.",
        "contact_info": "Contact Information",
        "contact_phone": "Phone Number",
        "contact_message": "Send a Message",
        "contact_name": "Name",
        "contact_message2": "Message",
        "contact_message3": "Send Message",
        "footer_copyright": "All Rights Reserved.",
        "footer_made": "Made with ❤️ in Makassar",
        "place_name": "Your Name",
        "place_message": "Write your message...",
        "place_email": "email@example.com",
        "btn_cert": "View Certificates",
    }
};

// 2. Ambil elemen tombol dan teks bahasa
const langBtn = document.querySelector('.lang-btn');
const langText = document.getElementById('lang-text');
let currentLang = 'id'; // Bahasa default saat pertama kali dimuat

// 3. Tambahkan event saat tombol bahasa diklik
langBtn.addEventListener('click', () => {
    // Ubah status bahasa (Jika ID jadikan EN, jika EN jadikan ID)
    currentLang = currentLang === 'id' ? 'en' : 'id';
    
    // Ubah teks pada tombol navbar (ID / EN)
    langText.textContent = currentLang.toUpperCase();

    // 4. Cari SEMUA elemen yang punya atribut data-i18n di HTML
    const elementsToTranslate = document.querySelectorAll('[data-i18n]');
    
    // 5. Ganti teks atau placeholder sesuai dengan kamus terjemahan
    elementsToTranslate.forEach(element => {
        const key = element.getAttribute('data-i18n');
        
        // Cek apakah kuncinya ada di kamus
        if (translations[currentLang][key]) {
            
            // LOGIKA BARU: Cek apakah elemen ini adalah form input/textarea
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                // Jika iya, ubah placeholder-nya
                element.placeholder = translations[currentLang][key];
            } else {
                // Jika tidak (seperti tag p, h1, span, a), ubah teks isinya
                element.textContent = translations[currentLang][key];
            }
            
        }
    }
);});

// ==========================================
// FITUR LIGHTBOX GALERI
// ==========================================
const galleryImages = document.querySelectorAll('.gallery-item img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const closeLightbox = document.querySelector('.close-lightbox');

// 1. Membuka Lightbox saat foto galeri diklik
galleryImages.forEach(img => {
    img.addEventListener('click', function() {
        lightboxImg.src = this.src; // Salin sumber foto yang diklik ke lightbox
        lightbox.classList.add('active'); // Tampilkan lightbox
        document.body.style.overflow = 'hidden'; // Kunci scroll layar utama
    });
});

// 2. Menutup Lightbox saat tombol "X" diklik
closeLightbox.addEventListener('click', () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto'; // Kembalikan fungsi scroll layar utama
});

// 3. Menutup Lightbox saat area kosong (background gelap) diklik
lightbox.addEventListener('click', (e) => {
    if (e.target !== lightboxImg) { // Jika yang diklik BUKAN fotonya
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// ==========================================
// FITUR DARK MODE (DENGAN LOCAL STORAGE)
// ==========================================
const themeToggleBtn = document.querySelector('.theme-toggle');
const bodyElement = document.body;

// 1. Cek apakah user sebelumnya sudah memilih mode gelap (tersimpan di memori browser)
if (localStorage.getItem('theme') === 'dark') {
    bodyElement.classList.add('dark-mode');
    themeToggleBtn.classList.replace('bx-moon', 'bx-sun'); // Ganti ikon bulan jadi matahari
}

// 2. Fungsi saat tombol ikon diklik
themeToggleBtn.addEventListener('click', () => {
    // Tombol ini akan menambah class 'dark-mode' jika belum ada, atau menghapusnya jika sudah ada
    bodyElement.classList.toggle('dark-mode');
    
    // Cek apakah sekarang sedang dalam mode gelap?
    if (bodyElement.classList.contains('dark-mode')) {
        // Jika YA: Ganti ikon ke matahari, dan simpan kata 'dark' ke memori
        themeToggleBtn.classList.replace('bx-moon', 'bx-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        // Jika TIDAK: Ganti ikon ke bulan, dan simpan kata 'light' ke memori
        themeToggleBtn.classList.replace('bx-sun', 'bx-moon');
        localStorage.setItem('theme', 'light');
    }
});

// ==========================================
// FITUR PENGIRIMAN PESAN KE FIREBASE
// ==========================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault(); // Mencegah browser melakukan reload halaman

        // 1. Ubah tampilan tombol saat proses pengiriman berlangsung
        const submitBtn = contactForm.querySelector('.btn-submit');
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = "<i class='bx bx-loader-alt bx-spin'></i> Mengirim...";
        submitBtn.disabled = true; // Kunci tombol sementara agar tidak diklik dua kali

        // 2. Ambil teks yang diketik dari kolom input
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        try {
            // 3. Kirim data ke koleksi "pesan_masuk" di dalam database Firestore Anda
            await addDoc(collection(db, "pesan_masuk"), {
                nama: name,
                email: email,
                pesan: message,
                tanggal: new Date() // Mencatat waktu pengiriman secara presisi
            });

            // 4. Jika pengiriman berhasil
            alert("Luar biasa! Pesan Anda telah berhasil terkirim.");
            contactForm.reset(); // Kosongkan form kembali
            
        } catch (error) {
            // 5. Jika terjadi kesalahan (misalnya koneksi putus)
            console.error("Terjadi kesalahan:", error);
            alert("Maaf, terjadi kesalahan saat mengirim pesan. Silakan coba lagi.");
        } finally {
            // 6. Kembalikan tombol seperti semula setelah proses selesai
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        }
    });
}

// ==========================================
// FITUR CUSTOM CURSOR (GAYA FIGMA PROTOTYPE)
// ==========================================
const cursor = document.getElementById('customCursor');

// Hanya aktifkan script jika perangkat menggunakan mouse
if (cursor && window.matchMedia("(pointer: fine)").matches) {
    
    // 1. Buat bulatan mengikuti pergerakan koordinat mouse
    document.addEventListener('mousemove', (e) => {
        cursor.style.display = 'block'; 
        // Menggunakan transform translate agar gerakan jauh lebih mulus tanpa delay
        cursor.style.transform = `translate(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%))`;
    });

    // 2. Sembunyikan bulatan jika mouse keluar dari jendela browser
    document.addEventListener('mouseleave', () => {
        cursor.style.display = 'none';
    });

    // 3. Tambahkan efek klik (mengecil)
    document.addEventListener('mousedown', () => cursor.classList.add('click'));
    document.addEventListener('mouseup', () => cursor.classList.remove('click'));

    // 4. Tambahkan efek hover (membesar) pada semua elemen interaktif
    const clickableElements = document.querySelectorAll(`
        a, button, .btn-primary, .btn-secondary, .btn-submit, .btn-outline, 
        .gallery-item img, .lang-switch, .theme-switch, .hamburger, .close-lightbox
    `);
    
    clickableElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
    
    // 5. Samarkan bulatan saat pengunjung mengisi form kontak
    const textElements = document.querySelectorAll('input, textarea');
    textElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.style.opacity = '0');
        el.addEventListener('mouseleave', () => cursor.style.opacity = '1');
    });
}