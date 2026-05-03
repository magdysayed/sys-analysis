// ============================================
// SMARTFIT - INTERACTIVE SCRIPTS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initCharts();
    initScrollReveal();
    initNavbarScroll();
});

// ============================================
// CHARTS
// ============================================

function initCharts() {
    const chartColors = {
        primary: '#6366f1',
        secondary: '#8b5cf6',
        accent: '#ec4899',
        success: '#10b981',
        warning: '#f59e0b',
        info: '#3b82f6'
    };

    const commonOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                labels: {
                    color: '#94a3b8',
                    font: { family: "'Plus Jakarta Sans', sans-serif", size: 11 }
                }
            }
        }
    };

    // Frequency Chart
    const freqCtx = document.getElementById('freqChart');
    if (freqCtx) {
        new Chart(freqCtx, {
            type: 'doughnut',
            data: {
                labels: ['Weekly', 'Monthly', 'Quarterly', 'Rarely'],
                datasets: [{
                    data: [5, 44.1, 37.3, 13.6],
                    backgroundColor: [chartColors.primary, chartColors.secondary, chartColors.accent, chartColors.success],
                    borderWidth: 0,
                    hoverOffset: 8
                }]
            },
            options: {
                ...commonOptions,
                cutout: '70%',
                plugins: {
                    legend: {
                        position: 'right',
                        labels: { boxWidth: 12, padding: 15, color: '#94a3b8' }
                    }
                }
            }
        });
    }

    // Features Chart
    const featCtx = document.getElementById('featChart');
    if (featCtx) {
        new Chart(featCtx, {
            type: 'bar',
            data: {
                labels: ['Style AI', 'Virtual Try-On', 'Visual Search', 'Smart Cart'],
                datasets: [{
                    data: [69.5, 67.8, 55.9, 57.6],
                    backgroundColor: [
                        'rgba(99, 102, 241, 0.8)',
                        'rgba(139, 92, 246, 0.8)',
                        'rgba(236, 72, 153, 0.8)',
                        'rgba(16, 185, 129, 0.8)'
                    ],
                    borderRadius: 6,
                    borderSkipped: false
                }]
            },
            options: {
                ...commonOptions,
                plugins: { legend: { display: false } },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 80,
                        ticks: { color: '#64748b', callback: v => v + '%' },
                        grid: { color: 'rgba(255,255,255,0.03)' }
                    },
                    x: {
                        ticks: { color: '#64748b' },
                        grid: { display: false }
                    }
                }
            }
        });
    }

    // Pain Points Chart
    const painCtx = document.getElementById('painChart');
    if (painCtx) {
        new Chart(painCtx, {
            type: 'bar',
            data: {
                labels: ['Wrong Size', 'No Guidance', 'Poor Photos', 'Slow Delivery', 'Returns'],
                datasets: [{
                    data: [55.9, 54.2, 50.8, 35.6, 28.8],
                    backgroundColor: 'rgba(245, 158, 11, 0.8)',
                    borderRadius: 6
                }]
            },
            options: {
                ...commonOptions,
                indexAxis: 'y',
                plugins: { legend: { display: false } },
                scales: {
                    x: {
                        beginAtZero: true,
                        max: 60,
                        ticks: { color: '#64748b', callback: v => v + '%' },
                        grid: { color: 'rgba(255,255,255,0.03)' }
                    },
                    y: {
                        ticks: { color: '#94a3b8' },
                        grid: { display: false }
                    }
                }
            }
        });
    }

    // Readiness Chart
    const readyCtx = document.getElementById('readyChart');
    if (readyCtx) {
        new Chart(readyCtx, {
            type: 'pie',
            data: {
                labels: ['Willing', 'Neutral', 'Unwilling'],
                datasets: [{
                    data: [45.8, 50.8, 3.4],
                    backgroundColor: [chartColors.success, chartColors.warning, chartColors.danger],
                    borderWidth: 0
                }]
            },
            options: {
                ...commonOptions,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { boxWidth: 12, padding: 15, color: '#94a3b8' }
                    }
                }
            }
        });
    }
}

// ============================================
// SCROLL REVEAL
// ============================================

function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.glass-card, .feasibility-card, .tech-card, .test-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ============================================
// NAVBAR SCROLL
// ============================================

function initNavbarScroll() {
    let lastScroll = 0;
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        } else {
            navbar.style.background = 'rgba(15, 23, 42, 0.8)';
        }

        lastScroll = currentScroll;
    });
}

// ============================================
// TAB SWITCHING - FIXED VERSION
// ============================================

function switchDfd(tab) {
    // Use currentTarget to get the button, not the text inside it
    const clickedBtn = event.currentTarget;

    document.querySelectorAll('.dfd-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.dfd-content').forEach(c => c.classList.remove('active'));

    clickedBtn.classList.add('active');
    document.getElementById('dfd-' + tab).classList.add('active');
}

function switchProto(tab) {
    // Use currentTarget to get the button, not the text inside it
    const clickedBtn = event.currentTarget;

    document.querySelectorAll('.proto-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.proto-content').forEach(c => c.classList.remove('active'));

    clickedBtn.classList.add('active');
    document.getElementById('proto-' + tab).classList.add('active');
}

// ============================================
// MOBILE MENU - IMPROVED VERSION
// ============================================

function toggleMenu() {
    const nav = document.querySelector('.nav-links');
    const toggle = document.querySelector('.nav-toggle');

    if (nav.classList.contains('active')) {
        nav.classList.remove('active');
        toggle.classList.remove('active');
    } else {
        nav.classList.add('active');
        toggle.classList.add('active');
    }
}

// Close menu when clicking outside
document.addEventListener('click', function(event) {
    const nav = document.querySelector('.nav-links');
    const toggle = document.querySelector('.nav-toggle');
    const navbar = document.querySelector('.navbar');

    if (nav.classList.contains('active') && !navbar.contains(event.target)) {
        nav.classList.remove('active');
        toggle.classList.remove('active');
    }
});

// Close menu when clicking a link
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        const nav = document.querySelector('.nav-links');
        const toggle = document.querySelector('.nav-toggle');
        nav.classList.remove('active');
        toggle.classList.remove('active');
    });
});