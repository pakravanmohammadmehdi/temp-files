// ========================================
// OPTIMIZED ANIMATIONS JAVASCRIPT
// Save this as: js/animations.js
// ========================================

(function() {
  'use strict';

  // ========================================
  // CONFIGURATION
  // ========================================
  const config = {
    enableScrollProgress: true,
    enableParallax: false, // Set to true to enable parallax
    enableCursorTrail: false, // Set to true for cursor trail
    enableAutoHideNav: false, // Set to true to auto-hide navbar on scroll
    observerThreshold: 0.1,
    observerRootMargin: '0px 0px -50px 0px'
  };

  // ========================================
  // LOADING ANIMATION
  // ========================================
  window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Remove loading spinner if present
    const loader = document.getElementById('loader');
    if (loader) {
      loader.style.opacity = '0';
      setTimeout(() => loader.remove(), 500);
    }
  });

  // ========================================
  // ENHANCED SCROLL REVEAL
  // ========================================
  const observerOptions = {
    threshold: config.observerThreshold,
    rootMargin: config.observerRootMargin
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        // Optionally unobserve after revealing for performance
        // revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all reveal elements
  function observeRevealElements() {
    const revealElements = document.querySelectorAll(
      '.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-stagger'
    );
    revealElements.forEach(el => {
      // Don't re-observe elements that are already revealed
      if (!el.classList.contains('in')) {
        revealObserver.observe(el);
      }
    });
  }

  // Initial observation
  observeRevealElements();

  // Allow re-scanning when new elements are added
  window.addEventListener('reobserveReveal', () => {
    setTimeout(observeRevealElements, 50);
  });

  // ========================================
  // SCROLL PROGRESS BAR
  // ========================================
  if (config.enableScrollProgress) {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(progressBar);

    const updateProgress = throttle(() => {
      const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = windowHeight > 0 ? (window.scrollY / windowHeight) : 0;
      progressBar.style.transform = `scaleX(${scrolled})`;
    }, 16);

    window.addEventListener('scroll', updateProgress, { passive: true });
  }

  // ========================================
  // PARALLAX EFFECT
  // ========================================
  if (config.enableParallax) {
    const parallaxElements = document.querySelectorAll('.parallax');
    
    if (parallaxElements.length > 0) {
      const updateParallax = throttle(() => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(el => {
          const speed = parseFloat(el.dataset.speed) || 0.5;
          const yPos = -(scrolled * speed);
          el.style.transform = `translateY(${yPos}px)`;
        });
      }, 16);

      window.addEventListener('scroll', updateParallax, { passive: true });
    }
  }

  // ========================================
  // ANIMATED COUNTER
  // ========================================
  function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        element.textContent = Math.floor(target);
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(current);
      }
    }, 16);
  }

  // Observe counters
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.count);
        if (!isNaN(target)) {
          animateCounter(entry.target, target);
          counterObserver.unobserve(entry.target);
        }
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.counter').forEach(el => {
    counterObserver.observe(el);
  });

  // ========================================
  // TYPING EFFECT
  // ========================================
  function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      }
    }
    
    type();
  }

  // Apply typing effect
  const typingObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const text = entry.target.dataset.type || entry.target.textContent;
        const speed = parseInt(entry.target.dataset.typeSpeed) || 100;
        typeWriter(entry.target, text, speed);
        typingObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.typing-effect').forEach(el => {
    typingObserver.observe(el);
  });

  // ========================================
  // TILT EFFECT ON MOUSE MOVE
  // ========================================
  function initTiltEffect() {
    const tiltElements = document.querySelectorAll('.tilt');

    tiltElements.forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * 10;
        const rotateY = ((centerX - x) / centerX) * 10;
        
        el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
      });

      el.addEventListener('mouseleave', () => {
        el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
      });
    });
  }

  initTiltEffect();

  // ========================================
  // RIPPLE EFFECT
  // ========================================
  function createRipple(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      background: rgba(255, 255, 255, 0.5);
      border-radius: 50%;
      transform: scale(0);
      animation: ripple-animation 0.6s ease-out;
      pointer-events: none;
    `;
    
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
  }

  // Add ripple animation CSS
  if (!document.getElementById('ripple-styles')) {
    const style = document.createElement('style');
    style.id = 'ripple-styles';
    style.textContent = `
      @keyframes ripple-animation {
        to {
          transform: scale(4);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
  }

  // Add ripple to existing elements
  document.querySelectorAll('.ripple').forEach(el => {
    el.addEventListener('click', createRipple);
  });

  // ========================================
  // PARTICLE BACKGROUND
  // ========================================
  function createParticles(count = 30) {
    const container = document.querySelector('.particles-bg');
    if (!container) return;
    
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.setAttribute('aria-hidden', 'true');
      
      const size = Math.random() * 5 + 2;
      const left = Math.random() * 100;
      const delay = Math.random() * 10;
      const duration = Math.random() * 10 + 10;
      
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${left}%`;
      particle.style.animationDelay = `${delay}s`;
      particle.style.animationDuration = `${duration}s`;
      
      container.appendChild(particle);
    }
  }

  if (document.querySelector('.particles-bg')) {
    createParticles(30);
  }

  // ========================================
  // SMOOTH MODAL ANIMATIONS
  // ========================================
  function enhanceModalAnimations() {
    const modal = document.getElementById('modal');
    if (!modal) return;

    // Ensure modal has proper flex display when shown
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          const isHidden = modal.classList.contains('hidden');
          if (!isHidden && !modal.classList.contains('flex')) {
            modal.classList.add('flex');
          }
        }
      });
    });

    observer.observe(modal, { attributes: true });
  }

  enhanceModalAnimations();

  // ========================================
  // CURSOR TRAIL EFFECT (Optional)
  // ========================================
  if (config.enableCursorTrail) {
    let lastX = 0;
    let lastY = 0;
    let isMoving = false;

    const createTrailDot = throttle((e) => {
      if (Math.abs(e.pageX - lastX) < 5 && Math.abs(e.pageY - lastY) < 5) return;
      
      lastX = e.pageX;
      lastY = e.pageY;

      const dot = document.createElement('div');
      dot.className = 'cursor-trail';
      dot.setAttribute('aria-hidden', 'true');
      dot.style.cssText = `
        position: absolute;
        width: 10px;
        height: 10px;
        background: rgba(56, 189, 248, 0.6);
        border-radius: 50%;
        pointer-events: none;
        left: ${e.pageX}px;
        top: ${e.pageY}px;
        transition: opacity 0.3s, transform 0.3s;
        z-index: 9999;
      `;
      document.body.appendChild(dot);

      setTimeout(() => {
        dot.style.opacity = '0';
        dot.style.transform = 'scale(0)';
        setTimeout(() => dot.remove(), 300);
      }, 100);
    }, 50);

    document.addEventListener('mousemove', createTrailDot);
  }

  // ========================================
  // AUTO-HIDE NAVIGATION ON SCROLL
  // ========================================
  if (config.enableAutoHideNav) {
    let lastScroll = 0;
    const nav = document.querySelector('nav');

    const handleNavScroll = throttle(() => {
      const currentScroll = window.pageYOffset;

      if (currentScroll > lastScroll && currentScroll > 100) {
        nav.style.transform = 'translateY(-100%)';
      } else {
        nav.style.transform = 'translateY(0)';
      }

      lastScroll = currentScroll;
    }, 100);

    window.addEventListener('scroll', handleNavScroll, { passive: true });
  }

  // ========================================
  // PERFORMANCE UTILITIES
  // ========================================
  function throttle(func, wait) {
    let timeout;
    let lastRan;
    
    return function executedFunction(...args) {
      if (!lastRan) {
        func.apply(this, args);
        lastRan = Date.now();
      } else {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
          if ((Date.now() - lastRan) >= wait) {
            func.apply(this, args);
            lastRan = Date.now();
          }
        }, wait - (Date.now() - lastRan));
      }
    };
  }

  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    };
  }

  // ========================================
  // ACCESSIBILITY
  // ========================================
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (prefersReducedMotion.matches) {
    // Immediately show all reveal elements
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
      el.classList.add('in');
      el.style.opacity = '1';
      el.style.transform = 'none';
    });

    // Disable complex animations
    document.body.classList.add('reduce-motion');
  }

  // Listen for changes in motion preference
  prefersReducedMotion.addEventListener('change', (e) => {
    if (e.matches) {
      document.body.classList.add('reduce-motion');
    } else {
      document.body.classList.remove('reduce-motion');
    }
  });

  // ========================================
  // CONSOLE MESSAGE
  // ========================================
  console.log(
    '%c👋 Thanks for checking out the code!',
    'font-size: 16px; font-weight: bold; color: #38bdf8;'
  );
  console.log(
    '%cThis portfolio was built with vanilla JavaScript and Tailwind CSS.',
    'font-size: 12px; color: #64748b;'
  );

  // ========================================
  // EXPORT FUNCTIONS
  // ========================================
  window.portfolioAnimations = {
    typeWriter,
    animateCounter,
    throttle,
    debounce,
    createRipple,
    config
  };

  console.log('✨ Animations loaded and optimized!');

})();