// Navigation Scroll Effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formMessage = document.getElementById('formMessage');
        const formData = new FormData(this);
        
        // Simulate form submission (replace with actual form handling)
        formMessage.className = 'form-message success';
        formMessage.textContent = 'Merci ! Votre message a été envoyé avec succès. Je vous répondrai dès que possible.';
        
        // Reset form
        this.reset();
        
        // Hide message after 5 seconds
        setTimeout(function() {
            formMessage.className = 'form-message';
            formMessage.textContent = '';
        }, 5000);
    });
}

// Gallery Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item-full');

filterButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        this.classList.add('active');
        
        const filterValue = this.getAttribute('data-filter');
        
        galleryItems.forEach(item => {
            if (filterValue === 'all') {
                item.classList.remove('hidden');
            } else {
                if (item.getAttribute('data-category') === filterValue) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            }
        });
    });
});

// Music Player (if audio elements are present)
const trackItems = document.querySelectorAll('.track-item');
const audioPlayer = document.getElementById('audioPlayer');
const currentTrackTitle = document.getElementById('currentTrack');

trackItems.forEach(item => {
    const playButton = item.querySelector('.track-play');
    if (playButton) {
        playButton.addEventListener('click', function(e) {
            e.stopPropagation();
            const trackName = item.getAttribute('data-track');
            
            // Update current track title
            if (currentTrackTitle) {
                currentTrackTitle.textContent = trackName || 'Titre sélectionné';
            }
            
            // Note: In a real implementation, you would set the audio source here
            // audioPlayer.src = 'path/to/audio/' + trackName + '.mp3';
            // audioPlayer.play();
            
            // For demo purposes, just show an alert
            if (!audioPlayer || !audioPlayer.src || audioPlayer.src === window.location.href) {
                console.log('Pour activer la lecture audio, ajoutez vos fichiers audio et configurez les sources dans le code JavaScript.');
            }
        });
    }
});

// Album Play Buttons
const albumPlayButtons = document.querySelectorAll('.album-card .play-btn');
albumPlayButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.stopPropagation();
        const albumCard = this.closest('.album-card');
        const albumTitle = albumCard.querySelector('h3').textContent;
        
        // Update current track title
        if (currentTrackTitle) {
            currentTrackTitle.textContent = albumTitle;
        }
        
        // Note: In a real implementation, you would set the audio source here
        console.log('Lecture de l\'album:', albumTitle);
    });
});

// Music Card Click
const musicCards = document.querySelectorAll('.music-card');
musicCards.forEach(card => {
    card.addEventListener('click', function() {
        const title = this.querySelector('h3').textContent;
        // Redirect to music page or play track
        window.location.href = 'music.html';
    });
});

// Scroll Animation (Intersection Observer) - Enhanced
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0) scale(1)';
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Observe elements for scroll animation
document.addEventListener('DOMContentLoaded', function() {
    const animateElements = document.querySelectorAll('.music-card, .gallery-item, .skill-card, .album-card, .timeline-item, .about-content, .contact-wrapper');
    
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px) scale(0.95)';
        el.style.transition = `opacity 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${index * 0.1}s, transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${index * 0.1}s`;
        observer.observe(el);
    });

    // Add parallax effect to hero
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const heroContent = hero.querySelector('.hero-content');
            if (heroContent && scrolled < window.innerHeight) {
                heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
                heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
            }
        });
    }

    // Add floating particles effect
    createFloatingParticles();
});

// Create floating particles
function createFloatingParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    particlesContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        z-index: 0;
        pointer-events: none;
    `;
    hero.appendChild(particlesContainer);

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        const size = Math.random() * 4 + 2;
        const startX = Math.random() * 100;
        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 5;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(99, 102, 241, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            left: ${startX}%;
            bottom: -10px;
            animation: floatParticle ${duration}s linear ${delay}s infinite;
            box-shadow: 0 0 ${size * 2}px rgba(99, 102, 241, 0.5);
        `;
        particlesContainer.appendChild(particle);
    }

    // Add CSS for particle animation
    if (!document.querySelector('#particle-styles')) {
        const style = document.createElement('style');
        style.id = 'particle-styles';
        style.textContent = `
            @keyframes floatParticle {
                0% {
                    transform: translateY(0) translateX(0) scale(0);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px) scale(1);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Scroll to top functionality
let scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.2rem;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 999;
    box-shadow: 0 5px 15px rgba(99, 102, 241, 0.4);
`;

document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        scrollToTopBtn.style.opacity = '1';
        scrollToTopBtn.style.visibility = 'visible';
    } else {
        scrollToTopBtn.style.opacity = '0';
        scrollToTopBtn.style.visibility = 'hidden';
    }
});

scrollToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Gallery Item Click (for lightbox - can be enhanced)
const galleryItemsClick = document.querySelectorAll('.gallery-item, .gallery-item-full');
galleryItemsClick.forEach(item => {
    item.addEventListener('click', function() {
        // In a real implementation, you would open a lightbox here
        console.log('Image cliquée - Ouvrir lightbox');
    });
});

// Prevent form default behavior on all forms
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', function(e) {
        if (!this.getAttribute('data-no-prevent')) {
            // Only prevent if it's not already handled
            const handler = this.onSubmit;
            if (!handler) {
                e.preventDefault();
            }
        }
    });
});

console.log('Portfolio musical chargé avec succès !');

