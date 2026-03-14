/*
    ============================================
    PRADEEP KUMAR | 3D ARTIST PORTFOLIO
    JavaScript - Interactivity & Dynamic Content
    ============================================
    This file handles:
    - Portfolio item generation
    - Modal window functionality
    - Video embed system
    - Navigation interactions
    - Scroll animations
    - Particle effects
    ============================================
*/

// ============================================
// ENHANCED TOUCH & MOBILE SUPPORT
// ============================================

let touchStartX = 0;
let touchEndX = 0;

function handleGesture() {
    if (touchEndX < touchStartX - 50) {
        // Swiped left - next project
        showNextProject();
    } else if (touchEndX > touchStartX + 50) {
        // Swiped right - previous project
        showPreviousProject();
    }
}

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, false);

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const modal = document.getElementById('projectModal');
    if (modal.classList.contains('active')) {
        handleGesture();
    }
}, false);

const portfolioProjects = [
    {
        id: 1,
        title: "Luxury Watch Rendering",
        category: "Product Visualization",
        software: "Blender, Cycles Renderer",
        description: "A high-end luxury watch rendered with photorealistic materials and complex lighting setup. This piece showcases advanced material creation and lighting techniques.",
        image: "images/project1.jpg"
    },
    {
        id: 2,
        title: "Game Character Asset",
        category: "Game Assets",
        software: "Blender, Substance Painter",
        description: "Fully modeled and textured game-ready character asset. Optimized for real-time rendering with PBR materials and clean topology.",
        image: "images/project2.jpg"
    },
    {
        id: 3,
        title: "Architectural Visualization",
        category: "Product Visualization",
        software: "Blender, V-Ray",
        description: "Modern architectural interior visualization showcasing advanced lighting, materials, and environmental design.",
        image: "images/project3.jpg"
    },
    {
        id: 4,
        title: "Sci-Fi Robot Design",
        category: "Character Design",
        software: "Blender, Substance Painter",
        description: "Conceptual sci-fi robot with intricate mechanical details and sleek futuristic design.",
        image: "images/project4.jpg"
    },
    {
        id: 5,
        title: "Product Showcase - Headphones",
        category: "Product Visualization",
        software: "Blender, Eevee",
        description: "Professional product rendering for e-commerce. Features multiple angles and realistic material representation.",
        image: "images/project5.jpg"
    },
    {
        id: 6,
        title: "Environmental 3D Scene",
        category: "Environment Design",
        software: "Blender",
        description: "Detailed environmental asset pack including trees, rocks, and vegetation for game development.",
        image: "images/project6.jpg"
    }
];

// ============================================
// DATA: Video Showcase
// ============================================

const videos = [
    {
        id: 1,
        title: "Premiere Pro Tutorial - Video Editing Masterclass",
        description: "Complete guide to video editing techniques in Adobe Premiere Pro.",
        videoId: "L_sa14j6QJs"
    },
    {
        id: 2,
        title: "Premiere Pro Tutorial - Advanced Effects",
        description: "Learn advanced effects and transitions in Premiere Pro.",
        videoId: "8jZJkE3NDAE"
    },
    {
        id: 3,
        title: "Premiere Pro Tutorial - Color Grading",
        description: "Professional color grading techniques for cinematic results.",
        videoId: "a9ljuESVoJo"
    },
    {
        id: 4,
        title: "After Effects Tutorial - Motion Graphics",
        description: "Create stunning motion graphics and animations in After Effects.",
        videoId: "PhtMz88JbGA"
    },
    {
        id: 5,
        title: "After Effects Tutorial - Visual Effects",
        description: "Professional visual effects techniques and workflows.",
        videoId: "Liyt4wzyR-U"
    },
    {
        id: 6,
        title: "Blender Tutorial - 3D Modeling Fundamentals",
        description: "Learn essential 3D modeling techniques in Blender.",
        videoId: "_pFGs6dBplM"
    },
    {
        id: 7,
        title: "Blender Tutorial - Rendering & Materials",
        description: "Master rendering and material creation in Blender.",
        videoId: "K_0Cm_aZyEc"
    },
    {
        id: 8,
        title: "Blender Tutorial - Character Modeling",
        description: "Complete character modeling workflow in Blender.",
        videoId: "xIqRKbnbaBY"
    },
    {
        id: 9,
        title: "Blender Tutorial - Animation Rigging",
        description: "Professional rigging and animation techniques.",
        videoId: "eQX7ARCItK4"
    },
    {
        id: 10,
        title: "Blender Tutorial - Lighting & Composition",
        description: "Advanced lighting and composition for photorealistic renders.",
        videoId: "PBsNlPXYoN8"
    },
    {
        id: 11,
        title: "Blender Tutorial - Particle Systems & VFX",
        description: "Create realistic particle effects and simulations.",
        videoId: "3gUoqoQyNTE"
    }
];

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Optimize for mobile/touch devices
    if (isTouchDevice()) {
        document.body.classList.add('touch-device');
    }
    
    initializePortfolio();
    initializeVideos();
    initializeModal();
    initializeNavigation();
    initializeScrollAnimations();
    generateParticles();
    
    // Add viewport height for mobile
    window.addEventListener('resize', updateViewportHeight);
    updateViewportHeight();
});

