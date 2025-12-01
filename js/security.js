/* ========================================
   Security & Compliance Page - Interactive Features
   Context.ai
   ======================================== */

(function() {
    'use strict';

    // Wait for DOM to be fully loaded
    document.addEventListener('DOMContentLoaded', function() {
        initScrollAnimations();
        initSecurityCardInteractions();
        initCTAAnimation();
        initPageLoadAnimation();
        initComplianceBadgeInteractions();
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

        // Observe security cards
        const securityCards = document.querySelectorAll('.security-card');
        securityCards.forEach(function(card) {
            observer.observe(card);
        });

        // Observe trust container
        const trustContainer = document.querySelector('.trust-container');
        if (trustContainer) {
            observer.observe(trustContainer);
        }

        // Observe info blocks
        const infoBlocks = document.querySelectorAll('.info-block');
        infoBlocks.forEach(function(block, index) {
            // Add staggered delay
            block.style.transitionDelay = (index * 0.1) + 's';
            observer.observe(block);
        });
    }

    /* ========================================
       Security Card Interactions
       ======================================== */
    function initSecurityCardInteractions() {
        const cards = document.querySelectorAll('.security-card');

        cards.forEach(function(card) {
            // Add hover effect for card icons
            card.addEventListener('mouseenter', function() {
                const icon = card.querySelector('.card-icon');
                if (icon) {
                    icon.style.transform = 'scale(1.1) rotate(5deg)';
                }

                // Animate server dot
                const serverDot = card.querySelector('.server-dot');
                if (serverDot) {
                    serverDot.style.animationDuration = '1s';
                }
            });

            card.addEventListener('mouseleave', function() {
                const icon = card.querySelector('.card-icon');
                if (icon) {
                    icon.style.transform = 'scale(1) rotate(0deg)';
                }

                // Reset server dot animation
                const serverDot = card.querySelector('.server-dot');
                if (serverDot) {
                    serverDot.style.animationDuration = '2s';
                }
            });
        });

        // Animate access level indicators on scroll
        animateAccessLevels();
    }

    /* ========================================
       Animate Access Levels
       ======================================== */
    function animateAccessLevels() {
        const accessCard = document.querySelector('.card-access');
        if (!accessCard) return;

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const levelIndicators = entry.target.querySelectorAll('.level-indicator');
                    
                    levelIndicators.forEach(function(indicator, index) {
                        setTimeout(function() {
                            indicator.style.transform = 'scale(1.2)';
                            indicator.style.boxShadow = '0 0 10px currentColor';
                            
                            setTimeout(function() {
                                indicator.style.transform = 'scale(1)';
                                indicator.style.boxShadow = 'none';
                            }, 300);
                        }, index * 200);
                    });

                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(accessCard);
    }

    /* ========================================
       Compliance Badge Interactions
       ======================================== */
    function initComplianceBadgeInteractions() {
        const complianceBadges = document.querySelectorAll('.compliance-badge');

        complianceBadges.forEach(function(badge) {
            badge.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-2px) scale(1.05)';
            });

            badge.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });

            // Add click handler to show more info (could be expanded)
            badge.addEventListener('click', function() {
                console.log('Compliance standard:', this.textContent);
                // Could show a modal with more information
            });
        });

        // Animate compliance badges on scroll
        const complianceCard = document.querySelector('.card-compliance');
        if (complianceCard) {
            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        const badges = entry.target.querySelectorAll('.compliance-badge');
                        
                        badges.forEach(function(badge, index) {
                            setTimeout(function() {
                                badge.style.opacity = '0';
                                badge.style.transform = 'translateY(-10px)';
                                
                                setTimeout(function() {
                                    badge.style.transition = 'all 0.4s ease';
                                    badge.style.opacity = '1';
                                    badge.style.transform = 'translateY(0)';
                                }, 50);
                            }, index * 150);
                        });

                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });

            observer.observe(complianceCard);
        }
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

    /* ========================================
       Shield Icon Pulse on Hover
       ======================================== */
    function initShieldIconInteraction() {
        const trustIcon = document.querySelector('.trust-icon svg');
        
        if (trustIcon) {
            trustIcon.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.1)';
                this.style.transition = 'transform 0.3s ease';
            });

            trustIcon.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
            });
        }
    }

    initShieldIconInteraction();

    /* ========================================
       Server Status Indicator
       ======================================== */
    function initServerStatusIndicator() {
        const serverDot = document.querySelector('.server-dot');
        if (!serverDot) return;

        // Simulate server status check
        setInterval(function() {
            // Add a subtle flash to indicate active monitoring
            serverDot.style.transform = 'scale(1.3)';
            serverDot.style.opacity = '1';
            
            setTimeout(function() {
                serverDot.style.transform = 'scale(1)';
                serverDot.style.opacity = '0.9';
            }, 200);
        }, 5000);
    }

    initServerStatusIndicator();

    /* ========================================
       Encryption Indicators Animation
       ======================================== */
    function initEncryptionIndicators() {
        const encryptionCard = document.querySelector('.card-encryption');
        if (!encryptionCard) return;

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const encItems = entry.target.querySelectorAll('.encryption-item');
                    
                    encItems.forEach(function(item, index) {
                        setTimeout(function() {
                            item.style.opacity = '0';
                            item.style.transform = 'translateX(-20px)';
                            
                            setTimeout(function() {
                                item.style.transition = 'all 0.5s ease';
                                item.style.opacity = '1';
                                item.style.transform = 'translateX(0)';
                            }, 50);
                        }, index * 200);
                    });

                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(encryptionCard);
    }

    initEncryptionIndicators();

    /* ========================================
       Guarantee Badge Animation
       ======================================== */
    function initGuaranteeBadge() {
        const badge = document.querySelector('.guarantee-badge');
        if (!badge) return;

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    // Add a pop animation
                    entry.target.style.opacity = '0';
                    entry.target.style.transform = 'scale(0.8)';
                    
                    setTimeout(function() {
                        entry.target.style.transition = 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'scale(1)';
                    }, 300);

                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(badge);
    }

    initGuaranteeBadge();

    /* ========================================
       Info Block Hover Effects
       ======================================== */
    function initInfoBlockHover() {
        const infoBlocks = document.querySelectorAll('.info-block');

        infoBlocks.forEach(function(block) {
            const icon = block.querySelector('.info-icon svg');
            
            block.addEventListener('mouseenter', function() {
                if (icon) {
                    icon.style.transform = 'scale(1.1) rotate(5deg)';
                    icon.style.transition = 'transform 0.3s ease';
                }
            });

            block.addEventListener('mouseleave', function() {
                if (icon) {
                    icon.style.transform = 'scale(1) rotate(0deg)';
                }
            });
        });
    }

    initInfoBlockHover();

    /* ========================================
       Keyboard Navigation for Cards
       ======================================== */
    function initKeyboardNavigation() {
        const cards = document.querySelectorAll('.security-card');

        cards.forEach(function(card) {
            card.setAttribute('tabindex', '0');

            card.addEventListener('keypress', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    // Could expand card or show more details
                    this.click();
                }
            });

            card.addEventListener('focus', function() {
                this.style.outline = '2px solid #3b82f6';
                this.style.outlineOffset = '4px';
            });

            card.addEventListener('blur', function() {
                this.style.outline = 'none';
            });
        });
    }

    initKeyboardNavigation();

    /* ========================================
       Scroll Progress Indicator (Optional Enhancement)
       ======================================== */
    function initScrollProgress() {
        // Create progress bar
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        progressBar.style.position = 'fixed';
        progressBar.style.top = '0';
        progressBar.style.left = '0';
        progressBar.style.width = '0';
        progressBar.style.height = '3px';
        progressBar.style.background = 'linear-gradient(90deg, #3b82f6 0%, #10b981 100%)';
        progressBar.style.zIndex = '9999';
        progressBar.style.transition = 'width 0.1s ease';

        document.body.appendChild(progressBar);

        // Update progress on scroll
        window.addEventListener('scroll', function() {
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (window.pageYOffset / windowHeight) * 100;
            progressBar.style.width = scrolled + '%';
        });
    }

    initScrollProgress();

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

                    console.log('%c🔒 Security Page Performance', 'color: #3b82f6; font-weight: bold;');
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
    console.log('%c🛡️ Context.ai Security & Compliance', 'color: #3b82f6; font-size: 16px; font-weight: bold;');
    console.log('%cEnterprise-grade protection for your data', 'color: #6b7280; font-size: 12px;');
    console.log('%cYour data stays yours — always.', 'color: #10b981; font-size: 12px; font-weight: 600;');

})();
