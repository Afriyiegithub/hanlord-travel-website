// Hanlord Travel and Tours - Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Mobile navigation toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // Tour filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    const destinationCards = document.querySelectorAll('.destination-card[data-region]');
    
    if (filterBtns.length && destinationCards.length) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const region = this.getAttribute('data-region');
                
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                destinationCards.forEach(card => {
                    const cardRegion = card.getAttribute('data-region');
                    if (region === 'all' || cardRegion === region) {
                        card.style.display = '';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // Form submission handlers
    const bookingForm = document.querySelector('.booking-form');
    const visaForm = document.querySelector('.visa-form');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your booking request! We will contact you shortly at the email/phone provided.');
            this.reset();
        });
    }
    
    if (visaForm) {
        visaForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your visa consultation request! Our team will reach out to you soon.');
            this.reset();
        });
    }

    // Gallery video click-to-play
    document.querySelectorAll('.gallery-video video').forEach(video => {
        video.addEventListener('click', function() {
            this.paused ? this.play() : this.pause();
        });
    });

    // Attempt autoplay on accommodation video (some browsers require programmatic play)
    const accomVideo = document.querySelector('.accommodation-card video');
    if (accomVideo) {
        // try calling play(), ignore any promise rejection
        const playPromise = accomVideo.play();
        if (playPromise !== undefined) {
            playPromise.catch(() => {
                // Autoplay failed - could be due to browser policies
                // leave controls visible so user can start playback manually
            });
        }
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});