// ============================================
// TOUCH DEVICE DETECTION
// ============================================

function isTouchDevice() {
    return (('ontouchstart' in window) ||
            (navigator.maxTouchPoints > 0) ||
            (navigator.msMaxTouchPoints > 0));
}

function updateViewportHeight() {
    // Fix mobile viewport height issue
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}

// ============================================
// PORTFOLIO GENERATION & MODAL
// ============================================

function initializePortfolio() {
    const portfolioGrid = document.getElementById('portfolioGrid');
    
    portfolioProjects.forEach((project, index) => {
        const projectElement = createPortfolioItem(project, index);
        portfolioGrid.appendChild(projectElement);
    });
}

function createPortfolioItem(project, index) {
    const item = document.createElement('div');
    item.className = 'portfolio-item';
    item.style.animationDelay = `${index * 0.1}s`;
    
    const imageUrl = project.image;
    
    item.innerHTML = `
        <img 
            src="${imageUrl}" 
            alt="${project.title}" 
            class="portfolio-image" 
            loading="lazy"
            onerror="this.src='https://via.placeholder.com/280x280?text=${encodeURIComponent(project.title)}'"
        >
        <div class="portfolio-info">
            <h3 class="portfolio-title">${project.title}</h3>
            <p class="portfolio-software">${project.software}</p>
            <p class="portfolio-description">${project.description}</p>
        </div>
    `;
    
    item.addEventListener('click', () => openProjectModal(project));
    
    // Add touch ripple effect
    item.addEventListener('touchstart', (e) => {
        item.style.opacity = '0.8';
    });
    
    item.addEventListener('touchend', (e) => {
        item.style.opacity = '1';
    });
    
    return item;
}

// ============================================
// MODAL FUNCTIONALITY
// ============================================

let currentProjectIndex = 0;

function initializeModal() {
    const modal = document.getElementById('projectModal');
    const closeBtn = document.getElementById('modalClose');
    const prevBtn = document.getElementById('modalPrev');
    const nextBtn = document.getElementById('modalNext');
    
    closeBtn.addEventListener('click', closeProjectModal);
    prevBtn.addEventListener('click', showPreviousProject);
    nextBtn.addEventListener('click', showNextProject);
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeProjectModal();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(event) {
        if (!modal.classList.contains('active')) return;
        
        if (event.key === 'ArrowLeft') showPreviousProject();
        if (event.key === 'ArrowRight') showNextProject();
        if (event.key === 'Escape') closeProjectModal();
    });
}

function openProjectModal(project) {
    currentProjectIndex = portfolioProjects.findIndex(p => p.id === project.id);
    displayProjectModal();
}

