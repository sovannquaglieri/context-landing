/* ========================================
   FAQ Page - Interactive Features
   Context.ai
   ======================================== */

(function() {
    'use strict';

    // Wait for DOM to be fully loaded
    document.addEventListener('DOMContentLoaded', function() {
        initFAQAccordion();
        initScrollAnimations();
        initKeyboardNavigation();
        initPageLoadAnimation();
    });

    /* ========================================
       FAQ Accordion Functionality
       ======================================== */
    function initFAQAccordion() {
        const faqCards = document.querySelectorAll('.faq-card');

        faqCards.forEach(function(card) {
            const header = card.querySelector('.faq-header');
            const toggle = card.querySelector('.faq-toggle');

            // Click handler for header
            if (header) {
                header.addEventListener('click', function() {
                    toggleFAQ(card);
                });
            }

            // Prevent double-toggle when clicking the button
            if (toggle) {
                toggle.addEventListener('click', function(e) {
                    e.stopPropagation();
                    toggleFAQ(card);
                });
            }
        });

        // Open first FAQ by default
        if (faqCards.length > 0) {
            setTimeout(function() {
                toggleFAQ(faqCards[0]);
            }, 800);
        }
    }

    /* ========================================
       Toggle FAQ Card
       ======================================== */
    function toggleFAQ(card) {
        const isActive = card.classList.contains('active');
        
        // Close all other FAQ cards
        const allCards = document.querySelectorAll('.faq-card');
        allCards.forEach(function(otherCard) {
            if (otherCard !== card) {
                otherCard.classList.remove('active');
                const answer = otherCard.querySelector('.faq-answer');
                if (answer) {
                    answer.style.maxHeight = '0';
                }
            }
        });

        // Toggle current card
        if (isActive) {
            card.classList.remove('active');
            const answer = card.querySelector('.faq-answer');
            if (answer) {
                answer.style.maxHeight = '0';
            }
        } else {
            card.classList.add('active');
            const answer = card.querySelector('.faq-answer');
            if (answer) {
                // First set maxHeight to a very large value to get accurate scrollHeight
                answer.style.maxHeight = 'none';
                // Force reflow to get accurate height
                const height = answer.scrollHeight;
                // Reset to 0 for animation
                answer.style.maxHeight = '0';
                // Trigger reflow
                answer.offsetHeight;
                // Animate to actual height
                answer.style.maxHeight = height + 'px';
            }
        }

        // Announce to screen readers
        announceToScreenReader(card, !isActive);
    }

    /* ========================================
       Scroll-triggered Animations
       ======================================== */
    function initScrollAnimations() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        // Observe FAQ cards
        const faqCards = document.querySelectorAll('.faq-card');
        faqCards.forEach(function(card) {
            observer.observe(card);
        });

        // Observe CTA content
        const ctaContent = document.querySelector('.cta-content');
        if (ctaContent) {
            observer.observe(ctaContent);
        }
    }

    /* ========================================
       Keyboard Navigation
       ======================================== */
    function initKeyboardNavigation() {
        const faqCards = document.querySelectorAll('.faq-card');

        faqCards.forEach(function(card, index) {
            const header = card.querySelector('.faq-header');
            
            if (header) {
                // Make header focusable
                header.setAttribute('tabindex', '0');
                header.setAttribute('role', 'button');
                header.setAttribute('aria-expanded', 'false');

                // Keyboard event handler
                header.addEventListener('keydown', function(e) {
                    // Enter or Space to toggle
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleFAQ(card);
                    }

                    // Arrow down to next FAQ
                    if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        const nextCard = faqCards[index + 1];
                        if (nextCard) {
                            const nextHeader = nextCard.querySelector('.faq-header');
                            if (nextHeader) {
                                nextHeader.focus();
                            }
                        }
                    }

                    // Arrow up to previous FAQ
                    if (e.key === 'ArrowUp') {
                        e.preventDefault();
                        const prevCard = faqCards[index - 1];
                        if (prevCard) {
                            const prevHeader = prevCard.querySelector('.faq-header');
                            if (prevHeader) {
                                prevHeader.focus();
                            }
                        }
                    }

                    // Home key to first FAQ
                    if (e.key === 'Home') {
                        e.preventDefault();
                        const firstHeader = faqCards[0].querySelector('.faq-header');
                        if (firstHeader) {
                            firstHeader.focus();
                        }
                    }

                    // End key to last FAQ
                    if (e.key === 'End') {
                        e.preventDefault();
                        const lastHeader = faqCards[faqCards.length - 1].querySelector('.faq-header');
                        if (lastHeader) {
                            lastHeader.focus();
                        }
                    }
                });

                // Update aria-expanded on toggle
                const observer = new MutationObserver(function(mutations) {
                    mutations.forEach(function(mutation) {
                        if (mutation.attributeName === 'class') {
                            const isActive = card.classList.contains('active');
                            header.setAttribute('aria-expanded', isActive ? 'true' : 'false');
                        }
                    });
                });

                observer.observe(card, {
                    attributes: true,
                    attributeFilter: ['class']
                });
            }
        });
    }

    /* ========================================
       Screen Reader Announcements
       ======================================== */
    function announceToScreenReader(card, isOpened) {
        const answer = card.querySelector('.faq-answer');
        if (answer) {
            answer.setAttribute('role', 'region');
            answer.setAttribute('aria-live', 'polite');
        }

        const question = card.querySelector('.faq-question');
        if (question) {
            const questionText = question.textContent;
            const announcement = isOpened ? 
                questionText + ' expanded' : 
                questionText + ' collapsed';
            
            // Create temporary announcement element
            const announcer = document.createElement('div');
            announcer.setAttribute('role', 'status');
            announcer.setAttribute('aria-live', 'polite');
            announcer.className = 'sr-only';
            announcer.textContent = announcement;
            announcer.style.position = 'absolute';
            announcer.style.left = '-10000px';
            announcer.style.width = '1px';
            announcer.style.height = '1px';
            announcer.style.overflow = 'hidden';

            document.body.appendChild(announcer);

            // Remove after announcement
            setTimeout(function() {
                document.body.removeChild(announcer);
            }, 1000);
        }
    }

    /* ========================================
       Page Load Animation
       ======================================== */
    function initPageLoadAnimation() {
        // Fade in page content on load
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        window.addEventListener('load', function() {
            document.body.style.opacity = '1';
        });
    }

    /* ========================================
       Smooth Scroll for Anchor Links
       ======================================== */
    function initSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(function(link) {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#') return;
                
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 80;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    initSmoothScroll();

    /* ========================================
       FAQ Search Functionality (Enhancement)
       ======================================== */
    function initFAQSearch() {
        // This could be enhanced with a search input
        // that filters FAQ cards based on question or answer text
        
        const searchInput = document.getElementById('faq-search');
        if (!searchInput) return;

        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const faqCards = document.querySelectorAll('.faq-card');

            faqCards.forEach(function(card) {
                const question = card.querySelector('.faq-question').textContent.toLowerCase();
                const answer = card.querySelector('.faq-answer p').textContent.toLowerCase();

                if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                    card.style.display = 'block';
                    
                    // Highlight matching text
                    highlightText(card, searchTerm);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    /* ========================================
       Highlight Search Term
       ======================================== */
    function highlightText(card, searchTerm) {
        if (!searchTerm) {
            // Remove highlights if search is empty
            const highlights = card.querySelectorAll('.highlight');
            highlights.forEach(function(highlight) {
                highlight.outerHTML = highlight.textContent;
            });
            return;
        }

        const question = card.querySelector('.faq-question');
        const answer = card.querySelector('.faq-answer p');

        [question, answer].forEach(function(element) {
            const text = element.textContent;
            const regex = new RegExp('(' + searchTerm + ')', 'gi');
            const highlightedText = text.replace(regex, '<mark class="highlight">$1</mark>');
            element.innerHTML = highlightedText;
        });
    }

    /* ========================================
       FAQ Card Hover Effects
       ======================================== */
    function initCardHoverEffects() {
        const faqCards = document.querySelectorAll('.faq-card');

        faqCards.forEach(function(card) {
            card.addEventListener('mouseenter', function() {
                // Add subtle scale effect
                this.style.transform = 'translateY(-2px)';
            });

            card.addEventListener('mouseleave', function() {
                // Reset transform
                if (!this.classList.contains('active')) {
                    this.style.transform = 'translateY(0)';
                }
            });
        });
    }

    initCardHoverEffects();

    /* ========================================
       Deep Linking to Specific FAQ
       ======================================== */
    function initDeepLinking() {
        // Check if URL has a hash that corresponds to an FAQ
        const hash = window.location.hash;
        if (!hash) return;

        const faqNumber = hash.replace('#faq-', '');
        const targetCard = document.querySelector('[data-faq="' + faqNumber + '"]');

        if (targetCard) {
            // Wait for page to load, then scroll and open FAQ
            setTimeout(function() {
                // Scroll to FAQ
                const offsetTop = targetCard.getBoundingClientRect().top + window.pageYOffset - 100;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });

                // Open the FAQ
                setTimeout(function() {
                    toggleFAQ(targetCard);
                }, 500);
            }, 1000);
        }
    }

    initDeepLinking();

    /* ========================================
       CTA Button Ripple Effect
       ======================================== */
    function initCTARipple() {
        const ctaButton = document.querySelector('.cta-button-large');
        
        if (ctaButton) {
            ctaButton.addEventListener('click', function(e) {
                const ripple = document.createElement('span');
                const rect = ctaButton.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;

                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.classList.add('ripple');

                // Add styles for ripple
                ripple.style.position = 'absolute';
                ripple.style.borderRadius = '50%';
                ripple.style.background = 'rgba(255, 255, 255, 0.6)';
                ripple.style.transform = 'scale(0)';
                ripple.style.animation = 'ripple-effect 0.6s ease-out';
                ripple.style.pointerEvents = 'none';

                ctaButton.style.position = 'relative';
                ctaButton.style.overflow = 'hidden';
                ctaButton.appendChild(ripple);

                // Remove ripple after animation
                setTimeout(function() {
                    ripple.remove();
                }, 600);
            });

            // Add CSS animation for ripple
            if (!document.getElementById('ripple-animation')) {
                const style = document.createElement('style');
                style.id = 'ripple-animation';
                style.textContent = `
                    @keyframes ripple-effect {
                        to {
                            transform: scale(4);
                            opacity: 0;
                        }
                    }
                `;
                document.head.appendChild(style);
            }
        }
    }

    initCTARipple();

    /* ========================================
       Performance Monitoring
       ======================================== */
    function logPerformanceMetrics() {
        if (window.performance && window.performance.timing) {
            window.addEventListener('load', function() {
                setTimeout(function() {
                    const perfData = window.performance.timing;
                    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
                    const connectTime = perfData.responseEnd - perfData.requestStart;
                    const renderTime = perfData.domComplete - perfData.domLoading;

                    console.log('%c⚡ Performance Metrics', 'color: #3b82f6; font-weight: bold;');
                    console.log('Page Load Time:', pageLoadTime + 'ms');
                    console.log('Connection Time:', connectTime + 'ms');
                    console.log('Render Time:', renderTime + 'ms');
                }, 0);
            });
        }
    }

    logPerformanceMetrics();

    /* ========================================
       Console Message
       ======================================== */
    console.log('%c❓ Context.ai FAQ', 'color: #3b82f6; font-size: 16px; font-weight: bold;');
    console.log('%cClarity, trust, precision in every answer', 'color: #6b7280; font-size: 12px;');

})();
