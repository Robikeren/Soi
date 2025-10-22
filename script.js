// script.js
document.addEventListener('DOMContentLoaded', function () {
    const tabButtons = document.querySelectorAll('.tab-button');
    const menuCategories = document.querySelectorAll('.menu-category');

    tabButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Hapus class 'active' dari semua tombol dan kategori
            tabButtons.forEach(btn => btn.classList.remove('active'));
            menuCategories.forEach(cat => cat.classList.remove('active'));

            // Tambahkan class 'active' ke tombol yang diklik
            this.classList.add('active');

            // Tampilkan kategori menu yang sesuai
            const targetTab = this.getAttribute('data-tab');
            const targetCategory = document.getElementById(targetTab);
            if (targetCategory) {
                targetCategory.classList.add('active');
            }
        });
    });

    // Pastikan default: Espresso aktif saat halaman dimuat
    const defaultTab = document.querySelector('.tab-button[data-tab="espresso"]');
    const defaultCategory = document.getElementById('espresso');
    if (defaultTab && defaultCategory) {
        defaultTab.classList.add('active');
        defaultCategory.classList.add('active');
    }
});
// script.js
document.addEventListener('DOMContentLoaded', () => {
    // ---- TAB MENU ----
    const tabs = document.querySelectorAll('.tab-button');
    const categories = document.querySelectorAll('.menu-category');

    tabs.forEach(btn => {
        btn.addEventListener('click', () => {
            tabs.forEach(b => b.classList.remove('active'));
            categories.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            const target = document.getElementById(btn.dataset.tab);
            if (target) target.classList.add('active');
        });
    });

    // ---- HAMBURGER MENU ----
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
});