/**
 * One-Page Navigation Handler
 * Manages smooth scrolling and active link highlighting
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    const sections = document.querySelectorAll('section[id]');
    
    // Smooth scroll to section when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navHeight = document.querySelector('.nav').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update active state
                updateActiveLink(targetId);
            }
        });
    });
    
    // Update active link on scroll
    let ticking = false;
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                updateActiveLinkOnScroll();
                ticking = false;
            });
            ticking = true;
        }
    });
    
    function updateActiveLinkOnScroll() {
        const navHeight = document.querySelector('.nav').offsetHeight;
        const scrollPosition = window.scrollY + navHeight + 100; // Offset for better detection
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = '#' + section.getAttribute('id');
            }
        });
        
        if (currentSection) {
            updateActiveLink(currentSection);
        }
    }
    
    function updateActiveLink(targetId) {
        navLinks.forEach(link => {
            link.classList.remove('active-anchor');
            if (link.getAttribute('href') === targetId) {
                link.classList.add('active-anchor');
            }
        });
    }
    
    // Initialize with home section active
    updateActiveLink('#home');
    
    // FAQ Accordion functionality
    const faqCards = document.querySelectorAll('.faq-card');
    
    faqCards.forEach(card => {
        const header = card.querySelector('.faq-header');
        
        header.addEventListener('click', function() {
            const isOpen = card.classList.contains('open');
            
            // Close all FAQ cards
            faqCards.forEach(c => c.classList.remove('open'));
            
            // Toggle current card
            if (!isOpen) {
                card.classList.add('open');
            }
        });
    });
    
    console.log('One-page navigation initialized');
});
