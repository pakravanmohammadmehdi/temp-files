// ========================================
// MAIN.JS - Fixed and Optimized
// ========================================

// --------- INITIALIZE WITH CONFIG ---------
if (typeof siteConfig !== 'undefined') {
  document.title = `${siteConfig.name} – ${siteConfig.title}`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.content = siteConfig.tagline;
}

// --------- YEAR ---------
document.getElementById('year').textContent = new Date().getFullYear();

// --------- SMOOTH SCROLL ---------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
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

// --------- FALLBACK IMAGE SVG (Fixed encoding) ---------
const FALLBACK_IMAGE = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' x2='1'%3E%3Cstop offset='0%25' stop-color='%23e2e8f0'/%3E%3Cstop offset='100%25' stop-color='%23cbd5e1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23g)'/%3E%3Cg fill='%2364748b' font-family='Inter, Arial, sans-serif' font-size='18' text-anchor='middle'%3E%3Ctext x='200' y='150'%3EImage not available%3C/text%3E%3C/g%3E%3C/svg%3E`;

// --------- RENDER PROJECT CARDS WITH STAGGER ANIMATION ---------
function renderProjects(type = 'all') {
  const grid = document.getElementById('projectsGrid');
  if (!grid) {
    console.error('Projects grid element not found');
    return;
  }
  
  grid.innerHTML = '';
  const list = type === 'all' ? projects : projects.filter(p => p.typology === type);
  
  if (!list.length) {
    grid.innerHTML = '<p class="text-slate-500">No projects yet for this filter.</p>';
    return;
  }
  
  list.forEach((p, index) => {
    const card = document.createElement('article');
    card.className = 'group rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900 shadow-soft card-hover shine-effect zoom-on-hover';
    
    // Set initial state for stagger animation
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    
    const isPriority = index < 2; // prioritize first few images
    card.innerHTML = `
      <button class="text-left w-full" data-id="${p.id}">
        <div class="aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
          <img 
            src="${p.thumb}" 
            alt="${p.title}" 
            class="h-full w-full object-cover transition-transform duration-500" 
            ${isPriority ? 'fetchpriority="high" loading="eager"' : 'loading="lazy" fetchpriority="low"'}
            decoding="async"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}'" 
          />
        </div>
        <div class="p-4">
          <h3 class="font-semibold group-hover:text-sky-600 transition-colors">${p.title}</h3>
          <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">${p.location} · ${p.year}</p>
          <div class="mt-2 flex flex-wrap gap-2">
            ${p.tags.map(t => `<span class='text-xs rounded-lg border border-slate-200 dark:border-slate-700 px-2 py-0.5 transition-colors hover:bg-sky-50 dark:hover:bg-sky-900'>${t}</span>`).join('')}
          </div>
          <p class="mt-3 text-sm text-slate-700 dark:text-slate-300 line-clamp-3">${p.summary}</p>
        </div>
      </button>
    `;
    grid.appendChild(card);
    
    // Stagger animation with requestAnimationFrame for smooth timing
    requestAnimationFrame(() => {
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, index * 100);
    });
  });
  
  bindCardClicks();
  
  // Dispatch event for animations.js (if needed)
  window.dispatchEvent(new Event('projectsRendered'));
}

// --------- FILTER EVENT LISTENER + URL PERSISTENCE ---------
const filter = document.getElementById('filter');
filter?.addEventListener('change', (e) => {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  
  // Add fade out animation
  grid.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
  grid.style.opacity = '0';
  grid.style.transform = 'translateY(20px)';
  
  setTimeout(() => {
    const value = e.target.value;
    renderProjects(value);
    // Update URL query param without reload
    const url = new URL(location.href);
    if (value && value !== 'all') url.searchParams.set('type', value); else url.searchParams.delete('type');
    history.replaceState({}, '', url.toString());
    // Fade in happens automatically via card animations
    requestAnimationFrame(() => {
      grid.style.opacity = '1';
      grid.style.transform = 'translateY(0)';
    });
  }, 300);
});

function bindCardClicks() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  grid.querySelectorAll('button[data-id]')?.forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.id));
  });
}

