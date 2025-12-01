/**
 * Context.ai - AI Agent Premium SaaS
 * Enterprise-grade interactions
 */

// ===================================
// Navigation Scroll Enhancement
// ===================================

let lastScroll = 0;
const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        nav.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        nav.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        nav.style.boxShadow = 'none';
        nav.style.background = 'rgba(255, 255, 255, 0.95)';
    }
    
    lastScroll = currentScroll;
});

// ===================================
// AI Brain Interactive Enhancement
// ===================================

const brainCore = document.querySelector('.brain-core');
const brainContainer = document.querySelector('.ai-brain-container');

// Add parallax effect to brain on mouse move
if (brainContainer && brainCore) {
    brainContainer.addEventListener('mousemove', (e) => {
        const rect = brainContainer.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        
        brainCore.style.transform = `
            translateY(-10px) 
            rotateY(${x * 15}deg) 
            rotateX(${-y * 15}deg)
        `;
    });
    
    brainContainer.addEventListener('mouseleave', () => {
        brainCore.style.transform = 'translateY(0) rotateY(0deg) rotateX(0deg)';
    });
}

// ===================================
// Enhanced Neural Network Animation
// ===================================

function enhanceNeuralNetwork() {
    const nodes = document.querySelectorAll('.node');
    const connections = document.querySelectorAll('.connection');
    
    // Random activation of nodes
    setInterval(() => {
        const randomNode = nodes[Math.floor(Math.random() * nodes.length)];
        if (randomNode) {
            randomNode.style.transition = 'all 0.3s ease';
            randomNode.setAttribute('opacity', '1');
            randomNode.setAttribute('r', '12');
            
            setTimeout(() => {
                randomNode.setAttribute('opacity', '0.6');
                randomNode.setAttribute('r', '8');
            }, 300);
        }
    }, 800);
    
    // Connection pulse effect
    setInterval(() => {
        const randomConnection = connections[Math.floor(Math.random() * connections.length)];
        if (randomConnection) {
            randomConnection.style.strokeWidth = '3';
            randomConnection.style.opacity = '0.8';
            
            setTimeout(() => {
                randomConnection.style.strokeWidth = '2';
                randomConnection.style.opacity = '0.4';
            }, 500);
        }
    }, 1200);
}

enhanceNeuralNetwork();

// ===================================
// Floating Cards Interactive Behavior
// ===================================

const floatCards = document.querySelectorAll('.float-card');

floatCards.forEach((card, index) => {
    // Staggered entrance animation
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px) scale(0.95)';
    
    setTimeout(() => {
        card.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) scale(1)';
    }, 500 + (index * 150));
    
    // Enhanced hover effect
    card.addEventListener('mouseenter', function() {
        this.style.zIndex = '100';
        this.style.transform = 'translateY(-12px) scale(1.05)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.zIndex = '10';
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ===================================
// Dynamic KPI Counter Animation
// ===================================

function animateKPIValue() {
    const kpiValue = document.querySelector('.kpi-card .card-value');
    
    if (kpiValue) {
        const startValue = 120.0;
        const endValue = 124.5;
        const duration = 2000;
        const startTime = Date.now();
        
        function updateValue() {
            const currentTime = Date.now();
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const currentValue = startValue + (endValue - startValue) * progress;
            kpiValue.textContent = `$${currentValue.toFixed(1)}M`;
            
            if (progress < 1) {
                requestAnimationFrame(updateValue);
            }
        }
        
        updateValue();
    }
}

// Trigger animation after page load
setTimeout(animateKPIValue, 1000);

// ===================================
// Chart Animation
// ===================================

function animateChart() {
    const chartPath = document.querySelector('.mini-chart path');
    
    if (chartPath) {
        const length = chartPath.getTotalLength();
        chartPath.style.strokeDasharray = length;
        chartPath.style.strokeDashoffset = length;
        
        setTimeout(() => {
            chartPath.style.transition = 'stroke-dashoffset 2s ease-in-out';
            chartPath.style.strokeDashoffset = '0';
        }, 800);
    }
}

animateChart();

// ===================================
// Map Markers Pulsing Effect
// ===================================

function enhanceMapMarkers() {
    const mapMarkers = document.querySelectorAll('.mini-map circle[r="4"]');
    
    mapMarkers.forEach((marker, index) => {
        setInterval(() => {
            marker.style.transition = 'all 0.4s ease';
            marker.setAttribute('r', '6');
            marker.setAttribute('opacity', '1');
            
            setTimeout(() => {
                marker.setAttribute('r', '4');
                marker.setAttribute('opacity', '0.8');
            }, 400);
        }, 2000 + (index * 500));
    });
}

enhanceMapMarkers();

// ===================================
// Insight Card Typing Effect
// ===================================

function typeInsight() {
    const insightText = document.querySelector('.insight-text');
    
    if (insightText) {
        const fullText = insightText.textContent;
        insightText.textContent = '';
        insightText.style.opacity = '1';
        
        let charIndex = 0;
        
        function typeChar() {
            if (charIndex < fullText.length) {
                insightText.textContent += fullText.charAt(charIndex);
                charIndex++;
                setTimeout(typeChar, 30);
            }
        }
        
        setTimeout(typeChar, 1500);
    }
}

typeInsight();

// ===================================
// Button Click Handlers
// ===================================

const btnPrimary = document.querySelector('.btn-primary');
const btnSecondary = document.querySelector('.btn-secondary');

if (btnPrimary) {
    btnPrimary.addEventListener('click', function() {
        // Create ripple effect
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            background: rgba(255, 255, 255, 0.6);
            border-radius: 50%;
            width: 100px;
            height: 100px;
            transform: translate(-50%, -50%) scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
        
        showNotification('Demo video will play here', 'info');
    });
}

if (btnSecondary) {
    btnSecondary.addEventListener('click', function() {
        showNotification('Opening Design Partner Program...', 'success');
    });
}

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: translate(-50%, -50%) scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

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
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 12px;
            font-size: 14px;
            font-weight: 600;
            animation: slideIn 0.4s ease-out, slideOut 0.4s ease-in 2.6s forwards;
            border-left: 4px solid #2563eb;
        }
        
        .notification-success {
            border-left-color: #10b981;
        }
        
        .notification-error {
            border-left-color: #ef4444;
        }
        
        .notif-icon {
            font-size: 18px;
        }
        
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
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
// Comparable Items Animation
// ===================================

function animateComparables() {
    const comparableItems = document.querySelectorAll('.comparable-item');
    
    comparableItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.transition = 'all 0.6s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, 1200 + (index * 200));
        
        // Hover effect
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(8px)';
            this.style.background = '#eff6ff';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
            this.style.background = '#f9fafb';
        });
    });
}

