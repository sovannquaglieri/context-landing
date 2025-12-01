/**
 * Context.ai - Product Page Interactions
 * Progressive reveal animations and panel showcases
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
// Intersection Observer for Panel Animations
// ===================================

const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const panelObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 150);
        }
    });
}, observerOptions);

// Observe all UI panels
const uiPanels = document.querySelectorAll('.ui-panel');
uiPanels.forEach(panel => {
    panelObserver.observe(panel);
});

// ===================================
// File Upload Animation
// ===================================

function animateFileUploads() {
    const fileItems = document.querySelectorAll('.file-item');
    
    fileItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, 800 + (index * 200));
    });
}

// ===================================
// Interpretation Data Animation
// ===================================

function animateInterpretation() {
    const interpretItems = document.querySelectorAll('.interpretation-item');
    
    interpretItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, 1500 + (index * 150));
    });
}

// ===================================
// KPI Counter Animations
// ===================================

function animateKPICounters() {
    const kpiItems = document.querySelectorAll('.kpi-item');
    
    kpiItems.forEach((item, index) => {
        const kpiValue = item.querySelector('.kpi-value');
        if (!kpiValue) return;
        
        const originalValue = kpiValue.textContent;
        const hasM = originalValue.includes('M');
        const hasPercent = originalValue.includes('%');
        
        let targetValue = parseFloat(originalValue.replace(/[$M%,]/g, ''));
        
        item.style.opacity = '0';
        item.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.6s ease';
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
            
            // Counter animation
            let currentValue = 0;
            const increment = targetValue / 30;
            const duration = 1500;
            const steps = 30;
            const stepDuration = duration / steps;
            
            const counter = setInterval(() => {
                currentValue += increment;
                if (currentValue >= targetValue) {
                    currentValue = targetValue;
                    clearInterval(counter);
                }
                
                let displayValue = currentValue.toFixed(1);
                if (hasM) displayValue = '$' + displayValue + 'M';
                else if (hasPercent) displayValue = displayValue + '%';
                
                kpiValue.textContent = displayValue;
            }, stepDuration);
            
        }, 1000 + (index * 200));
    });
}

// ===================================
// Comparables Bar Animation
// ===================================

function animateComparableBars() {
    const similarityBars = document.querySelectorAll('.similarity-bar');
    
    similarityBars.forEach((bar, index) => {
        const targetWidth = bar.style.width;
        bar.style.width = '0%';
        
        setTimeout(() => {
            bar.style.transition = 'width 1.2s ease-out';
            bar.style.width = targetWidth;
        }, 1200 + (index * 300));
    });
}

// ===================================
// Map Markers Pulse Animation
// ===================================

function animateMapMarkers() {
    const mapPanel = document.querySelector('.map-panel');
    if (!mapPanel) return;
    
    const circles = mapPanel.querySelectorAll('circle[r="6"]');
    
    circles.forEach((circle, index) => {
        setInterval(() => {
            circle.style.transition = 'all 0.4s ease';
            circle.setAttribute('r', '8');
            circle.setAttribute('opacity', '1');
            
            setTimeout(() => {
                circle.setAttribute('r', '6');
                circle.setAttribute('opacity', '0.9');
            }, 400);
        }, 2000 + (index * 500));
    });
}

// ===================================
// Risk Items Animation
// ===================================

function animateRiskItems() {
    const riskItems = document.querySelectorAll('.risk-item');
    
    riskItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-15px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, 1000 + (index * 250));
    });
}

// ===================================
// Slide Chart Drawing Animation
// ===================================

function animateSlideChart() {
    const chartPath = document.querySelector('.slide-chart path');
    if (!chartPath) return;
    
    const length = chartPath.getTotalLength();
    chartPath.style.strokeDasharray = length;
    chartPath.style.strokeDashoffset = length;
    
    setTimeout(() => {
        chartPath.style.transition = 'stroke-dashoffset 2s ease-in-out';
        chartPath.style.strokeDashoffset = '0';
    }, 800);
}

// ===================================
// Slide Insights Typing Effect
// ===================================

function animateSlideInsights() {
    const insightPoints = document.querySelectorAll('.insight-point');
    
    insightPoints.forEach((point, index) => {
        point.style.opacity = '0';
        point.style.transform = 'translateX(-10px)';
        
        setTimeout(() => {
            point.style.transition = 'all 0.5s ease';
            point.style.opacity = '1';
            point.style.transform = 'translateX(0)';
        }, 1500 + (index * 300));
    });
}

// ===================================
// Generation Steps Animation
// ===================================

function animateGenerationSteps() {
    const genSteps = document.querySelectorAll('.gen-step');
    
    genSteps.forEach((step, index) => {
        setTimeout(() => {
            if (step.classList.contains('completed')) {
                step.style.transition = 'all 0.4s ease';
                step.style.transform = 'scale(1)';
            } else if (step.classList.contains('active')) {
                step.style.animation = 'pulse 1.5s ease-in-out infinite';
            }
        }, index * 400);
    });
    
    // Add pulse animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.02); }
        }
    `;
    document.head.appendChild(style);
    
    // Animate progress bar
    const progressFill = document.querySelector('.progress-fill');
    if (progressFill) {
        progressFill.style.width = '0%';
        setTimeout(() => {
            progressFill.style.transition = 'width 2s ease-out';
            progressFill.style.width = '75%';
        }, 500);
    }
}

// ===================================
// Export Buttons Hover Enhancement
// ===================================

const exportButtons = document.querySelectorAll('.export-btn');

exportButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        const format = this.classList.contains('pptx') ? 'PowerPoint' : 'PDF';
        showNotification(`Downloading ${format} presentation...`, 'success');
        
        // Visual feedback
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
    });
});

// ===================================
// Section-Specific Triggers
// ===================================

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const section = entry.target;
            
            if (section.classList.contains('section-teams')) {
                setTimeout(animateFileUploads, 500);
                setTimeout(animateInterpretation, 800);
            }
            
            if (section.classList.contains('section-insights')) {
                setTimeout(animateKPICounters, 500);
                setTimeout(animateComparableBars, 800);
                setTimeout(animateRiskItems, 1000);
                setTimeout(animateMapMarkers, 1200);
            }
            
            if (section.classList.contains('section-presentations')) {
                setTimeout(animateSlideChart, 500);
                setTimeout(animateSlideInsights, 1000);
                setTimeout(animateGenerationSteps, 800);
            }
            
            // Only trigger once
            sectionObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.3,
    rootMargin: '0px 0px -150px 0px'
});

// Observe all product sections
const productSections = document.querySelectorAll('.product-section');
productSections.forEach(section => {
    sectionObserver.observe(section);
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
// Brain Motif Hover Effect
// ===================================

const brainMotif = document.querySelector('.brain-motif');

if (brainMotif) {
    brainMotif.addEventListener('mouseenter', () => {
        const brain = brainMotif.querySelector('.mini-brain');
        brain.style.transform = 'scale(1.1) rotate(5deg)';
        brain.style.transition = 'transform 0.4s ease';
    });
    
    brainMotif.addEventListener('mouseleave', () => {
        const brain = brainMotif.querySelector('.mini-brain');
        brain.style.transform = 'scale(1) rotate(0deg)';
    });
}

// ===================================
// Smooth Scroll for Navigation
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
// Panel Hover Enhancements
// ===================================

uiPanels.forEach(panel => {
    panel.addEventListener('mouseenter', function() {
        this.style.zIndex = '100';
    });
    
    panel.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
    });
});

// ===================================
// File Item Click Simulation
// ===================================

const fileItems = document.querySelectorAll('.file-item');

fileItems.forEach(item => {
    item.addEventListener('click', function() {
        this.style.transition = 'all 0.2s ease';
        this.style.transform = 'scale(0.98)';
        
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
        
        const fileName = this.querySelector('.file-name').textContent;
        showNotification(`Opening ${fileName}...`, 'info');
    });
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

// Add focus styles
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
    console.log('✓ Context.ai Product Page Loaded');
    console.log('📊 UI Panels: Ready for showcase');
    console.log('🎬 Animations: Progressive reveal active');
    console.log('⚡ Interactions: Enhanced');
    
    // Performance logging
    if ('performance' in window) {
        const perfData = performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`⏱️  Page loaded in ${(pageLoadTime / 1000).toFixed(2)}s`);
    }
});

// ===================================
// Parallax Scroll Effect for Showcases
// ===================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    const showcases = document.querySelectorAll('.visual-showcase');
    showcases.forEach(showcase => {
        const rect = showcase.getBoundingClientRect();
        const scrollPercent = (window.innerHeight - rect.top) / window.innerHeight;
        
        if (scrollPercent > 0 && scrollPercent < 1) {
            showcase.style.transform = `translateY(${-scrollPercent * 20}px)`;
        }
    });
});

// ===================================
// Accessibility - ARIA Labels
// ===================================

// Add ARIA labels to buttons without them
document.querySelectorAll('button:not([aria-label])').forEach(button => {
    const text = button.textContent.trim();
    if (text) {
        button.setAttribute('aria-label', text);
    }
});

// Add role attributes to interactive panels
uiPanels.forEach(panel => {
    panel.setAttribute('role', 'region');
    panel.setAttribute('tabindex', '0');
});

console.log('✓ Context.ai: Product Page Ready - Intelligence, Speed, Clarity');