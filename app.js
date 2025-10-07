class Presentation {
    constructor() {
        this.currentSlide = 0;
        this.totalSlides = document.querySelectorAll('.slide').length;
        this.slides = document.querySelectorAll('.slide');
        this.indicators = document.querySelectorAll('.indicator');
        
        this.initializeElements();
        this.bindEvents();
        this.updateNavigation();
    }

    initializeElements() {
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.currentSlideElement = document.getElementById('currentSlide');
        this.totalSlidesElement = document.getElementById('totalSlides');
        
        // Set total slides counter
        this.totalSlidesElement.textContent = this.totalSlides;
    }

    bindEvents() {
        // Navigation buttons
        this.prevBtn.addEventListener('click', () => this.previousSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeydown(e));
        
        // Slide indicators
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goToSlide(index));
        });
    }

    handleKeydown(e) {
        switch(e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                this.previousSlide();
                break;
            case 'ArrowRight':
                e.preventDefault();
                this.nextSlide();
                break;
            case 'Home':
                e.preventDefault();
                this.goToSlide(0);
                break;
            case 'End':
                e.preventDefault();
                this.goToSlide(this.totalSlides - 1);
                break;
        }
    }

    nextSlide() {
        if (this.currentSlide < this.totalSlides - 1) {
            this.goToSlide(this.currentSlide + 1);
        }
    }

    previousSlide() {
        if (this.currentSlide > 0) {
            this.goToSlide(this.currentSlide - 1);
        }
    }

    goToSlide(slideIndex) {
        if (slideIndex < 0 || slideIndex >= this.totalSlides) {
            return;
        }

        // Remove active class from current slide and indicator
        this.slides[this.currentSlide].classList.remove('active');
        this.indicators[this.currentSlide].classList.remove('active');

        // Update current slide index
        this.currentSlide = slideIndex;

        // Add active class to new slide and indicator
        this.slides[this.currentSlide].classList.add('active');
        this.indicators[this.currentSlide].classList.add('active');

        // Update navigation
        this.updateNavigation();
        
        // Add a subtle animation effect
        this.animateSlideTransition();
    }

    updateNavigation() {
        // Update slide counter
        this.currentSlideElement.textContent = this.currentSlide + 1;

        // Enable/disable navigation buttons
        this.prevBtn.disabled = this.currentSlide === 0;
        this.nextBtn.disabled = this.currentSlide === this.totalSlides - 1;

        // Update button text for better UX
        if (this.currentSlide === 0) {
            this.prevBtn.textContent = '← Poprzedni';
        } else {
            this.prevBtn.textContent = '← Poprzedni';
        }

        if (this.currentSlide === this.totalSlides - 1) {
            this.nextBtn.textContent = 'Koniec';
        } else {
            this.nextBtn.textContent = 'Następny →';
        }
    }

    animateSlideTransition() {
        // Add a pulse effect to the current slide indicator
        const currentIndicator = this.indicators[this.currentSlide];
        currentIndicator.style.transform = 'scale(1.4)';
        
        setTimeout(() => {
            currentIndicator.style.transform = 'scale(1.2)';
        }, 200);

        // Trigger any slide-specific animations
        this.triggerSlideAnimations();
    }

    triggerSlideAnimations() {
        const currentSlideElement = this.slides[this.currentSlide];
        const slideNumber = this.currentSlide;

        // Special animations for specific slides
        switch(slideNumber) {
            case 0: // Title slide
                this.animateTitleSlide(currentSlideElement);
                break;
            case 4: // Example slide
                this.animateExampleSlide(currentSlideElement);
                break;
            case 6: // Applications slide
                this.animateApplicationsSlide(currentSlideElement);
                break;
        }
    }

    animateTitleSlide(slide) {
        const coins = slide.querySelectorAll('.coin-display');
        coins.forEach((coin, index) => {
            coin.style.transform = 'scale(0.8) rotateY(0deg)';
            setTimeout(() => {
                coin.style.transform = 'scale(1) rotateY(180deg)';
            }, index * 200);
        });
    }

    animateExampleSlide(slide) {
        const tableRows = slide.querySelectorAll('.table-row:not(.header)');
        tableRows.forEach((row, index) => {
            row.style.opacity = '0';
            row.style.transform = 'translateX(-20px)';
            setTimeout(() => {
                row.style.opacity = '1';
                row.style.transform = 'translateX(0)';
                row.style.transition = 'all 0.5s ease';
            }, index * 300);
        });
    }

    animateApplicationsSlide(slide) {
        const appItems = slide.querySelectorAll('.application-item');
        appItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
                item.style.transition = 'all 0.6s ease';
            }, index * 200);
        });
    }

    // Method to start auto-play presentation (optional feature)
    startAutoPlay(interval = 8000) {
        this.autoPlayInterval = setInterval(() => {
            if (this.currentSlide < this.totalSlides - 1) {
                this.nextSlide();
            } else {
                this.stopAutoPlay();
            }
        }, interval);
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }

    // Method to reset presentation to beginning
    reset() {
        this.stopAutoPlay();
        this.goToSlide(0);
    }
}

