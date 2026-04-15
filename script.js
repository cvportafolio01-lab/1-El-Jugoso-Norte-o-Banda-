/* =====================================================
   EL JUGOSO - NORTEÑO BANDA
   JavaScript Effects & Interactions
   ===================================================== */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS (Animate on Scroll)
    AOS.init({
        duration: 800,
        easing: 'ease-out',
        once: true,
        offset: 100
    });

    // Initialize Lightbox
    if (typeof lightbox !== 'undefined') {
        lightbox.option({
            'resizeDuration': 200,
            'wrapAround': true,
            'albumLabel': 'Imagen %1 de %2'
        });
    }

    // =====================================================
    // NAVBAR SCROLL EFFECT
    // =====================================================
    const navbar = document.getElementById('mainNavbar');
    
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll(); // Check initial state

    // =====================================================
    // SMOOTH SCROLL FOR NAVIGATION LINKS
    // =====================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = target.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                    if (bsCollapse) bsCollapse.hide();
                }
            }
        });
    });

    // =====================================================
    // FIRE PARTICLES EFFECT
    // =====================================================
    const particlesContainer = document.getElementById('particles');
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random position at the bottom
        const xPos = Math.random() * 100;
        particle.style.left = xPos + '%';
        particle.style.bottom = '0';
        
        // Random size
        const size = Math.random() * 8 + 4;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Random animation duration
        const duration = Math.random() * 3 + 2;
        particle.style.animationDuration = duration + 's';
        
        // Random colors (fire palette)
        const colors = ['#ff4500', '#ff6b00', '#ff8c00', '#ffa500', '#ffd700'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.background = `radial-gradient(circle, ${randomColor}, transparent)`;
        
        particlesContainer.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => {
            particle.remove();
        }, duration * 1000);
    }

    // Create particles periodically
    setInterval(createParticle, 150);

    // =====================================================
    // ACTIVE NAV LINK ON SCROLL
    // =====================================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function highlightActiveNav() {
        const scrollPos = window.scrollY + navbar.offsetHeight + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightActiveNav);

    // =====================================================
    // CONTACT FORM HANDLING
    // =====================================================
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const nombre = document.getElementById('nombre').value;
            const telefono = document.getElementById('telefono').value;
            const email = document.getElementById('email').value;
            const fecha = document.getElementById('fecha').value;
            const tipoEvento = document.getElementById('tipoEvento').value;
            const mensaje = document.getElementById('mensaje').value;

            // Format date for display
            const fechaFormateada = new Date(fecha).toLocaleDateString('es-MX', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });

            // Create WhatsApp message
            let whatsappMessage = `🎵 *SOLICITUD DE COTIZACIÓN - EL JUGOSO*\n\n`;
            whatsappMessage += `👤 *Nombre:* ${nombre}\n`;
            whatsappMessage += `📱 *Teléfono:* ${telefono}\n`;
            if (email) whatsappMessage += `📧 *Email:* ${email}\n`;
            whatsappMessage += `📅 *Fecha del evento:* ${fechaFormateada}\n`;
            whatsappMessage += `🎉 *Tipo de evento:* ${tipoEvento}\n`;
            if (mensaje) whatsappMessage += `💬 *Mensaje:* ${mensaje}\n`;
            whatsappMessage += `\n¡Gracias por contactarnos! 🔥`;

            // Encode and open WhatsApp
            const encodedMessage = encodeURIComponent(whatsappMessage);
            const whatsappUrl = `https://wa.me/523313250787?text=${encodedMessage}`;
            
            // Show success animation
            showFormSuccess();
            
            // Open WhatsApp
            window.open(whatsappUrl, '_blank');
            
            // Reset form
            contactForm.reset();
        });
    }

    function showFormSuccess() {
        // Create success notification
        const notification = document.createElement('div');
        notification.className = 'form-notification';
        notification.innerHTML = `
            <i class="bi bi-check-circle-fill"></i>
            <span>¡Mensaje enviado! Abriendo WhatsApp...</span>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, #25D366, #128C7E);
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            display: flex;
            align-items: center;
            gap: 0.8rem;
            font-weight: 500;
            z-index: 9999;
            animation: slideIn 0.5s ease forwards;
            box-shadow: 0 10px 30px rgba(37, 211, 102, 0.3);
        `;
        
        document.body.appendChild(notification);
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.5s ease forwards';
            setTimeout(() => notification.remove(), 500);
        }, 3000);
    }

    // Add notification animations
    const notificationStyles = document.createElement('style');
    notificationStyles.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        .nav-link.active {
            color: #ff6b00 !important;
        }
        .nav-link.active::after {
            width: 80%;
        }
    `;
    document.head.appendChild(notificationStyles);

    // =====================================================
    // PDF DOWNLOAD BUTTON EFFECT
    // =====================================================
    const downloadBtn = document.getElementById('downloadPDF');
    
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function(e) {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // Show download notification
            const notification = document.createElement('div');
            notification.innerHTML = `
                <i class="bi bi-file-earmark-pdf" style="font-size: 1.5rem;"></i>
                <span>Descargando lista de canciones...</span>
            `;
            notification.style.cssText = `
                position: fixed;
                bottom: 100px;
                right: 30px;
                background: linear-gradient(135deg, #ff4500, #ff8c00);
                color: white;
                padding: 1rem 1.5rem;
                border-radius: 10px;
                display: flex;
                align-items: center;
                gap: 0.8rem;
                font-weight: 500;
                z-index: 9999;
                animation: slideIn 0.5s ease forwards;
                box-shadow: 0 10px 30px rgba(255, 107, 0, 0.3);
            `;
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.animation = 'slideOut 0.5s ease forwards';
                setTimeout(() => notification.remove(), 500);
            }, 2500);
        });
    }

    // =====================================================
    // PARALLAX EFFECT FOR HERO
    // =====================================================
    window.addEventListener('scroll', function() {
        const hero = document.querySelector('.hero-section');
        const scrolled = window.scrollY;
        
        if (hero && scrolled < window.innerHeight) {
            hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
        }
    });

    // =====================================================
    // TUBA ICON HOVER EFFECT
    // =====================================================
    const tubaHero = document.querySelector('.tuba-hero');
    
    if (tubaHero) {
        tubaHero.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(5deg)';
        });
        
        tubaHero.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
        
        tubaHero.style.transition = 'transform 0.3s ease';
    }

    // =====================================================
    // PACKAGE CARDS TILT EFFECT
    // =====================================================
    const packageCards = document.querySelectorAll('.package-card');
    
    packageCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // =====================================================
    // COUNTER ANIMATION FOR STATS
    // =====================================================
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        }
        
        updateCounter();
    }

    // =====================================================
    // LAZY LOADING FOR IMAGES
    // =====================================================
    const images = document.querySelectorAll('.gallery-item img');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.5s ease';
                
                setTimeout(() => {
                    img.style.opacity = '1';
                }, 100);
                
                observer.unobserve(img);
            }
        });
    }, { threshold: 0.1 });

    images.forEach(img => imageObserver.observe(img));

    // =====================================================
    // TYPING EFFECT FOR HERO SUBTITLE (Optional)
    // =====================================================
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }

    // =====================================================
    // SCROLL TO TOP FUNCTIONALITY
    // =====================================================
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '<i class="bi bi-arrow-up"></i>';
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #ff4500, #ff8c00);
        border: none;
        border-radius: 50%;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 5px 20px rgba(255, 107, 0, 0.3);
    `;
    
    document.body.appendChild(scrollTopBtn);
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            scrollTopBtn.style.opacity = '1';
            scrollTopBtn.style.visibility = 'visible';
        } else {
            scrollTopBtn.style.opacity = '0';
            scrollTopBtn.style.visibility = 'hidden';
        }
    });
    
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    scrollTopBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });
    
    scrollTopBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });

    // =====================================================
    // PRELOADER (Optional)
    // =====================================================
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });

    // =====================================================
    // DATE INPUT MIN DATE
    // =====================================================
    const fechaInput = document.getElementById('fecha');
    if (fechaInput) {
        const today = new Date().toISOString().split('T')[0];
        fechaInput.setAttribute('min', today);
    }

    console.log('🔥 El Jugoso Norteño Banda - Website Loaded Successfully!');
});