// --------- MODAL WITH ENHANCED ANIMATIONS ---------
function openModal(id) {
  const p = projects.find(x => x.id === id);
  if (!p) return;
  
  const modal = document.getElementById('modal');
  const content = document.getElementById('modalContent');
  modalPrevFocus = document.activeElement;
  
  // Build modal content
  content.innerHTML = `
    <div class="p-2 md:p-4">
      <div class="sticky top-0 z-10 -mx-2 md:-mx-4 px-2 md:px-4 py-3 rounded-t-2xl bg-white/85 dark:bg-slate-900/80 backdrop-blur border-b border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between">
        <div>
          <h3 class="text-xl md:text-2xl font-bold">${p.title}</h3>
          <div class="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
            <span class="inline-flex items-center rounded-full border border-slate-200 dark:border-slate-700 px-2 py-0.5">${p.location}</span>
            <span class="inline-flex items-center rounded-full border border-slate-200 dark:border-slate-700 px-2 py-0.5">${p.year}</span>
            <span class="inline-flex items-center rounded-full border border-slate-200 dark:border-slate-700 px-2 py-0.5 capitalize">${p.typology}</span>
          </div>
        </div>
        <div class="no-print flex items-center gap-2">
          ${p.pdf ? `<a href="${p.pdf}" download class="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs hover:bg-slate-50 dark:hover:bg-slate-800">Download</a>` : ''}
          <button id="shareBtn" class="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs hover:bg-slate-50 dark:hover:bg-slate-800">Share</button>
        </div>
      </div>

      <p class="mt-4 text-slate-700 dark:text-slate-300">${p.summary || ''}</p>
      ${p.roles ? `<ul class="mt-3 text-sm list-disc list-inside">${p.roles.map(r => `<li>${r}</li>`).join('')}</ul>` : ''}
      ${p.software ? `<p class="mt-3 text-xs text-slate-500"><strong>Software:</strong> ${p.software.join(', ')}</p>` : ''}
      ${p.scale ? `<p class="text-xs text-slate-500"><strong>Scale:</strong> ${p.scale}</p>` : ''}

      <div class="relative mt-6">
        <button id="prevBtn" class="no-print absolute left-2 top-1/2 -translate-y-1/2 z-10 rounded-full border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-900/80 px-3 py-2 shadow-soft hover:bg-white dark:hover:bg-slate-800 transition-colors">‹</button>
        <button id="nextBtn" class="no-print absolute right-2 top-1/2 -translate-y-1/2 z-10 rounded-full border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-900/80 px-3 py-2 shadow-soft hover:bg-white dark:hover:bg-slate-800 transition-colors">›</button>

        <div id="carouselTrack" class="flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth">
          ${(p.images || []).map(img => {
            const obj = typeof img === 'string' ? { src: img, caption: '' } : img;
            return `
            <div class='shrink-0 w-full snap-center md:w-[800px]'>
              <img 
                src='${obj.src}' 
                alt='${obj.caption || p.title}' 
                class='w-full h-auto rounded-xl border border-slate-200 dark:border-slate-800 img-zoomable cursor-pointer' 
                loading='lazy' 
                decoding='async'
                sizes='(min-width: 768px) 800px, 100vw'
                onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}'"
              />
              ${obj.caption ? `<div class="mt-2 text-xs text-slate-500 text-center">${obj.caption}</div>` : ''}
            </div>`;
          }).join('')}
        </div>

        <div id="pagerDots" class="mt-4 flex justify-center gap-2"></div>
      </div>

      ${(p.images || []).length > 1 ? `
      <div id="thumbs" class="mt-4 grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 gap-2">
        ${(p.images || []).map((src, i) => `
          <button class='thumb-btn group border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400' data-index='${i}'>
            <img src='${src}' alt='${p.title} thumbnail ${i+1}' class='block w-full h-full object-cover opacity-80 group-[.active]:opacity-100' loading='lazy' decoding='async' />
          </button>
        `).join('')}
      </div>` : ''}

      <div class="mt-2 text-xs text-slate-500 text-center">
        ${(p.images || []).length} image${(p.images || []).length !== 1 ? 's' : ''} — drag/scroll or use arrows · click image to zoom
      </div>
    </div>
  `;

  // Carousel controls
  const track = content.querySelector('#carouselTrack');
  const prev = content.querySelector('#prevBtn');
  const next = content.querySelector('#nextBtn');
  const dots = content.querySelector('#pagerDots');
  const thumbs = content.querySelectorAll('#thumbs .thumb-btn');
  const totalSlides = (p.images || []).length;

  function updateButtons() {
    if (!track || !prev || !next) return;
    const max = track.scrollWidth - track.clientWidth - 5;
    prev.disabled = track.scrollLeft <= 0;
    next.disabled = track.scrollLeft >= max;
    prev.classList.toggle('opacity-50', prev.disabled);
    next.classList.toggle('opacity-50', next.disabled);
  }

  function slideBy(dir) {
    if (!track) return;
    const amount = track.clientWidth;
    track.scrollBy({ left: dir * amount, behavior: 'smooth' });
    setTimeout(updateButtons, 300);
  }

  prev?.addEventListener('click', () => slideBy(-1));
  next?.addEventListener('click', () => slideBy(1));
  track?.addEventListener('scroll', updateButtons);
  
  // Build dots
  if (dots && totalSlides > 1) {
    dots.innerHTML = Array.from({ length: totalSlides }).map((_, i) => `
      <button class='dot w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700 aria-[current=true]:bg-sky-500' aria-label='Go to slide ${i+1}' data-index='${i}'></button>
    `).join('');
    dots.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-index]');
      if (!btn || !track) return;
      const index = parseInt(btn.dataset.index);
      const offset = index * (track.clientWidth + 12); // approx gap
      track.scrollTo({ left: offset, behavior: 'smooth' });
    });
  }

  // Thumbnails click
  if (thumbs && thumbs.length) {
    thumbs.forEach(btn => btn.addEventListener('click', () => {
      const index = parseInt(btn.dataset.index);
      const offset = index * (track.clientWidth + 12);
      track.scrollTo({ left: offset, behavior: 'smooth' });
    }));
  }

  // Sync active dot/thumb on scroll
  function syncIndicators() {
    if (!track) return;
    const index = Math.round(track.scrollLeft / (track.clientWidth + 12));
    dots?.querySelectorAll('.dot').forEach((d, i) => d.setAttribute('aria-current', i === index ? 'true' : 'false'));
    content.querySelectorAll('#thumbs .thumb-btn').forEach((b, i) => b.classList.toggle('active', i === index));
  }
  track?.addEventListener('scroll', () => {
    updateButtons();
    syncIndicators();
  }, { passive: true });
  setTimeout(syncIndicators, 50);

  // Share button
  const shareBtn = content.querySelector('#shareBtn');
  shareBtn?.addEventListener('click', async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: p.title, text: p.summary || p.title, url: location.href });
      } catch (_) {}
    } else {
      try {
        await navigator.clipboard.writeText(location.href);
        shareBtn.textContent = 'Copied!';
        setTimeout(() => shareBtn.textContent = 'Share', 1500);
      } catch (_) {}
    }
  });
  
  // Show modal
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  // Focus trap: focus close button initially
  const focusables = () => content.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  const firstFocus = content.querySelector('#closeModal') || focusables()[0];
  firstFocus?.focus();
  
  function handleTabTrap(e) {
    if (e.key !== 'Tab') return;
    const nodes = Array.from(focusables());
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  modalTabHandler = handleTabTrap;
  modal.addEventListener('keydown', modalTabHandler);
  
  // Initialize features
  setTimeout(() => {
    updateButtons();
    enableModalImageZoom();
    initModalImageKeyboardNav();
  }, 100);
  
  // Track with analytics if available
  if (typeof gtag === 'function') {
    gtag('event', 'view_project', {
      'project_id': id,
      'project_title': p.title
    });
  }
}

