/**
 * Context.ai - Pricing Page Interactions
 * Premium pricing card animations and interactions
 */

// ===================================
// Navigation Scroll Effect
// ===================================

const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    if (scrolled > 50) {
        nav.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        nav.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        nav.style.boxShadow = 'none';
        nav.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// ===================================
// Pricing Card CTA Interactions
// ===================================

const cardCtas = document.querySelectorAll('.card-cta');

cardCtas.forEach(btn => {
    btn.addEventListener('click', function() {
        const text = this.textContent.trim();
        const card = this.closest('.pricing-card');
        const planName = card.querySelector('.plan-name').textContent;
        
        // Visual feedback
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
        
        if (text.includes('Free Trial')) {
            showNotification(`Starting ${planName} free trial...`, 'success');
        } else if (text.includes('Contact Sales')) {
            showNotification('Connecting you with our sales team...', 'info');
        }
    });
});

// ===================================
// Enterprise CTA Buttons
// ===================================

const enterpriseBtns = document.querySelectorAll('.btn-enterprise-primary, .btn-enterprise-secondary');

enterpriseBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const text = this.textContent.trim();
        
        if (text.includes('Demo')) {
            showNotification('Scheduling enterprise demo...', 'success');
        } else if (text.includes('Sales')) {
            showNotification('Connecting with sales team...', 'info');
        }
    });
});

// ===================================
// Final CTA Button
// ===================================

const finalCta = document.querySelector('.btn-final-cta');

if (finalCta) {
    finalCta.addEventListener('click', function() {
        showNotification('Starting your free trial...', 'success');
    });
}

// ===================================
// FAQ Items Scroll Animation
// ===================================

const faqObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 100);
            faqObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
});

const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    faqObserver.observe(item);
});

// ===================================
// Pricing Card Hover Enhancement
// ===================================

const pricingCards = document.querySelectorAll('.pricing-card');

pricingCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        const cta = this.querySelector('.card-cta');
        if (cta) {
            cta.style.transform = 'translateY(-2px)';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        const cta = this.querySelector('.card-cta');
        if (cta) {
            cta.style.transform = '';
        }
    });
});

// ===================================
// Feature List Animation
// ===================================

function animateFeatures() {
    const featureLists = document.querySelectorAll('.features-list');
    
    featureLists.forEach(list => {
        const items = list.querySelectorAll('li');
        
        items.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-10px)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.4s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            }, 800 + (index * 80));
        });
    });
}

// Trigger on page load
setTimeout(animateFeatures, 400);

// ===================================
// Notification System
// ===================================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icons = {
        info: '💡',
        success: '✓',
        error: '⚠'
    };
    
    notification.innerHTML = `
        <span class="notif-icon">${icons[type] || icons.info}</span>
        <span class="notif-text">${message}</span>
    `;
    
    const notifStyle = document.createElement('style');
    notifStyle.textContent = `
        .notification {
            position: fixed;
            top: 100px;
            right: 32px;
            background: white;
            color: #111827;
            padding: 16px 24px;
            border-radius: 12px;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 12px;
            font-size: 14px;
            font-weight: 600;
            animation: slideInRight 0.4s ease-out, slideOutRight 0.4s ease-in 2.6s forwards;
            border-left: 4px solid #2563eb;
        }
        
        .notification-success {
            border-left-color: #10b981;
        }
        
        .notif-icon {
            font-size: 18px;
        }
        
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    
    if (!document.querySelector('.notification-styles')) {
        notifStyle.className = 'notification-styles';
        document.head.appendChild(notifStyle);
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ===================================
// Smooth Scroll
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===================================
// Price Animation on Scroll
// ===================================

const priceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const amount = entry.target.querySelector('.amount');
            if (amount && amount.textContent !== 'Custom') {
                const targetValue = parseInt(amount.textContent);
                animatePrice(amount, targetValue);
            }
            priceObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.5
});

pricingCards.forEach(card => {
    const priceElement = card.querySelector('.card-price');
    if (priceElement) {
        priceObserver.observe(priceElement);
    }
});

function animatePrice(element, target) {
    let current = 0;
    const increment = target / 30;
    const duration = 1000;
    const stepTime = duration / 30;
    
    const counter = setInterval(() => {
        current += increment;
        
        if (current >= target) {
            current = target;
            clearInterval(counter);
        }
        
        element.textContent = Math.floor(current);
    }, stepTime);
}

// ===================================
// Parallax Effect
// ===================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // Brain motif parallax
    const brainMotif = document.querySelector('.brain-motif');
    if (brainMotif) {
        brainMotif.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
});

// ===================================
// Keyboard Navigation
// ===================================

document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

const focusStyle = document.createElement('style');
focusStyle.textContent = `
    .keyboard-navigation *:focus {
        outline: 2px solid #2563eb;
        outline-offset: 4px;
        border-radius: 8px;
    }
`;
document.head.appendChild(focusStyle);

// ===================================
// Featured Card Pulse Animation
// ===================================

const featuredCard = document.querySelector('.pricing-card.featured');

if (featuredCard) {
    setInterval(() => {
        const badge = featuredCard.querySelector('.featured-badge');
        if (badge) {
            badge.style.animation = 'none';
            setTimeout(() => {
                badge.style.animation = 'badgePulse 0.6s ease-out';
            }, 10);
        }
    }, 3000);
    
    const pulseStyle = document.createElement('style');
    pulseStyle.textContent = `
        @keyframes badgePulse {
            0% { transform: translateX(-50%) scale(1); }
            50% { transform: translateX(-50%) scale(1.05); }
            100% { transform: translateX(-50%) scale(1); }
        }
    `;
    document.head.appendChild(pulseStyle);
}

// ===================================
// FAQ Accordion Effect (Optional)
// ===================================

faqItems.forEach(item => {
    item.addEventListener('click', function() {
        // Optional: Add expand/collapse functionality
        this.style.transform = 'scale(1.02)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
});

// ===================================
// Initialize on Load
// ===================================

window.addEventListener('load', () => {
    console.log('✓ Context.ai Pricing Page Loaded');
    console.log('💳 3 Pricing Tiers: Starter, Pro, Enterprise');
    console.log('🎬 Animations: Card reveals, feature lists');
    console.log('✨ Premium Pricing Cards: Ready');
    
    // Performance logging
    if ('performance' in window) {
        const perfData = performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`⏱️  Page loaded in ${(pageLoadTime / 1000).toFixed(2)}s`);
    }
});

// ===================================
// Accessibility Enhancements
// ===================================

// Add ARIA labels to buttons
document.querySelectorAll('button:not([aria-label])').forEach(button => {
    const text = button.textContent.trim();
    if (text) {
        button.setAttribute('aria-label', text);
    }
});

// Add role attributes
pricingCards.forEach((card, index) => {
    card.setAttribute('role', 'region');
    card.setAttribute('aria-labelledby', `plan-${index}`);
    const planName = card.querySelector('.plan-name');
    if (planName) {
        planName.id = `plan-${index}`;
    }
});

console.log('✓ Context.ai Pricing: Clarity • Trust • Enterprise Reliability');