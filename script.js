document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    const closeBtn = document.querySelector('.close-btn');
    const sidebarLinks = document.querySelectorAll('.sidebar a');
    
    // --- Logika Sidebar Menu (Mobile) ---
    
    // Buka Sidebar saat tombol menu diklik
    menuToggle.addEventListener('click', () => {
        sidebar.classList.add('open');
    });

    // Tutup Sidebar saat tombol close diklik
    closeBtn.addEventListener('click', () => {
        sidebar.classList.remove('open');
    });
    
    // Tutup Sidebar saat tautan navigasi diklik
    sidebarLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Beri sedikit jeda agar transisi terlihat
            setTimeout(() => {
                sidebar.classList.remove('open');
            }, 100); 
        });
    });
    
    // --- Logika Animasi Scroll Reveal (Produk) ---
    
    const fadeInElements = document.querySelectorAll('.fade-in');
    
    // Opsi untuk Intersection Observer
    const observerOptions = {
        root: null, // Menggunakan viewport
        rootMargin: '0px',
        threshold: 0.3 // Trigger saat 30% elemen terlihat
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Tambahkan kelas 'visible' untuk menjalankan animasi CSS (opacity & translateY)
                entry.target.classList.add('visible');
                // Berhentikan observasi setelah animasi berjalan
                observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Amati semua elemen dengan class .fade-in
    fadeInElements.forEach(el => {
        observer.observe(el);
    });
    
    // Menambahkan style untuk class .visible yang digunakan oleh JS
    const styleSheet = document.createElement('style');
    styleSheet.type = 'text/css';
    styleSheet.innerText = `
        .fade-in.visible {
            opacity: 1;
            transform: translateY(0);
            transition: opacity 1s ease-out, transform 1s ease-out;
        }
    `;
    document.head.appendChild(styleSheet);
});