function displayProjectModal() {
    const project = portfolioProjects[currentProjectIndex];
    const modal = document.getElementById('projectModal');
    
    document.getElementById('modalImage').src = project.image;
    document.getElementById('modalImage').onerror = function() {
        this.src = 'https://via.placeholder.com/900x600?text=' + project.title;
    };
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalCategory').textContent = project.category;
    document.getElementById('modalDescription').textContent = project.description;
    document.getElementById('modalSoftware').textContent = project.software;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function showPreviousProject() {
    currentProjectIndex = (currentProjectIndex - 1 + portfolioProjects.length) % portfolioProjects.length;
    displayProjectModal();
}

function showNextProject() {
    currentProjectIndex = (currentProjectIndex + 1) % portfolioProjects.length;
    displayProjectModal();
}

// ============================================
// VIDEO GENERATION
// ============================================

let ytPlayers = [];
let currentPlayingPlayer = null;

function initializeVideos() {
    const videosGrid = document.getElementById('videosGrid');
    
    videos.forEach((video, index) => {
        const videoCard = createVideoCard(video, index);
        videosGrid.appendChild(videoCard);
    });
}

function createVideoCard(video, index) {
    const card = document.createElement('div');
    card.className = 'video-card';
    card.style.animationDelay = `${index * 0.1}s`;
    
    const playerId = `video-player-${index}`;
    
    card.innerHTML = `
        <div class="video-container">
            <div id="${playerId}"></div>
        </div>
        <div class="video-info">
            <h3 class="video-title">${video.title}</h3>
            <p class="video-description">${video.description}</p>
        </div>
    `;
    
    return card;
}

// ============================================
// YOUTUBE API INITIALIZATION
// ============================================

function onYouTubeIframeAPIReady() {
    const videosGrid = document.getElementById('videosGrid');
    const videoContainers = videosGrid.querySelectorAll('.video-container > div');
    
    videoContainers.forEach((container, index) => {
        const playerId = container.id;
        const videoId = videos[index].videoId;
        
        const player = new YT.Player(playerId, {
            height: '100%',
            width: '100%',
            videoId: videoId,
            events: {
                'onStateChange': onPlayerStateChange,
                'onReady': onPlayerReady
            },
            playerVars: {
                'autoplay': 0,
                'controls': 1,
                'modestbranding': 1,
                'rel': 0
            }
        });
        
        ytPlayers.push({
            player: player,
            id: playerId,
            videoId: videoId
        });
    });
}

function onPlayerReady(event) {
    // Player is ready
    event.target.index = ytPlayers.findIndex(p => p.player === event.target);
}

function onPlayerStateChange(event) {
    // 0 = UNSTARTED
    // 1 = PLAYING
    // 2 = PAUSED
    // 3 = BUFFERING
    // 5 = VIDEO CUED
    
    if (event.data === YT.PlayerState.PLAYING) {
        // When a video starts playing, pause all others
        pauseAllOtherPlayers(event.target);
    }
}

function pauseAllOtherPlayers(activePlayer) {
    ytPlayers.forEach((playerObj) => {
        if (playerObj.player !== activePlayer) {
            playerObj.player.pauseVideo();
        }
    });
    
    currentPlayingPlayer = activePlayer;
}

// ============================================
// NAVIGATION & HAMBURGER MENU
// ============================================

function initializeNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Hamburger menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Add haptic feedback on mobile if available
        if (navigator.vibrate) {
            navigator.vibrate(10);
        }
    });
    
    // Close menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Add smooth scroll
            const target = link.getAttribute('href');
            if (target) {
                const element = document.querySelector(target);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
    
    // Close menu when scrolling
    document.addEventListener('scroll', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-container')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

function initializeScrollAnimations() {
    // Add Intersection Observer for fade-in on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add fadeIn animation class
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Add a subtle scale animation
                entry.target.style.animation = 'scaleInUp 0.6s ease-out forwards';
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe portfolio items and video cards
    const animatedElements = document.querySelectorAll('.portfolio-item, .video-card, .skill-item, .contact-link');
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// ============================================
// PARALLAX SCROLL EFFECT
// ============================================

function handleParallax() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-particles');
    
    parallaxElements.forEach(el => {
        el.style.transform = `translateY(${scrolled * 0.5}px)`;
    });
}

window.addEventListener('scroll', handleParallax);

// ============================================
// PARTICLE BACKGROUND ANIMATION
// ============================================

function generateParticles() {
    const particlesContainer = document.getElementById('particles');
    const isMobile = window.innerWidth <= 768;
    const particleCount = isMobile ? 30 : 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 4 + 1;
        const duration = Math.random() * 3 + 2;
        
        particle.style.position = 'absolute';
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.background = `rgba(0, 224, 255, ${Math.random() * 0.6 + 0.1})`;
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${duration}s infinite ease-in-out`;
        particle.style.animationDelay = Math.random() * 2 + 's';
        particle.style.boxShadow = `0 0 ${size * 2}px rgba(131, 56, 236, 0.5)`;
        
        particlesContainer.appendChild(particle);
    }
    
    // Add CSS animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% {
                transform: translateY(0px) translateX(0px);
                opacity: 0;
                filter: blur(0px);
            }
            50% {
                opacity: 0.7;
                filter: blur(1px);
            }
            100% {
                transform: translateY(-150px) translateX(50px);
                opacity: 0;
            }
        }
        
        @keyframes scaleInUp {
            from {
                opacity: 0;
                transform: translateY(20px) scale(0.9);
            }
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// UTILITY: Smooth Scroll Polyfill for older browsers
// ============================================

function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// ============================================
// PERFORMANCE: Lazy Loading Images
// ============================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    // You can apply data-src to images for lazy loading if needed
    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}
