// Smooth scroll and navigation effects
document.addEventListener('DOMContentLoaded', function() {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // Smooth scroll for anchor links (skip links with data-modal or href="#")
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        // Skip links that have data-modal attribute or href="#"
        if (anchor.hasAttribute('data-modal') || anchor.getAttribute('href') === '#') {
            return;
        }
        
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            
            // Skip if href is just "#"
            if (href === '#') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Parallax effect for hero video
    const heroVideo = document.querySelector('.hero-video');
    if (heroVideo) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.5;
            if (scrolled < window.innerHeight) {
                heroVideo.style.transform = `translateY(${rate}px) scale(1.1)`;
            }
        });
    }

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Trigger counter animation for investment numbers
                if (entry.target.classList.contains('investment-item')) {
                    animateCounter(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observe sections for animation
    const sections = document.querySelectorAll('.section, .initiative-card, .investment-item');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(section);
    });

    // Animated counter function
    function animateCounter(item) {
        const numberElement = item.querySelector('.investment-number');
        if (!numberElement || numberElement.dataset.animated === 'true') return;
        
        const targetAttr = numberElement.getAttribute('data-target');
        if (!targetAttr) return;
        
        const target = parseInt(targetAttr);
        if (isNaN(target) || target <= 0) return;
        
        numberElement.dataset.animated = 'true';
        
        // Determine format from initial text
        const initialText = numberElement.textContent.trim();
        const hasDollar = initialText.includes('$');
        const hasK = initialText.includes('K');
        const hasM = initialText.includes('M');
        
        const prefix = hasDollar ? '$' : '';
        const suffix = hasK ? 'K' : (hasM ? 'M' : '');
        
        let current = 0;
        const increment = target / 60;
        const steps = 60;
        let stepCount = 0;
        
        const timer = setInterval(() => {
            stepCount++;
            current = (target / steps) * stepCount;
            
            if (stepCount >= steps || current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            const displayValue = Math.floor(current);
            
            if (suffix === 'K') {
                numberElement.textContent = prefix + displayValue + suffix;
            } else if (suffix === 'M') {
                numberElement.textContent = prefix + displayValue + suffix;
            } else {
                numberElement.textContent = displayValue;
            }
        }, 16);
    }

    // Mouse parallax effect for content images only (not initiative cards)
    const contentImages = document.querySelectorAll('.content-image');
    contentImages.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
        
        card.addEventListener('mouseleave', function() {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });

    // Text reveal animation on scroll
    const textElements = document.querySelectorAll('.section-title, .hero-title, .initiative-title');
    const textObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 1s ease-out';
            }
        });
    }, { threshold: 0.3 });

    textElements.forEach(element => {
        textObserver.observe(element);
    });

    // Mobile menu toggle
    const navMenu = document.querySelector('.nav-menu');
    const navToggle = document.createElement('button');
    navToggle.className = 'nav-toggle';
    navToggle.innerHTML = '☰';
    navToggle.style.cssText = `
        display: none;
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: var(--color-primary);
        z-index: 1001;
    `;
    
    if (window.innerWidth <= 768) {
        navToggle.style.display = 'block';
        document.querySelector('.nav-container').appendChild(navToggle);
        
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.innerHTML = navMenu.classList.contains('active') ? '✕' : '☰';
        });
    }

    window.addEventListener('resize', function() {
        if (window.innerWidth <= 768) {
            if (!document.querySelector('.nav-toggle')) {
                document.querySelector('.nav-container').appendChild(navToggle);
            }
            navToggle.style.display = 'block';
        } else {
            navToggle.style.display = 'none';
            navMenu.classList.remove('active');
            navToggle.innerHTML = '☰';
        }
    });

    // Smooth reveal for content on scroll
    const contentObserver = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });

    const contentItems = document.querySelectorAll('.content-text, .content-image');
    contentItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        contentObserver.observe(item);
    });

    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.hero-cta, .contact-button, .nav-cta');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                left: ${x}px;
                top: ${y}px;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            button.style.position = 'relative';
            button.style.overflow = 'hidden';
            button.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Add CSS for ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Modal functionality
    const modal = document.getElementById('mediaModal');
    const modalClose = document.querySelector('.modal-close');
    const modalOverlay = document.querySelector('.modal-overlay');
    const modalVideoContainer = document.getElementById('modalVideoContainer');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    let currentIframe = null;

    // Media content data
    const mediaContent = {
        'hero-video': {
            video: 'https://www.youtube.com/embed/UFRnqykfkSQ',
            title: 'Why Rivendell?',
            description: 'Discover the vision and mission behind The Rivendell Center, a haven of creativity, beauty, wisdom, and friendship in New York City.'
        },
        film1: {
            video: 'https://www.youtube.com/watch?v=VflffbP7DSI',
            title: 'Benjamin Rush: Episode 2',
            description: 'Episode 2 of the Benjamin Rush documentary series, exploring the life and legacy of the American Revolution\'s indispensable doctor.'
        },
        film2: {
            video: 'https://www.youtube.com/watch?v=7hzvWN1mf24',
            title: 'Benjamin Rush: Episode 1',
            description: 'Episode 1 of the Benjamin Rush documentary series, exploring the life and legacy of the American Revolution\'s indispensable doctor.'
        },
        film3: {
            video: 'https://www.youtube.com/watch?v=8vjus-nAXCk',
            title: 'Venice and the American Republic: Episode 2',
            description: 'Episode 2 exploring the connections between Venice and the American Republic, examining the historical and political influences that shaped America.'
        },
        lecture1: {
            video: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Replace with actual video URL
            title: 'Civic Renewal Discussion',
            description: 'A lively conversation about how Americans can contribute to the renewal of our civic and political life, featuring leading voices in education and public policy.'
        },
        lecture2: {
            video: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Replace with actual video URL
            title: 'Roman Political Ideals',
            description: 'Exploring the political and civic ideals of ancient Rome and their relevance to contemporary American democracy and civic engagement.'
        },
        lecture3: {
            video: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Replace with actual video URL
            title: 'American Republic Series',
            description: 'A series examining the ideals, institutions, and individuals who built Western civilization and the American republic.'
        },
        lincoln1: {
            video: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Replace with actual video URL
            title: 'Cooper Union Address',
            description: 'Revisiting Abraham Lincoln\'s historic 1860 speech at Cooper Union that won him the Republican nomination for president.'
        },
        lincoln2: {
            video: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Replace with actual video URL
            title: 'Gettysburg Address',
            description: 'Exploring the moral and religious ideals embedded in one of the greatest speeches in American history.'
        },
        lincoln3: {
            video: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Replace with actual video URL
            title: 'Western Oratory Series',
            description: 'Re-introducing young people to the great speeches of Western civilization, from Socrates to Churchill.'
        },
        hospitality1: {
            video: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Replace with actual video URL
            title: 'Evening Salon',
            description: 'An intimate gathering featuring thoughtful discussion, warm hospitality, and the pursuit of truth and beauty.'
        },
        hospitality2: {
            video: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Replace with actual video URL
            title: 'Book Discussion',
            description: 'Engaging conversations about literature, philosophy, and the great ideas that have shaped Western civilization.'
        },
        hospitality3: {
            video: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Replace with actual video URL
            title: 'Reception & Networking',
            description: 'Building relationships and community through warm hospitality and meaningful connections.'
        }
    };

    // Open modal
    function openModal(modalId) {
        const content = mediaContent[modalId];
        if (!content || !modal || !modalVideoContainer || !modalTitle || !modalDescription) {
            console.error('Modal elements or content not found');
            return;
        }
        
        // Hide error message and ensure video container is visible
        const videoError = document.getElementById('videoError');
        if (videoError) videoError.style.display = 'none';
        modalVideoContainer.style.display = 'block';
        
        // Clear the container completely - remove all children
        while (modalVideoContainer.firstChild) {
            modalVideoContainer.removeChild(modalVideoContainer.firstChild);
        }
        
        // Remove any existing iframe reference
        if (currentIframe) {
            currentIframe = null;
        }
        
        // Extract video ID from URL
        let videoId = null;
        if (content.video.includes('youtube.com/embed/')) {
            videoId = content.video.split('embed/')[1].split('?')[0].split('&')[0];
        } else if (content.video.includes('youtube.com/watch?v=')) {
            videoId = content.video.split('v=')[1].split('&')[0];
        } else if (content.video.includes('youtu.be/')) {
            videoId = content.video.split('youtu.be/')[1].split('?')[0].split('&')[0];
        }
        
        if (!videoId) {
            console.error('Could not extract video ID from:', content.video);
            if (videoError) {
                const errorLink = document.getElementById('videoErrorLink');
                if (errorLink) {
                    errorLink.href = content.video.includes('http') ? content.video : `https://www.youtube.com/watch?v=${content.video}`;
                }
                videoError.style.display = 'block';
                modalVideoContainer.style.display = 'none';
            }
            // Still show modal with error message
            modalTitle.textContent = content.title;
            modalDescription.textContent = content.description;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            return;
        }
        
        // Ensure video container is visible and error is hidden
        modalVideoContainer.style.display = 'block';
        
        // Construct proper YouTube embed URL with enablejsapi for better compatibility
        const embedUrl = `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&enablejsapi=1&origin=${window.location.origin}`;
        
        console.log('Opening modal with video ID:', videoId);
        console.log('Embed URL:', embedUrl);
        
        // Set title and description first
        modalTitle.textContent = content.title;
        modalDescription.textContent = content.description;
        
        // Show modal first (before setting src) - this is important for YouTube
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Create iframe with all necessary attributes
        const iframe = document.createElement('iframe');
        iframe.setAttribute('title', 'YouTube video player');
        iframe.setAttribute('frameborder', '0');
        iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
        iframe.setAttribute('allowfullscreen', '');
        iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        
        // Set inline styles for proper positioning
        iframe.style.position = 'absolute';
        iframe.style.top = '0';
        iframe.style.left = '0';
        iframe.style.width = '100%';
        iframe.style.height = '100%';
        iframe.style.border = 'none';
        
        // Append iframe to container first (without src)
        modalVideoContainer.appendChild(iframe);
        currentIframe = iframe;
        
        // Wait for modal to be fully visible, then set src
        // This ensures YouTube can properly initialize
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                iframe.setAttribute('src', embedUrl);
                console.log('Iframe src set to:', embedUrl);
            });
        });
        
        // Add load handler to verify iframe loaded
        iframe.addEventListener('load', function() {
            console.log('Iframe loaded successfully');
        });
        
        // Add error handler for iframe
        iframe.addEventListener('error', function() {
            console.error('Failed to load YouTube video');
            if (videoError) {
                const errorLink = document.getElementById('videoErrorLink');
                if (errorLink) {
                    errorLink.href = `https://www.youtube.com/watch?v=${videoId}`;
                }
                videoError.style.display = 'block';
                modalVideoContainer.style.display = 'none';
            }
        });
    }

    // Close modal
    function closeModal() {
        modal.classList.remove('active');
        
        // Clear the container completely to stop video playback
        while (modalVideoContainer.firstChild) {
            modalVideoContainer.removeChild(modalVideoContainer.firstChild);
        }
        
        // Hide error message
        const videoError = document.getElementById('videoError');
        if (videoError) videoError.style.display = 'none';
        
        // Remove iframe reference
        currentIframe = null;
        
        document.body.style.overflow = '';
    }

    // Event listeners for thumbnails
    document.querySelectorAll('.media-thumb').forEach(thumb => {
        thumb.addEventListener('click', function() {
            const modalId = this.getAttribute('data-modal');
            if (modalId) {
                openModal(modalId);
            }
        });
    });

    // Event listener for hero CTA button and any link with data-modal
    document.querySelectorAll('a[data-modal]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const modalId = this.getAttribute('data-modal');
            if (modalId) {
                openModal(modalId);
            }
        });
    });

    // Close modal events
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }

    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
});
