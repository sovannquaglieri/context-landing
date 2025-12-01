/* ========================================
   Design Partner Program - Interactive Features
   Context.ai
   ======================================== */

(function() {
    'use strict';

    // Wait for DOM to be fully loaded
    document.addEventListener('DOMContentLoaded', function() {
        initScrollAnimations();
        initDashboardAnimations();
        initCTAAnimation();
        initBrainParallax();
        initSmoothScroll();
    });

    /* ========================================
       Scroll-triggered Animations
       ======================================== */
    function initScrollAnimations() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Optional: stop observing once animated
                    // observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe highlight cards
        const highlightCards = document.querySelectorAll('.highlight-card');
        highlightCards.forEach(function(card) {
            observer.observe(card);
        });

        // Observe dashboard panels
        const dashboardPanels = document.querySelectorAll('.dashboard-panel');
        dashboardPanels.forEach(function(panel) {
            observer.observe(panel);
        });

        // Observe CTA content
        const ctaContent = document.querySelector('.cta-content');
        if (ctaContent) {
            observer.observe(ctaContent);
        }
    }

    /* ========================================
       Dashboard Panel Animations
       ======================================== */
    function initDashboardAnimations() {
        // Animate progress bar fill
        const progressBar = document.querySelector('.progress-fill');
        if (progressBar) {
            const progressObserver = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        const targetWidth = progressBar.style.width || '75%';
                        progressBar.style.width = '0%';
                        setTimeout(function() {
                            progressBar.style.width = targetWidth;
                        }, 300);
                        progressObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });

            const insightsPanel = document.querySelector('.panel-insights');
            if (insightsPanel) {
                progressObserver.observe(insightsPanel);
            }
        }

        // Animate chart bars
        const chartBars = document.querySelectorAll('.chart-bar');
        if (chartBars.length > 0) {
            const chartObserver = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        chartBars.forEach(function(bar, index) {
                            const targetHeight = bar.style.height;
                            bar.style.height = '0%';
                            setTimeout(function() {
                                bar.style.height = targetHeight;
                            }, 400 + (index * 100));
                        });
                        chartObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });

            const presentationPanel = document.querySelector('.panel-presentation');
            if (presentationPanel) {
                chartObserver.observe(presentationPanel);
            }
        }

        // Animate comparable bars
        const comparableBars = document.querySelectorAll('.comparable-row .bar-fill');
        if (comparableBars.length > 0) {
            const barObserver = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        comparableBars.forEach(function(bar, index) {
                            const targetWidth = bar.style.width;
                            bar.style.width = '0%';
                            setTimeout(function() {
                                bar.style.width = targetWidth;
                            }, 200 + (index * 150));
                        });
                        barObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });

            const comparablesPanel = document.querySelector('.panel-comparables');
            if (comparablesPanel) {
                barObserver.observe(comparablesPanel);
            }
        }

        // Animate insight values on scroll
        animateInsightValues();

        // Simulate presentation generation progress
        simulatePresentationProgress();
    }

    /* ========================================
       Animate Insight Values (Counter Effect)
       ======================================== */
    function animateInsightValues() {
        const insightValues = document.querySelectorAll('.insight-value');
        
        const valueObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const value = entry.target;
                    const text = value.textContent.trim();
                    
                    // Check if it's a percentage value
                    if (text.includes('%') && text.match(/[0-9.]+/)) {
                        const targetNumber = parseFloat(text.match(/[0-9.]+/)[0]);
                        const isPositive = text.includes('+');
                        const duration = 1500;
                        const steps = 60;
                        const stepValue = targetNumber / steps;
                        let currentValue = 0;
                        
                        const counter = setInterval(function() {
                            currentValue += stepValue;
                            if (currentValue >= targetNumber) {
                                currentValue = targetNumber;
                                clearInterval(counter);
                            }
                            const displayValue = currentValue.toFixed(1);
                            value.textContent = (isPositive ? '+' : '') + displayValue + '%';
                        }, duration / steps);
                    }
                    
                    valueObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        insightValues.forEach(function(value) {
            valueObserver.observe(value);
        });
    }

    /* ========================================
       Simulate Presentation Generation Progress
       ======================================== */
    function simulatePresentationProgress() {
        const statusProgress = document.querySelector('.status-progress');
        if (!statusProgress) return;

        const presentationPanel = document.querySelector('.panel-presentation');
        if (!presentationPanel) return;

        const progressObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    let current = 3;
                    const total = 12;
                    
                    const progressInterval = setInterval(function() {
                        current++;
                        if (current > total) {
                            current = 3; // Reset to beginning
                        }
                        statusProgress.textContent = current + ' of ' + total + ' complete';
                    }, 2000);

                    // Clean up on unobserve
                    setTimeout(function() {
                        clearInterval(progressInterval);
                    }, 20000);

                    progressObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        progressObserver.observe(presentationPanel);
    }

    /* ========================================
       CTA Section Animation
       ======================================== */
    function initCTAAnimation() {
        const ctaButton = document.querySelector('.cta-button-large');
        
        if (ctaButton) {
            // Add ripple effect on click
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

    /* ========================================
       Premium Brain Parallax Effect
       ======================================== */
    function initBrainParallax() {
        const premiumBrain = document.querySelector('.premium-brain');
        if (!premiumBrain) return;

        let ticking = false;

        window.addEventListener('scroll', function() {
            if (!ticking) {
                window.requestAnimationFrame(function() {
                    const scrolled = window.pageYOffset;
                    const parallaxSpeed = 0.3;
                    
                    // Calculate parallax offset
                    const offset = scrolled * parallaxSpeed;
                    
                    // Apply transform with subtle rotation
                    const rotation = scrolled * 0.02;
                    premiumBrain.style.transform = 'translateY(' + offset + 'px) rotate(' + rotation + 'deg)';
                    
                    ticking = false;
                });
                ticking = true;
            }
        });

        // Mouse move parallax on hero brain
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.addEventListener('mousemove', function(e) {
                const rect = heroSection.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width;
                const y = (e.clientY - rect.top) / rect.height;
                
                const moveX = (x - 0.5) * 30;
                const moveY = (y - 0.5) * 30;
                
                const brainContainer = document.querySelector('.premium-brain-container');
                if (brainContainer) {
                    brainContainer.style.transform = 'translate(' + moveX + 'px, ' + moveY + 'px)';
                    brainContainer.style.transition = 'transform 0.3s ease-out';
                }
            });

            heroSection.addEventListener('mouseleave', function() {
                const brainContainer = document.querySelector('.premium-brain-container');
                if (brainContainer) {
                    brainContainer.style.transform = 'translate(0, 0)';
                }
            });
        }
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

    /* ========================================
       Highlight Card Hover Effects
       ======================================== */
    function initCardInteractions() {
        const cards = document.querySelectorAll('.highlight-card');
        
        cards.forEach(function(card) {
            card.addEventListener('mouseenter', function() {
                // Add subtle glow to decoration dot
                const decorationDot = card.querySelector('.decoration-dot');
                if (decorationDot) {
                    decorationDot.style.boxShadow = '0 0 20px rgba(59, 130, 246, 0.6)';
                }
            });

            card.addEventListener('mouseleave', function() {
                const decorationDot = card.querySelector('.decoration-dot');
                if (decorationDot) {
                    decorationDot.style.boxShadow = 'none';
                }
            });
        });
    }

    // Initialize card interactions
    initCardInteractions();

    /* ========================================
       Dashboard Panel Interactive Highlights
       ======================================== */
    function initPanelInteractions() {
        const panels = document.querySelectorAll('.dashboard-panel');
        
        panels.forEach(function(panel) {
            panel.addEventListener('mouseenter', function() {
                // Pause animations on hover for better readability
                const spinner = panel.querySelector('.spinner');
                if (spinner) {
                    spinner.style.animationPlayState = 'paused';
                }
            });

            panel.addEventListener('mouseleave', function() {
                const spinner = panel.querySelector('.spinner');
                if (spinner) {
                    spinner.style.animationPlayState = 'running';
                }
            });
        });

        // Make slide thumbnails interactive
        const slideThumbnails = document.querySelectorAll('.slide-thumbnail');
        slideThumbnails.forEach(function(slide, index) {
            slide.addEventListener('click', function() {
                // Add selection effect
                slideThumbnails.forEach(function(s) {
                    s.style.borderColor = '#e5e7eb';
                    s.style.boxShadow = 'none';
                });
                
                slide.style.borderColor = '#3b82f6';
                slide.style.boxShadow = '0 8px 16px -4px rgba(59, 130, 246, 0.3)';
            });
        });
    }

    // Initialize panel interactions
    initPanelInteractions();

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

    initPageLoadAnimation();

    /* ========================================
       Accessibility Enhancements
       ======================================== */
    function initAccessibility() {
        // Add keyboard navigation for cards
        const cards = document.querySelectorAll('.highlight-card');
        cards.forEach(function(card) {
            card.setAttribute('tabindex', '0');
            
            card.addEventListener('keypress', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    // Trigger click or navigation if card is clickable
                    const link = card.querySelector('a');
                    if (link) {
                        link.click();
                    }
                }
            });
        });

        // Add keyboard navigation for dashboard panels
        const panels = document.querySelectorAll('.dashboard-panel');
        panels.forEach(function(panel) {
            panel.setAttribute('tabindex', '0');
        });

        // Announce dynamic content changes to screen readers
        const statusProgress = document.querySelector('.status-progress');
        if (statusProgress) {
            statusProgress.setAttribute('role', 'status');
            statusProgress.setAttribute('aria-live', 'polite');
        }
    }

    initAccessibility();

    /* ========================================
       Performance Optimizations
       ======================================== */
    
    // Debounce function for scroll events
    function debounce(func, wait) {
        let timeout;
        return function executedFunction() {
            const context = this;
            const args = arguments;
            const later = function() {
                timeout = null;
                func.apply(context, args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Optimize scroll events
    const optimizedScroll = debounce(function() {
        // Any additional scroll-based functionality
    }, 100);

    window.addEventListener('scroll', optimizedScroll);

    /* ========================================
       Console Message
       ======================================== */
    console.log('%c🧠 Context.ai Design Partner Program', 'color: #3b82f6; font-size: 16px; font-weight: bold;');
    console.log('%cBuilt with premium design and performance in mind', 'color: #6b7280; font-size: 12px;');

})();
