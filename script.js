// Script para Impulso Local (Agencia Web)

document.addEventListener('DOMContentLoaded', () => {

    // 1. Sticky Navbar y Cambio de Logo
    const navbar = document.getElementById('navbar');
    const brandLogo = document.querySelector('.brand-logo');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.boxShadow = '0 4px 20px rgba(15, 23, 42, 0.08)';
            if (brandLogo) brandLogo.style.height = '35px';
        } else {
            navbar.style.padding = '15px 0';
            navbar.style.boxShadow = 'none';
            navbar.style.borderBottom = '1px solid var(--brand-gray)';
            if (brandLogo) brandLogo.style.height = '45px';
        }
    });

    // 2. Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navCta = document.querySelector('.nav-cta');

    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
                if (navCta) navCta.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
                navLinks.style.padding = '20px';
                navLinks.style.boxShadow = '0 10px 20px rgba(15, 23, 42, 0.1)';
                navLinks.style.textAlign = 'center';

                if (navCta) {
                    navCta.style.display = 'inline-block';
                    navCta.style.marginTop = '20px';
                }
            }
        });

        // Cerrar menú al hacer clic en un enlace (móvil)
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    navLinks.style.display = 'none';
                    if (navCta) navCta.style.display = 'none';
                }
            });
        });
    }

    // 3. Smooth Scrolling para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navHeight = navbar.offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

});
