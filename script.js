// JavaScript untuk Image Slider
document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.slider-dot');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    
    let currentSlide = 0;
    const slideCount = slides.length;
    let slideInterval;
    
    // Fungsi untuk menampilkan slide tertentu
    function showSlide(index) {
        // Sembunyikan semua slide
        slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Hapus status aktif dari semua dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Tampilkan slide yang dipilih
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        
        currentSlide = index;
    }
    
    // Fungsi untuk menampilkan slide berikutnya
    function nextSlide() {
        let nextIndex = (currentSlide + 1) % slideCount;
        showSlide(nextIndex);
    }
    
    // Fungsi untuk menampilkan slide sebelumnya
    function prevSlide() {
        let prevIndex = (currentSlide - 1 + slideCount) % slideCount;
        showSlide(prevIndex);
    }
    
    // Event listener untuk tombol next
    nextBtn.addEventListener('click', function() {
        nextSlide();
        resetInterval();
    });
    
    // Event listener untuk tombol previous
    prevBtn.addEventListener('click', function() {
        prevSlide();
        resetInterval();
    });
    
    // Event listener untuk dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            showSlide(index);
            resetInterval();
        });
    });
    
    // Fungsi untuk mereset interval
    function resetInterval() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 20000); // 20 detik
    }
    
    // Auto slide setiap 20 detik
    slideInterval = setInterval(nextSlide, 20000);
    
    // Tampilkan slide pertama saat halaman dimuat
    showSlide(0);
});