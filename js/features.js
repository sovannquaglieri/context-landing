/**
 * Context.ai - Features Page Interactions
 * Premium feature showcase animations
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
// Intersection Observer for Cards
// ===================================

const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px 0px -100px 0px'
};

const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, 200);
            cardObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all UI cards
const uiCards = document.querySelectorAll('.ui-card');
uiCards.forEach(card => {
    cardObserver.observe(card);
});

// ===================================
// KPI Counter Animation
// ===================================

function animateKPIValues() {
    const kpiValues = document.querySelectorAll('.kpi-value');
    
    kpiValues.forEach((value, index) => {
        const text = value.textContent;
        const hasM = text.includes('M');
        const hasPercent = text.includes('%');
        const hasDollar = text.includes('$');
        
        let targetNum = parseFloat(text.replace(/[$M%,]/g, ''));
        
        setTimeout(() => {
            let currentNum = 0;
            const increment = targetNum / 40;
            const duration = 1500;
            const stepTime = duration / 40;
            
            const counter = setInterval(() => {
                currentNum += increment;
                
                if (currentNum >= targetNum) {
                    currentNum = targetNum;
                    clearInterval(counter);
                }
                
                let displayValue = currentNum.toFixed(1);
                if (hasDollar) displayValue = '$' + displayValue;
                if (hasM) displayValue += 'M';
                if (hasPercent) displayValue += '%';
                
                value.textContent = displayValue;
            }, stepTime);
        }, 500 + (index * 150));
    });
}

// ===================================
// Slide Chart Animation
// ===================================

function animateSlideChart() {
    const chartPath = document.querySelector('.slide-chart path');
    
    if (chartPath) {
        const length = chartPath.getTotalLength();
        chartPath.style.strokeDasharray = length;
        chartPath.style.strokeDashoffset = length;
        
        setTimeout(() => {
            chartPath.style.transition = 'stroke-dashoffset 2s ease-out';
            chartPath.style.strokeDashoffset = '0';
        }, 800);
    }
}

// ===================================
// Bullet Items Animation
// ===================================

function animateBulletItems() {
    const bulletItems = document.querySelectorAll('.bullet-item');
    
    bulletItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-15px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, 1000 + (index * 200));
    });
}

// ===================================
// Alert Items Animation
// ===================================

function animateAlertItems() {
    const alertItems = document.querySelectorAll('.alert-item');
    
    alertItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.6s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, 800 + (index * 300));
    });
}

// ===================================
// Feature Block Scroll Triggers
// ===================================

const featureObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const block = entry.target;
            
            if (block.classList.contains('feature-understand')) {
                setTimeout(animateKPIValues, 500);
            }
            
            if (block.classList.contains('feature-present')) {
                setTimeout(animateSlideChart, 500);
                setTimeout(animateBulletItems, 800);
            }
            
            if (block.classList.contains('feature-act')) {
                setTimeout(animateAlertItems, 500);
            }
            
            featureObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2,
    rootMargin: '0px 0px -150px 0px'
});

// Observe all feature blocks
const featureBlocks = document.querySelectorAll('.feature-block');
featureBlocks.forEach(block => {
    featureObserver.observe(block);
});

// ===================================
// Slide Button Interactions
// ===================================

const slideButtons = document.querySelectorAll('.slide-btn');

slideButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        const text = this.textContent.trim();
        
        // Visual feedback
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
        
        if (text.includes('Export PPT')) {
            showNotification('Exporting to PowerPoint...', 'success');
        } else if (text.includes('Export PDF')) {
            showNotification('Exporting to PDF...', 'success');
        } else if (text.includes('Regenerate')) {
            showNotification('Regenerating presentation...', 'info');
            animateSlideChart();
        }
    });
});

// ===================================
// Alert Action Buttons
// ===================================

const alertActions = document.querySelectorAll('.alert-action');

alertActions.forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        
        const alertItem = this.closest('.alert-item');
        const alertTitle = alertItem.querySelector('.alert-title').textContent;
        
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
        
        showNotification(`Opening: ${alertTitle}`, 'info');
    });
});

// ===================================
// KPI Card Hover Effects
// ===================================

const kpiCards = document.querySelectorAll('.kpi-card-large');

kpiCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-6px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});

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
// CTA Button Interactions
// ===================================

const ctaButtons = document.querySelectorAll('.btn-cta-primary, .btn-cta-secondary');

ctaButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        const text = this.textContent.trim();
        
        if (text.includes('Trial')) {
            showNotification('Starting your free trial...', 'success');
        } else if (text.includes('Demo')) {
            showNotification('Scheduling demo...', 'info');
        }
    });
});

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
// Parallax Effect on Scroll
// ===================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // Brain motif parallax
    const brainMotif = document.querySelector('.brain-motif');
    if (brainMotif) {
        brainMotif.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
    
    // Feature cards subtle parallax
    const cards = document.querySelectorAll('.ui-card');
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const scrollPercent = (window.innerHeight - rect.top) / window.innerHeight;
        
        if (scrollPercent > 0 && scrollPercent < 1) {
            card.style.transform = `translateY(${-scrollPercent * 15}px)`;
        }
    });
});

// ===================================
// Feature Benefits Animation
// ===================================

const benefitItems = document.querySelectorAll('.feature-benefits li');

const benefitObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }, index * 150);
            benefitObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.5,
    rootMargin: '0px'
});

benefitItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-20px)';
    item.style.transition = 'all 0.5s ease';
    benefitObserver.observe(item);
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
// Initialize on Load
// ===================================

window.addEventListener('load', () => {
    console.log('✓ Context.ai Features Page Loaded');
    console.log('🎯 3 Feature Blocks: Understand, Present, Act');
    console.log('🎬 Animations: Progressive reveal active');
    console.log('✨ Premium UI Cards: Ready');
    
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
uiCards.forEach(card => {
    card.setAttribute('role', 'region');
    card.setAttribute('tabindex', '0');
});

console.log('✓ Context.ai Features: Intelligence • Speed • Clarity • Precision');