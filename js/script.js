document.addEventListener('DOMContentLoaded', () => {

    /* --- Custom Cursor --- */
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Add a slight delay to the outline for physical feel
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Handle hover states on interactive elements
    const interactives = document.querySelectorAll('a, button, input, textarea, .project-card, .highlight-box');
    
    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.width = '60px';
            cursorOutline.style.height = '60px';
            cursorOutline.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.style.width = '40px';
            cursorOutline.style.height = '40px';
            cursorOutline.style.backgroundColor = 'transparent';
        });
    });

    /* --- Navbar Scroll Effect --- */
    const nav = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    /* --- Typing Animation --- */
    const textRoles = ["Multi-Agent AI Systems", "Speech & Audio Pipelines", "RAG & LLM Architectures", "Full-Stack AI Applications"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpan = document.getElementById('typing-text');
    const typeSpeed = 100;
    const deleteSpeed = 50;
    const holdTime = 2000;

    function type() {
        const currentRole = textRoles[roleIndex];
        
        if (isDeleting) {
            typingSpan.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingSpan.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? deleteSpeed : typeSpeed;

        if (!isDeleting && charIndex === currentRole.length) {
            speed = holdTime;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % textRoles.length;
            speed = 500;
        }

        setTimeout(type, speed);
    }
    
    // Start typing animation
    setTimeout(type, 1000);

    /* --- Scroll Reveal Animations --- */
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            entry.target.classList.add('active');
            
            // If it's a skill category, animate progress bars inside it
            if(entry.target.classList.contains('skill-category')) {
                const bars = entry.target.querySelectorAll('.skill-progress');
                bars.forEach(bar => {
                    bar.style.width = bar.getAttribute('data-width');
                });
            }
            
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => revealOnScroll.observe(el));

    /* --- Project Filtering --- */
    const filterBtns = document.querySelectorAll('.filter-btn');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');
            // Dynamically fetch all projects including GitHub injected ones
            const currentProjects = document.querySelectorAll('.project-card');

            currentProjects.forEach(project => {
                if (filterValue === 'all' || project.getAttribute('data-category').includes(filterValue)) {
                    project.style.display = 'flex';
                    // Trigger a small reflow to anim back in
                    setTimeout(() => {
                        project.style.opacity = '1';
                        project.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    project.style.opacity = '0';
                    project.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        project.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Dynamic GitHub fetch removed to ensure curated, capitalized, and clean project display.

    /* --- Background Canvas Animation (Abstract AI Particles) --- */
    const canvas = document.getElementById('canvas-bg');
    const ctx = canvas.getContext('2d');
    
    let w, h;
    const particles = [];
    
    function resizeCanvas() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    
    class Particle {
        constructor() {
            this.x = Math.random() * w;
            this.y = Math.random() * h;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 2 + 1;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            if (this.x < 0 || this.x > w) this.vx *= -1;
            if (this.y < 0 || this.y > h) this.vy *= -1;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(59, 130, 246, 0.2)';
            ctx.fill();
        }
    }
    
    for (let i = 0; i < 50; i++) {
        particles.push(new Particle());
    }
    
    function animateCanvas() {
        ctx.clearRect(0, 0, w, h);
        
        // Draw connections
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
            
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 150) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.lineWidth = 0.5;
                    ctx.strokeStyle = `rgba(139, 92, 246, ${1 - dist/150})`;
                    ctx.stroke();
                }
            }
        }
        
        requestAnimationFrame(animateCanvas);
    }
    
    animateCanvas();

    /* --- Contact Form Redirect --- */
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = contactForm.querySelector('input[type="text"]').value;
            const emailInput = contactForm.querySelector('input[type="email"]').value;
            const messageInput = contactForm.querySelector('textarea').value;
            
            const subject = encodeURIComponent(`Portfolio Contact from ${nameInput}`);
            const body = encodeURIComponent(`${messageInput}\n\n---\nSender Name: ${nameInput}\nSender Email: ${emailInput}`);
            
            let url = `mailto:afra16181falakh@gmail.com?subject=${subject}&body=${body}`;
            
            if (emailInput.toLowerCase().includes('@gmail.com')) {
                url = `https://mail.google.com/mail/?view=cm&fs=1&to=afra16181falakh@gmail.com&su=${subject}&body=${body}`;
                window.open(url, '_blank');
            } else {
                window.location.href = url;
            }
        });
    }

});