animateComparables();

// ===================================
// Time Saved Counter Animation
// ===================================

function animateTimeSaved() {
    const timeValue = document.querySelector('.time-value');
    
    if (timeValue) {
        let count = 0;
        const target = 4.5;
        const duration = 2000;
        const increment = target / (duration / 50);
        
        const timer = setInterval(() => {
            count += increment;
            if (count >= target) {
                count = target;
                clearInterval(timer);
            }
            timeValue.textContent = count.toFixed(1) + ' days';
        }, 50);
    }
}

setTimeout(animateTimeSaved, 1800);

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
// Intersection Observer for Scroll Animations
// ===================================

const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for fade-in animation
document.querySelectorAll('.hero-meta .meta-item').forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = `all 0.6s ease ${index * 0.1}s`;
    fadeObserver.observe(item);
});

// ===================================
// Parallax Background Effect
// ===================================

const bgGradients = document.querySelectorAll('.bg-gradient-1, .bg-gradient-2');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    bgGradients.forEach((gradient, index) => {
        const speed = 0.3 + (index * 0.1);
        gradient.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===================================
// Brain Glow Effect on Hover
// ===================================

if (brainContainer) {
    brainContainer.addEventListener('mouseenter', () => {
        brainCore.style.filter = 'drop-shadow(0 15px 50px rgba(59, 130, 246, 0.5))';
    });
    
    brainContainer.addEventListener('mouseleave', () => {
        brainCore.style.filter = 'drop-shadow(0 10px 40px rgba(59, 130, 246, 0.3))';
    });
}

// ===================================
// Logo Animation
// ===================================

const logo = document.querySelector('.logo');
const logoBrain = document.querySelector('.logo-brain');

if (logo && logoBrain) {
    logo.addEventListener('click', () => {
        logoBrain.style.animation = 'none';
        setTimeout(() => {
            logoBrain.style.animation = 'logoSpin 0.8s ease-in-out';
        }, 10);
    });
    
    const logoStyle = document.createElement('style');
    logoStyle.textContent = `
        @keyframes logoSpin {
            0% { transform: rotate(0deg) scale(1); }
            50% { transform: rotate(180deg) scale(1.2); }
            100% { transform: rotate(360deg) scale(1); }
        }
    `;
    document.head.appendChild(logoStyle);
}

// ===================================
// Keyboard Navigation Support
// ===================================

document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

// ===================================
// Performance Monitoring
// ===================================

window.addEventListener('load', () => {
    // Log performance metrics
    if ('performance' in window) {
        const perfData = performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`✓ Context.ai loaded in ${(pageLoadTime / 1000).toFixed(2)}s`);
    }
    
    console.log('🧠 AI Brain Neural Network: Active');
    console.log('📊 Dashboard Cards: Floating');
    console.log('⚡ Interactions: Enhanced');
});

// ===================================
// Preload Critical Assets
// ===================================

function preloadCriticalAssets() {
    const criticalImages = [
        // Add any critical images here
    ];
    
    criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
    });
}

preloadCriticalAssets();

// ===================================
// Accessibility Enhancements
// ===================================

// Add ARIA labels dynamically
const buttons = document.querySelectorAll('button:not([aria-label])');
buttons.forEach(button => {
    if (!button.getAttribute('aria-label')) {
        button.setAttribute('aria-label', button.textContent.trim());
    }
});

// Ensure all interactive elements are keyboard accessible
const interactiveElements = document.querySelectorAll('.float-card, .node, .connection');
interactiveElements.forEach(el => {
    if (!el.getAttribute('tabindex')) {
        el.setAttribute('tabindex', '0');
    }
});

console.log('✓ Context.ai: Premium AI Agent for Real-Asset Decisions - Ready');