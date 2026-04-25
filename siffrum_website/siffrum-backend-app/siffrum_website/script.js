document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initHero();
    initCalculator();
    initServices();
    initCaseStudy();
    initMatrix();
    initEvents();
    initScroll();
});

function initNavbar() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navCta = document.getElementById('nav-cta');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            const section = document.querySelector(`.${sectionId}-section`);
            
            if (section) {
                window.scrollTo({
                    top: section.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
            
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    });
    
    if (navCta) {
        navCta.addEventListener('click', () => {
            alert('🚀 Free Technology Audit Requested!');
        });
    }
}

function initHero() {
    const changingText = document.getElementById('changing-text');
    const statNumbers = document.querySelectorAll('.stat-number');
    const hologram = document.getElementById('hologram');
    const ctaContainer = document.querySelector('.cta-container');
    
    const texts = [
        "AI-driven solutions",
        "secure systems",
        "cloud infrastructure",
        "process automation",
        "real-time analytics"
    ];
    let currentIndex = 0;
    
    setInterval(() => {
        changingText.style.opacity = '0';
        setTimeout(() => {
            currentIndex = (currentIndex + 1) % texts.length;
            changingText.textContent = texts[currentIndex];
            changingText.style.opacity = '1';
        }, 500);
    }, 3000);
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target + (stat.getAttribute('data-target') === '98' ? '%' : '');
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current) + (stat.getAttribute('data-target') === '98' ? '%' : '');
            }
        }, 16);
    });
    
    setInterval(() => {
        const x = Math.random() * 20 - 10;
        const y = Math.random() * 20 - 10;
        if (hologram) {
            hologram.style.transform = `rotate(${x}deg) translate(${y}px, ${x}px)`;
        }
    }, 3000);
    
    if (ctaContainer) {
        ctaContainer.addEventListener('mouseenter', () => {
            const scanLine = document.querySelector('.scan-line');
            if (scanLine) {
                scanLine.style.animation = 'scan 1.5s linear infinite';
                scanLine.style.opacity = '1';
            }
        });
        
        ctaContainer.addEventListener('mouseleave', () => {
            const scanLine = document.querySelector('.scan-line');
            if (scanLine) {
                scanLine.style.opacity = '0';
            }
        });
    }
}

function initCalculator() {
    const sliders = document.querySelectorAll('.control-slider');
    const valueDisplays = document.querySelectorAll('.control-value');
    const resultValues = [
        document.getElementById('annual-loss'),
        document.getElementById('error-cost'),
        document.getElementById('total-roi')
    ];
    const roiBar = document.getElementById('roi-bar');
    const resetBtn = document.getElementById('calculator-reset');
    
    function updateDisplay(slider, display) {
        const value = parseInt(slider.value);
        if (slider.id === 'employees') {
            display.textContent = value;
        } else if (slider.id === 'monthly-loss') {
            display.textContent = formatCurrency(value);
        } else {
            display.textContent = value + '%';
        }
    }
    
    function calculateROI() {
        const employeeCount = parseInt(document.getElementById('employees').value);
        const monthlyLoss = parseInt(document.getElementById('monthly-loss').value);
        const errorRate = parseInt(document.getElementById('error-rate').value) / 100;
        
        const annualLoss = monthlyLoss * 12;
        const errorCost = annualLoss * errorRate;
        const automationSavings = errorCost * 0.75;
        const efficiencyGains = (employeeCount * 65000) * 0.25;
        const totalROI = automationSavings + efficiencyGains;
        
        if (resultValues[0]) resultValues[0].textContent = formatCurrency(Math.round(annualLoss));
        if (resultValues[1]) resultValues[1].textContent = formatCurrency(Math.round(errorCost));
        if (resultValues[2]) resultValues[2].textContent = formatCurrency(Math.round(totalROI));
        
        if (roiBar) {
            const roiPercentage = Math.min((totalROI / annualLoss) * 100, 150);
            roiBar.style.width = Math.min(roiPercentage, 100) + '%';
        }
    }
    
    function formatCurrency(value) {
        if (value >= 1000000) return '$' + (value / 1000000).toFixed(1) + 'M';
        if (value >= 1000) return '$' + (value / 1000).toFixed(0) + 'K';
        return '$' + value;
    }
    
    sliders.forEach((slider, index) => {
        const display = valueDisplays[index];
        updateDisplay(slider, display);
        
        slider.addEventListener('input', function() {
            updateDisplay(this, display);
            calculateROI();
        });
    });
    
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            document.getElementById('employees').value = 50;
            document.getElementById('monthly-loss').value = 15000;
            document.getElementById('error-rate').value = 8.3;
            
            sliders.forEach((slider, index) => {
                updateDisplay(slider, valueDisplays[index]);
            });
            
            calculateROI();
        });
    }
    
    calculateROI();
}

