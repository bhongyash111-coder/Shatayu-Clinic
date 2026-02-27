document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if(menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuBtn.querySelector('i');
            if(navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when clicking a link
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if(navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = menuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // Sticky header and active link switching
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Active link switching
        const sections = document.querySelectorAll('section');
        const scrollPos = window.scrollY + 200; // offset

        sections.forEach(section => {
            if (scrollPos > section.offsetTop && scrollPos < (section.offsetTop + section.offsetHeight)) {
                const navLinksArr = document.querySelectorAll('.nav-links a');
                navLinksArr.forEach(link => {
                    link.classList.remove('active');
                    if (section.getAttribute('id') === link.getAttribute('href').substring(1)) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // Appointment Form Submission
    const form = document.getElementById('appointmentForm');
    const formMessage = document.getElementById('formMessage');

    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simple validation feedback
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            
            btn.innerText = 'Booking...';
            btn.disabled = true;

            // Simulate form submission
            setTimeout(() => {
                formMessage.innerHTML = '<span class="success-message"><i class="fas fa-check-circle"></i> Appointment request sent successfully! We will contact you shortly.</span>';
                form.reset();
                btn.innerText = originalText;
                btn.disabled = false;
                
                setTimeout(() => {
                    formMessage.innerHTML = '';
                }, 5000);
            }, 1500);
        });
    }
});