function closeModal() {
  const modal = document.getElementById('modal');
  modal.classList.add('closing');
  
  setTimeout(() => {
    modal.classList.remove('closing', 'flex');
    modal.classList.add('hidden');
    // restore focus and cleanup
    modalPrevFocus?.focus?.();
    if (modalTabHandler) modal.removeEventListener('keydown', modalTabHandler);
    modalTabHandler = null;
    modalPrevFocus = null;
  }, 300);
}

// --------- MODAL EVENT LISTENERS ---------
document.getElementById('closeModal')?.addEventListener('click', (e) => {
  e.stopPropagation();
  closeModal();
});

document.getElementById('modal')?.addEventListener('click', (e) => {
  // Close only if clicking the backdrop
  if (e.target.id === 'modal') {
    closeModal();
  }
});

document.addEventListener('keydown', (e) => {
  const modal = document.getElementById('modal');
  if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
    closeModal();
  }
});

// --------- ENABLE ZOOM ON MODAL IMAGES ---------
function enableModalImageZoom() {
  const content = document.getElementById('modalContent');
  if (!content) return;
  
  content.querySelectorAll('.img-zoomable').forEach(img => {
    img.addEventListener('click', function() {
      const isZoomed = this.classList.toggle('zoomed');
      this.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
      
      if (isZoomed) {
        this.style.transform = 'scale(1.5)';
        this.style.cursor = 'zoom-out';
      } else {
        this.style.transform = 'scale(1)';
        this.style.cursor = 'zoom-in';
      }
    });
  });
}

