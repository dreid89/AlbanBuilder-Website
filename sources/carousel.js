
document.addEventListener("DOMContentLoaded", () => {
        // Configure per-slideshow autoplay timing (milliseconds)
    const SLIDE_INTERVAL = 3000;
    
        // Find all slideshow containers
    const slideshows = document.querySelectorAll(".slideshow-container");
    
    slideshows.forEach((container, slideshowIndex) => {
        let slideIndex = 0;
        const slides = container.getElementsByClassName("mySlides");
        const dots = container.getElementsByClassName("dot");
        const prevBtn = container.querySelector(".prev");
        const nextBtn = container.querySelector(".next");
        
        function showSlide(n) {
            if (n >= slides.length) slideIndex = 0;
            if (n < 0) slideIndex = slides.length - 1;
            
                // Hide all slides and remove active dots
            for (let i = 0; i < slides.length; i++) slides[i].style.display = "none";
            for (let i = 0; i < dots.length; i++) dots[i].classList.remove("active");
            
                // Show current slide
            slides[slideIndex].style.display = "block";
            if (dots[slideIndex]) dots[slideIndex].classList.add("active");
        }
        
        function nextSlide() {
            slideIndex++;
            showSlide(slideIndex);
        }
        
        function prevSlide() {
            slideIndex--;
            showSlide(slideIndex);
        }
        
        function autoPlay() {
            nextSlide();
            setTimeout(autoPlay, SLIDE_INTERVAL);
        }
        
            // Attach button handlers (if present)
        if (nextBtn) nextBtn.addEventListener("click", nextSlide);
        if (prevBtn) prevBtn.addEventListener("click", prevSlide);
        
            // Attach dot handlers
        Array.from(dots).forEach((dot, i) => {
            dot.addEventListener("click", () => {
                slideIndex = i;
                showSlide(slideIndex);
            });
        });
        
            // Initialize and start autoplay
        showSlide(slideIndex);
        setTimeout(autoPlay, SLIDE_INTERVAL)
    });
});
