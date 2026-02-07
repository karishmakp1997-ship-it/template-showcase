// Animated Typing Effect
const texts = ['React Developer', 'Crypto Enthusiast', 'Fullstack Dev'];
let textIndex = 0;
let charIndex = 0;
const typingElement = document.querySelector('.typing-text');

function typeWriter() {
    if (charIndex < texts[textIndex].length) {
        typingElement.textContent += texts[textIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 100);
    } else {
        setTimeout(erase, 2000);
    }
}
// Profile card animation trigger
function triggerAnimations() {
    const animatedElements = document.querySelectorAll('[data-animation]');
    animatedElements.forEach(el => {
        const animation = el.getAttribute('data-animation');
        const delay = el.getAttribute('data-delay') || 0;
        setTimeout(() => {
            el.classList.add('animate__animated', `animate__${animation}`);
        }, parseInt(delay));
    });
}

// Run on load
document.addEventListener('DOMContentLoaded', triggerAnimations);
window.addEventListener('load', triggerAnimations);


function erase() {
    if (charIndex > 0) {
        typingElement.textContent = texts[textIndex].slice(0, charIndex-1);
        charIndex--;
        setTimeout(erase, 50);
    } else {
        textIndex = (textIndex + 1) % texts.length;
        setTimeout(typeWriter, 500);
    }
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('navbar-scrolled');
    } else {
        navbar.classList.remove('navbar-scrolled');
    }
});

// Add your crypto dashboard as featured project!
document.getElementById('projects-grid').innerHTML += `
    <div class="col-lg-4 col-md-6 mb-5">
        <div class="project-card h-100">
            <div class="project-image">
                <img src="https://via.placeholder.com/400x250/1f2937/ffd700?text=Crypto+Dashboard" alt="Crypto Dashboard">
                <div class="project-overlay">
                    <div class="project-links">
                        <a href="your-crypto-dashboard.html" class="btn btn-warning">
                            <i class="fas fa-eye"></i>
                        </a>
                        <a href="https://github.com/yourusername/crypto-dashboard" class="btn btn-outline-light">
                            <i class="fab fa-github"></i>
                        </a>
                    </div>
                </div>
            </div>
            <div class="project-content p-4">
                <h4 class="fw-bold text-white mb-3">Live Crypto Dashboard</h4>
                <p class="text-white-50 mb-3">Production-ready crypto tracker built with vanilla JS, CoinGecko API & premium glassmorphism design.</p>
                <div class="tech-tags">
                    <span class="badge bg-dark me-2">Pure JavaScript</span>
                    <span class="badge bg-warning text-dark me-2">Chart.js</span>
                    <span class="badge bg-success me-2">CoinGecko API</span>
                    <span class="badge bg-dark">Responsive</span>
                </div>
            </div>
        </div>
    </div>
`;