// --------- KEYBOARD NAV FOR MODAL IMAGES ---------
let modalKeyHandler = null;
let modalPrevFocus = null;
let modalTabHandler = null;

function initModalImageKeyboardNav() {
  const content = document.getElementById('modalContent');
  if (!content) return;
  
  const track = content.querySelector('#carouselTrack');
  if (!track) return;

  // Remove previous handler if exists
  if (modalKeyHandler) {
    document.removeEventListener('keydown', modalKeyHandler);
  }

  modalKeyHandler = (e) => {
    const modal = document.getElementById('modal');
    if (modal?.classList.contains('hidden')) return;

    if (e.key === 'ArrowRight') {
      track.scrollBy({ left: track.clientWidth, behavior: 'smooth' });
    } else if (e.key === 'ArrowLeft') {
      track.scrollBy({ left: -track.clientWidth, behavior: 'smooth' });
    }
  };

  document.addEventListener('keydown', modalKeyHandler);
}

// --------- LOADING STATE ---------
function initializeApp() {
  document.body.classList.add('loaded');
  
  // Initialize all enhancements after a brief delay
  setTimeout(() => {
    addRippleToButtons();
    enhanceCards();
    animateSections();
    initCvEmbed();
    setupScrollspy();
    setupBackToTop();
  }, 100);
}

// --------- ADD RIPPLE EFFECT TO BUTTONS ---------
function addRippleToButtons() {
  document.querySelectorAll('button, .btn-lift, a[class*="bg-sky"]').forEach(el => {
    if (!el.classList.contains('ripple')) {
      el.classList.add('ripple');
    }
  });
}

// --------- ADD HOVER EFFECTS TO CARDS ---------
function enhanceCards() {
  const cards = document.querySelectorAll('article, .project-card');
  cards.forEach(card => {
    if (!card.classList.contains('card-hover')) {
      card.classList.add('card-hover');
    }
    if (!card.classList.contains('shine-effect')) {
      card.classList.add('shine-effect');
    }
  });
}

// --------- ANIMATED SECTIONS ON LOAD ---------
function animateSections() {
  document.querySelectorAll('section').forEach((section, index) => {
    if (!section.classList.contains('reveal')) {
      section.classList.add('reveal');
      section.style.transitionDelay = `${index * 0.1}s`;
    }
  });
  
  // Notify animations.js to observe reveal elements
  window.dispatchEvent(new Event('reobserveReveal'));
}

// --------- SCROLLSPY ---------
function setupScrollspy() {
  const links = Array.from(document.querySelectorAll('nav a[href^="#"]'));
  const sections = links
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);
  if (!links.length || !sections.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = '#' + entry.target.id;
      const link = links.find(a => a.getAttribute('href') === id);
      if (link) link.classList.toggle('active', entry.isIntersecting && entry.intersectionRatio > 0.6);
    });
  }, { rootMargin: '0px 0px -40% 0px', threshold: [0.6] });

  sections.forEach(sec => observer.observe(sec));
}

