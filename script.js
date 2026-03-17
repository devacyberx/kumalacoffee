// script.js - Kumala · Petani Kopi Muda - Dengan EmailJS

(function() {
    'use strict';

    // ===== EMAILJS INITIALIZATION =====
    // Public Key dari akun EmailJS Anda
    emailjs.init('2OuyVXAg46z1afyyQ');

    // ===== HAMBURGER MENU WITH X ANIMATION =====
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const menuIcon = document.getElementById('menuIcon');
    
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            if (navLinks.classList.contains('active')) {
                menuIcon.classList.remove('fa-bars');
                menuIcon.classList.add('fa-times');
                document.body.style.overflow = 'hidden';
            } else {
                menuIcon.classList.remove('fa-times');
                menuIcon.classList.add('fa-bars');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                menuIcon.classList.remove('fa-times');
                menuIcon.classList.add('fa-bars');
                document.body.style.overflow = 'auto';
            }
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('active') && 
            !navLinks.contains(e.target) && 
            !navToggle.contains(e.target)) {
            navLinks.classList.remove('active');
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
            document.body.style.overflow = 'auto';
        }
    });

    // ===== FADE-UP ANIMATION =====
    const fadeElements = document.querySelectorAll('.fade-up');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    fadeElements.forEach(el => observer.observe(el));

    // ===== SMOOTH SCROLL =====
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ===== KONTAK FORM DENGAN EMAILJS =====
    const contactForm = document.getElementById('contactForm');
    const statusDiv = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Ambil data dari form
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            // Validasi form
            if (!name || !email || !subject || !message) {
                showStatus('❌ Semua field harus diisi!', '#b87c4b');
                return;
            }

            if (!isValidEmail(email)) {
                showStatus('❌ Email tidak valid!', '#b87c4b');
                return;
            }

            // Parameter untuk EmailJS - Sesuai dengan template
            const templateParams = {
                name: name,
                email: email,
                title: subject,
                message: message,
                to_email: 'darkdevsyntax@gmail.com'
            };

            // Service ID dan Template ID dari akun EmailJS
            const serviceID = 'service_h94skjn';
            const templateID = 'template_u0f5frp';

            // Simpan teks asli tombol
            const originalText = submitBtn.innerHTML;
            
            // Tampilkan loading
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
            submitBtn.disabled = true;
            statusDiv.innerHTML = '';

            // Kirim email via EmailJS
            emailjs.send(serviceID, templateID, templateParams)
                .then(function(response) {
                    console.log('Email berhasil dikirim!', response);
                    showStatus('✅ Pesan terkirim! Terima kasih telah menghubungi Kumala.', '#2c5530');
                    contactForm.reset();
                })
                .catch(function(error) {
                    console.error('EmailJS error:', error);
                    showStatus('❌ Gagal mengirim. Silakan coba lagi atau email langsung ke kumala@beanscript.coffee', '#b87c4b');
                })
                .finally(function() {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                });
        });
    }

    // Helper function untuk validasi email
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Helper function untuk menampilkan status
    function showStatus(message, color) {
        if (statusDiv) {
            statusDiv.innerHTML = message;
            statusDiv.style.color = color;
            
            // Auto hide after 5 seconds for success messages
            if (color === '#2c5530') {
                setTimeout(() => {
                    statusDiv.innerHTML = '';
                }, 5000);
            }
        }
    }

    // ===== RESIZE HANDLER =====
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navLinks.classList.remove('active');
            if (menuIcon) {
                menuIcon.classList.remove('fa-times');
                menuIcon.classList.add('fa-bars');
            }
            document.body.style.overflow = 'auto';
            
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'row';
            navLinks.style.position = 'static';
            navLinks.style.width = 'auto';
            navLinks.style.background = 'none';
            navLinks.style.padding = '0';
            navLinks.style.borderBottom = 'none';
            navLinks.style.boxShadow = 'none';
        } else {
            if (!navLinks.classList.contains('active')) {
                navLinks.style.display = 'none';
            }
        }
    });

    // ===== LOAD =====
    window.addEventListener('load', () => {
        console.log('✅ Website Kumala siap dengan EmailJS!');
        console.log('📧 Service ID: service_h94skjn');
        console.log('📧 Template ID: template_u0f5frp');
        
        if (window.innerWidth <= 768) {
            navLinks.style.display = 'none';
        }
    });

})();