// Enhanced keyboard shortcuts and accessibility
class PresentationAccessibility {
    constructor(presentation) {
        this.presentation = presentation;
        this.bindAccessibilityEvents();
        this.setupAriaLabels();
    }

    bindAccessibilityEvents() {
        // Space bar for next slide
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                this.presentation.nextSlide();
            }
        });

        // Escape to reset
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                this.presentation.reset();
            }
        });

        // Number keys to jump to slides
        document.addEventListener('keydown', (e) => {
            const num = parseInt(e.key);
            if (num >= 1 && num <= this.presentation.totalSlides) {
                e.preventDefault();
                this.presentation.goToSlide(num - 1);
            }
        });
    }

    setupAriaLabels() {
        // Add ARIA labels to navigation buttons
        this.presentation.prevBtn.setAttribute('aria-label', 'Przejdź do poprzedniego slajdu');
        this.presentation.nextBtn.setAttribute('aria-label', 'Przejdź do następnego slajdu');

        // Add ARIA labels to indicators
        this.presentation.indicators.forEach((indicator, index) => {
            indicator.setAttribute('aria-label', `Przejdź do slajdu ${index + 1}`);
            indicator.setAttribute('role', 'button');
            indicator.setAttribute('tabindex', '0');
        });

        // Add ARIA live region for slide changes
        const liveRegion = document.createElement('div');
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.setAttribute('aria-atomic', 'true');
        liveRegion.className = 'sr-only';
        liveRegion.id = 'slide-announcement';
        document.body.appendChild(liveRegion);
    }

    announceSlideChange(slideNumber, slideTitle) {
        const liveRegion = document.getElementById('slide-announcement');
        if (liveRegion) {
            liveRegion.textContent = `Slajd ${slideNumber} z ${this.presentation.totalSlides}: ${slideTitle}`;
        }
    }
}

// Touch/swipe support for mobile devices
class TouchSupport {
    constructor(presentation) {
        this.presentation = presentation;
        this.touchStartX = 0;
        this.touchEndX = 0;
        this.minSwipeDistance = 50;
        
        this.bindTouchEvents();
    }

    bindTouchEvents() {
        const container = document.querySelector('.presentation-container');
        
        container.addEventListener('touchstart', (e) => {
            this.touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        container.addEventListener('touchend', (e) => {
            this.touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe();
        }, { passive: true });
    }

    handleSwipe() {
        const swipeDistance = this.touchEndX - this.touchStartX;
        
        if (Math.abs(swipeDistance) > this.minSwipeDistance) {
            if (swipeDistance > 0) {
                // Swipe right - go to previous slide
                this.presentation.previousSlide();
            } else {
                // Swipe left - go to next slide
                this.presentation.nextSlide();
            }
        }
    }
}

// Initialize the presentation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Create main presentation instance
    const presentation = new Presentation();
    
    // Add accessibility features
    const accessibility = new PresentationAccessibility(presentation);
    
    // Add touch support
    const touchSupport = new TouchSupport(presentation);
    
    // Update accessibility announcements when slide changes
    const originalGoToSlide = presentation.goToSlide.bind(presentation);
    presentation.goToSlide = function(slideIndex) {
        originalGoToSlide(slideIndex);
        const slideTitle = this.slides[slideIndex].querySelector('.slide-title').textContent;
        accessibility.announceSlideChange(slideIndex + 1, slideTitle);
    };

    // Add helpful keyboard shortcut information
    console.log('🎯 Prezentacja załadowana!');
    console.log('⌨️  Skróty klawiszowe:');
    console.log('   → / Spacja: Następny slajd');
    console.log('   ←: Poprzedni slajd');
    console.log('   1-7: Przejdź do konkretnego slajdu');
    console.log('   Home: Pierwszy slajd');
    console.log('   End: Ostatni slajd');
    console.log('   Esc: Reset do początku');
    console.log('📱 Na urządzeniach dotykowych: przeciągnij w lewo/prawo');

    // Optional: Auto-start presentation after a delay (uncomment if desired)
    // setTimeout(() => {
    //     if (confirm('Czy chcesz uruchomić automatyczne odtwarzanie prezentacji?')) {
    //         presentation.startAutoPlay(10000); // 10 seconds per slide
    //     }
    // }, 2000);
});