function initServices() {
    const servicesContainer = document.getElementById('services-container');
    
    const services = [
        {
            icon: 'fas fa-code',
            title: 'Custom Software Development',
            description: 'Built for your exact workflow, not forced into generic templates. We create software that adapts to your business.',
            stat1: '6w',
            stat2: '99%'
        },
        {
            icon: 'fas fa-sync-alt',
            title: 'Legacy System Modernization',
            description: 'Move from outdated systems to modern platforms without business disruption. Zero downtime guaranteed.',
            stat1: '100%',
            stat2: '4w'
        },
        {
            icon: 'fas fa-robot',
            title: 'Process Automation',
            description: 'Eliminate repetitive tasks and reduce errors by 80%+. From data entry to customer communications.',
            stat1: '80%',
            stat2: '10x'
        },
        {
            icon: 'fas fa-cloud',
            title: 'Cloud Migration & Optimization',
            description: 'Lower infrastructure costs by up to 60% while improving reliability and scalability.',
            stat1: '60%',
            stat2: '99.9%'
        }
    ];
    
    if (servicesContainer) {
        servicesContainer.innerHTML = services.map(service => `
            <div class="service-card fade-in">
                <div class="service-icon"><i class="${service.icon}"></i></div>
                <h3 class="service-title">${service.title}</h3>
                <p class="service-description">${service.description}</p>
                <div class="service-stats">
                    <div class="stat-small">
                        <div class="stat-small-value">${service.stat1}</div>
                        <div class="stat-small-label">${service.stat1.includes('%') ? 'Success Rate' : 'Avg. Delivery'}</div>
                    </div>
                    <div class="stat-small">
                        <div class="stat-small-value">${service.stat2}</div>
                        <div class="stat-small-label">${service.stat2.includes('%') ? 'Uptime' : 'Efficiency Gain'}</div>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

function initCaseStudy() {
    const progressBar = document.getElementById('progress-bar');
    if (progressBar) {
        setTimeout(() => {
            progressBar.style.width = '92%';
        }, 1000);
    }
}

function initMatrix() {
    const canvas = document.getElementById('matrix-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
    
    const letters = '01';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = [];
    
    for (let i = 0; i < columns; i++) {
        drops[i] = Math.floor(Math.random() * canvas.height / fontSize);
    }
    
    function draw() {
        ctx.fillStyle = 'rgba(5, 5, 16, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#0F0';
        ctx.font = `${fontSize}px monospace`;
        
        for (let i = 0; i < drops.length; i++) {
            const text = letters[Math.floor(Math.random() * letters.length)];
            const x = i * fontSize;
            const y = drops[i] * fontSize;
            
            ctx.fillText(text, x, y);
            
            if (y > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    
    window.addEventListener('resize', () => {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
    });
    
    setInterval(draw, 50);
}

function initEvents() {
    const auditCta = document.getElementById('audit-cta');
    const contactCta = document.getElementById('contact-cta');
    const downloadBtn = document.getElementById('download-report');
    const scheduleBtn = document.getElementById('schedule-consultation');
    
    if (auditCta) auditCta.addEventListener('click', () => alert('🚀 Free Technology Audit Requested!'));
    if (contactCta) contactCta.addEventListener('click', () => alert('📞 Contacting Siffrum Team...'));
    if (downloadBtn) downloadBtn.addEventListener('click', () => alert('📊 Report download started'));
    if (scheduleBtn) scheduleBtn.addEventListener('click', () => alert('📅 Redirecting to scheduling...'));
}

function initScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.service-card, .case-study-card, .calculator').forEach(el => {
        observer.observe(el);
    });
}