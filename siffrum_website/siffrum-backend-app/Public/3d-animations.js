// 3D Animation Effects
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize 3D effects
    init3DEffects();
    
    // Initialize counters
    initCounters();
    
    // Initialize parallax effect
    initParallax();
    
    // Initialize card hover effects
    initCardHoverEffects();
});

function init3DEffects() {
    // Add mousemove effect to 3D elements
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        
        // Move background elements
        const cubes = document.querySelectorAll('.floating-cube');
        const spheres = document.querySelectorAll('.floating-sphere');
        
        cubes.forEach((cube, index) => {
            const speed = 0.5 + (index * 0.2);
            cube.style.transform = `translateX(${x * speed}px) translateY(${y * speed}px) rotateX(60deg) rotateY(30deg)`;
        });
        
        spheres.forEach((sphere, index) => {
            const speed = 0.3 + (index * 0.1);
            sphere.style.transform = `translateX(${-x * speed}px) translateY(${-y * speed}px)`;
        });
        
        // Tilt cards on hover
        const cards = document.querySelectorAll('.card-3d');
        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const cardX = e.clientX - rect.left;
            const cardY = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateY = (cardX - centerX) / 25;
            const rotateX = (centerY - cardY) / 25;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
        });
    });
}

function initCounters() {
    // Animate number counters
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; // Lower = faster
    
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-count');
            const count = +counter.innerText;
            
            const inc = target / speed;
            
            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target;
            }
        };
        
        // Start counter when in viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCount();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}

function initParallax() {
    // Simple parallax effect for sections
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero, .services, .featured-projects');
        
        parallaxElements.forEach((element, index) => {
            const rate = scrolled * (0.3 + index * 0.1);
            element.style.transform = `translateY(${rate}px)`;
        });
    });
}

function initCardHoverEffects() {
    // Enhanced card hover effects
    const cards = document.querySelectorAll('.card-3d, .preview-3d');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            
            // Add glow effect
            const glow = document.createElement('div');
            glow.className = 'card-glow';
            glow.style.position = 'absolute';
            glow.style.top = '0';
            glow.style.left = '0';
            glow.style.width = '100%';
            glow.style.height = '100%';
            glow.style.borderRadius = 'inherit';
            glow.style.background = 'radial-gradient(circle at center, rgba(0,212,255,0.2), transparent 70%)';
            glow.style.zIndex = '-1';
            glow.style.opacity = '0';
            
            card.appendChild(glow);
            
            setTimeout(() => {
                glow.style.opacity = '1';
                glow.style.transition = 'opacity 0.3s ease';
            }, 10);
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            
            const glow = card.querySelector('.card-glow');
            if (glow) {
                glow.style.opacity = '0';
                setTimeout(() => {
                    if (glow.parentNode) {
                        glow.parentNode.removeChild(glow);
                    }
                }, 300);
            }
        });
    });
}
