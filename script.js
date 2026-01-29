// Sayfa yüklendiğinde çalışacak fonksiyonlar
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Otomatik Yıl Güncelleme
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Navbar Kaydırma Efekti (Opsiyonel)
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 50) {
            nav.style.background = '#000';
            nav.style.padding = '10px 5%';
        } else {
            nav.style.background = '#1a1a1a';
            nav.style.padding = '15px 5%';
        }
    });

    // 3. Menü Linklerine Tıklandığında Yumuşak Geçiş (Smooth Scroll ayarı zaten CSS'de var ama JS ile desteklenebilir)
});