function setupBackToTop() {
  const btn  = document.getElementById('backToTopNew');
  if (!btn) return;

  const ring = document.getElementById('btpProgress'); // may be null
  // Compute circumference from the actual <circle> (robust if you change r)
  const r    = ring ? (ring.r?.baseVal?.value || parseFloat(ring.getAttribute('r')) || 22) : 22;
  const CIRC = 2 * Math.PI * r;
  if (ring) {
    ring.style.strokeDasharray  = String(CIRC);
    ring.style.strokeDashoffset = String(CIRC); // start empty
  }

  function update() {
    const y    = window.scrollY || document.documentElement.scrollTop;
    const docH = Math.max(
      document.body.scrollHeight, document.documentElement.scrollHeight,
      document.body.offsetHeight, document.documentElement.offsetHeight,
      document.body.clientHeight,  document.documentElement.clientHeight
    );
    const winH = window.innerHeight || document.documentElement.clientHeight;
    const max  = Math.max(1, docH - winH);
    const p    = Math.min(1, Math.max(0, y / max));

    // show/hide threshold
    (y > 200 ? btn.classList.remove('hidden') : btn.classList.add('hidden'));

    // progress
    if (ring) ring.style.strokeDashoffset = String(CIRC - CIRC * p);
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupBackToTop);
} else {
  setupBackToTop();
}


// auto-init (this is the bit you were missing)
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupBackToTop);
} else {
  setupBackToTop();
}


// --------- INIT CV EMBED (robust detection) ---------
async function initCvEmbed() {
  const obj = document.getElementById('cvEmbed');
  const link = document.getElementById('cvDirectLink');
  if (!obj || !link) return;

  const candidatesAttr = obj.getAttribute('data-cv-candidates') || '';
  const candidates = candidatesAttr.split(',').map(s => s.trim()).filter(Boolean);
  if (!candidates.length) return;

  for (const path of candidates) {
    try {
      const res = await fetch(path, { method: 'HEAD' });
      if (res.ok) {
        obj.setAttribute('data', path);
        link.setAttribute('href', path);
        return;
      }
    } catch (_) {
      // ignore and try next
    }
  }
}

// --------- INITIALIZE ON DOM READY ---------
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    if (typeof projects !== 'undefined') {
      const initType = new URL(location.href).searchParams.get('type') || 'all';
      if (filter) filter.value = initType;
      renderProjects(initType);
    } else {
      console.error('Projects data not found. Please ensure projects.js is loaded before main.js');
    }
  });
} else {
  // DOM already loaded
  initializeApp();
  if (typeof projects !== 'undefined') {
    const initType = new URL(location.href).searchParams.get('type') || 'all';
    if (filter) filter.value = initType;
    renderProjects(initType);
  } else {
    setTimeout(() => {
      if (typeof projects !== 'undefined') {
        const initType = new URL(location.href).searchParams.get('type') || 'all';
        if (filter) filter.value = initType;
        renderProjects(initType);
      } else {
        console.error('Projects data not found. Please check that projects.js is loaded.');
        const grid = document.getElementById('projectsGrid');
        if (grid) {
          grid.innerHTML = '<p class="text-red-500">Error loading projects. Please refresh the page.</p>';
        }
      }
    }, 100);
  }
}

// --------- EXPORT FOR DEBUGGING ---------
window.portfolioApp = {
  renderProjects,
  openModal,
  closeModal,
  projects: typeof projects !== 'undefined' ? projects : []
};

console.log('🎨 Portfolio main.js loaded successfully!');

// --------- CV EMBED RESOLVER ---------
(function resolveCv() {
  const candidates = [
    'assets/CV.pdf',
    'assets/cv.pdf',
    'assets/Resume.pdf',
    'assets/resume.pdf',
    'assets/portfolio.pdf',
    'assets/SelectedWorks.pdf'
  ];

  const cvObject = document.querySelector('#cv object[type="application/pdf"]');
  const updateLinks = (path) => {
    document.querySelectorAll('a[href$="assets/CV.pdf"]').forEach(a => {
      a.setAttribute('href', path);
    });
  };

  async function tryHead(url) {
    try {
      const res = await fetch(url, { method: 'HEAD' });
      return res.ok;
    } catch (_) {
      return false;
    }
  }

  (async () => {
    for (const path of candidates) {
      // Prefer HEAD, fall back to GET if HEAD not supported by host
      const ok = await tryHead(path) || await (async () => {
        try { const r = await fetch(path, { method: 'GET' }); return r.ok; } catch { return false; }
      })();
      if (ok) {
        if (cvObject) cvObject.setAttribute('data', path);
        updateLinks(path);
        return;
      }
    }
    // If none found, keep existing and rely on fallback UI inside <object>
  })();
})();

// --------- SERVICE WORKER REGISTER ---------
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}