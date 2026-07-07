// Register GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// ── CUSTOM CURSOR ───────────────────────────────────────
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursor-dot');

if (window.matchMedia("(pointer: fine)").matches) {
  document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1 });
    gsap.to(cursorDot, { x: e.clientX, y: e.clientY, duration: 0 });
  });

  document.querySelectorAll('a, button, input, select, textarea, .filter-btn, .brewer-slider, .cart-item-btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '35px';
      cursor.style.height = '35px';
      cursor.style.backgroundColor = 'rgba(224, 152, 41, 0.1)';
      cursor.style.borderColor = 'var(--primary)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '20px';
      cursor.style.height = '20px';
      cursor.style.backgroundColor = 'transparent';
      cursor.style.borderColor = 'var(--primary)';
    });
  });
} else {
  // Hide custom cursor elements on mobile/tablet touch devices
  cursor.style.display = 'none';
  cursorDot.style.display = 'none';
}

// ── SCROLL PROGRESS BAR & SCROLLSPY ─────────────────────
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  document.getElementById('progress-bar').style.width = scrolled + '%';
  
  // Header scroll style toggle
  const header = document.getElementById('header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // Scrollspy logic
  let currentSection = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 150) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').substring(1) === currentSection) {
      link.classList.add('active');
    }
  });
});

// ── HERO PARALLAX BEANS ─────────────────────────────────
document.querySelector('.hero').addEventListener('mousemove', (e) => {
  const { clientX, clientY } = e;
  const width = window.innerWidth;
  const height = window.innerHeight;
  
  const moveX = (clientX - width / 2) / 30;
  const moveY = (clientY - height / 2) / 30;
  
  gsap.to('.bean-1', { x: moveX * 1.5, y: moveY * 1.5, duration: 0.5 });
  gsap.to('.bean-2', { x: -moveX * 0.8, y: -moveY * 0.8, duration: 0.5 });
  gsap.to('.bean-3', { x: moveX * 2, y: -moveY * 1.2, duration: 0.5 });
});

// ── GSAP REVEAL ANIMATIONS ──────────────────────────────
// Hero Entrance Elements
const heroTl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.2 } });
heroTl.from('#hero-eyebrow', { y: 30, opacity: 0, delay: 0.2 })
      .from('#hero-title', { y: 40, opacity: 0 }, '-=0.9')
      .from('#hero-description', { y: 30, opacity: 0 }, '-=0.9')
      .from('#hero-ctas', { y: 20, opacity: 0 }, '-=0.9')
      .from('.hero-graphic', { scale: 0.8, opacity: 0 }, '-=1');

// About Section Reveal
gsap.from('.about-img-wrap', {
  scrollTrigger: {
    trigger: '.about',
    start: 'top 80%',
    toggleActions: 'play none none reverse'
  },
  x: -60,
  opacity: 0,
  duration: 1.2,
  ease: 'power3.out'
});

gsap.from('.about-text', {
  scrollTrigger: {
    trigger: '.about',
    start: 'top 80%',
    toggleActions: 'play none none reverse'
  },
  x: 60,
  opacity: 0,
  duration: 1.2,
  ease: 'power3.out'
});

gsap.from('.stat-item', {
  scrollTrigger: {
    trigger: '.about-stats',
    start: 'top 90%'
  },
  y: 30,
  opacity: 0,
  stagger: 0.2,
  duration: 0.8,
  ease: 'back.out(1.5)'
});

// Brewer Section Entrance
gsap.from('.brewer-visual', {
  scrollTrigger: {
    trigger: '#brewer',
    start: 'top 75%'
  },
  scale: 0.95,
  opacity: 0,
  duration: 1,
  ease: 'power2.out'
});

gsap.from('.brewer-controls > *', {
  scrollTrigger: {
    trigger: '#brewer',
    start: 'top 75%'
  },
  y: 30,
  opacity: 0,
  stagger: 0.15,
  duration: 0.8,
  ease: 'power2.out'
});

// Menu Section Staggered Load
gsap.from('.menu-card', {
  scrollTrigger: {
    trigger: '#menu',
    start: 'top 70%'
  },
  y: 50,
  opacity: 0,
  stagger: 0.15,
  duration: 1,
  ease: 'power3.out'
});

// Reviews Section Entrance
gsap.from('.review-card', {
  scrollTrigger: {
    trigger: '#reviews',
    start: 'top 75%'
  },
  y: 40,
  opacity: 0,
  stagger: 0.2,
  duration: 0.8,
  ease: 'power2.out'
});

gsap.from('.review-form-wrap', {
  scrollTrigger: {
    trigger: '#reviews',
    start: 'top 75%'
  },
  scale: 0.95,
  opacity: 0,
  duration: 1,
  ease: 'power2.out'
});

// Contact Section Entrance
gsap.from('.contact-info > *', {
  scrollTrigger: {
    trigger: '#contact',
    start: 'top 75%'
  },
  x: -40,
  opacity: 0,
  stagger: 0.15,
  duration: 0.8,
  ease: 'power2.out'
});

gsap.from('.contact-form-wrap', {
  scrollTrigger: {
    trigger: '#contact',
    start: 'top 75%'
  },
  x: 40,
  opacity: 0,
  duration: 1,
  ease: 'power2.out'
});

// ── VIRTUAL COFFEE BREWER LOGIC ─────────────────────────
const sliderCaramel = document.getElementById('slider-caramel');
const sliderEspresso = document.getElementById('slider-espresso');
const sliderMilk = document.getElementById('slider-milk');
const sliderFoam = document.getElementById('slider-foam');

const valCaramel = document.getElementById('val-caramel');
const valEspresso = document.getElementById('val-espresso');
const valMilk = document.getElementById('val-milk');
const valFoam = document.getElementById('val-foam');

const layerCaramel = document.getElementById('caramel-layer');
const layerEspresso = document.getElementById('espresso-layer');
const layerMilk = document.getElementById('milk-layer');
const layerFoam = document.getElementById('foam-layer');
const drinkTitle = document.getElementById('drink-title');

// Brewer state object for GSAP animations
const brewerState = {
  caramel: 0,
  espresso: 0,
  milk: 0,
  foam: 0
};

function updateCup() {
  const c = Math.round(brewerState.caramel);
  const e = Math.round(brewerState.espresso);
  const m = Math.round(brewerState.milk);
  const f = Math.round(brewerState.foam);

  // Update slider numeric readouts
  valCaramel.textContent = c + '%';
  valEspresso.textContent = e + '%';
  valMilk.textContent = m + '%';
  valFoam.textContent = f + '%';

  // Update slider handles (useful for presets)
  sliderCaramel.value = c;
  sliderEspresso.value = e;
  sliderMilk.value = m;
  sliderFoam.value = f;

  // Calculate proportional heights (limit sum to 100%)
  const total = c + e + m + f;
  const scale = total > 100 ? 100 / total : 1;

  layerCaramel.style.height = (c * scale) + '%';
  layerEspresso.style.height = (e * scale) + '%';
  layerMilk.style.height = (m * scale) + '%';
  layerFoam.style.height = (f * scale) + '%';

  // Determine drink type name
  let name = 'Empty Cup';
  if (total > 0) {
    if (e > 60 && m === 0 && f === 0) {
      name = 'Double Espresso';
    } else if (e > 20 && m === 0 && f === 0) {
      name = 'Espresso Shot';
    } else if (e > 20 && f > 20 && m === 0) {
      name = 'Espresso Macchiato';
    } else if (e > 15 && m > 50 && f < 25 && c === 0) {
      name = 'Caffè Latte';
    } else if (e > 20 && m > 20 && f > 20 && c === 0) {
      name = 'Cappuccino';
    } else if (c > 15 && e > 15 && m > 20 && f > 15) {
      name = 'Caramel Macchiato';
    } else if (e === 0 && m > 40) {
      name = 'Steamed Milk';
    } else if (c > 40 && e === 0 && m === 0 && f === 0) {
      name = 'Caramel Drizzle';
    } else {
      name = 'Custom Brew';
    }
  }
  drinkTitle.textContent = name;
}

// Attach event listeners to sliders
[sliderCaramel, sliderEspresso, sliderMilk, sliderFoam].forEach(slider => {
  slider.addEventListener('input', (e) => {
    const field = e.target.id.replace('slider-', '');
    brewerState[field] = parseInt(e.target.value);
    updateCup();
  });
});

// Presets and resets using GSAP animations for beautiful, fluid filling transitions
function animateToPreset(c, e, m, f) {
  gsap.to(brewerState, {
    caramel: c,
    espresso: e,
    milk: m,
    foam: f,
    duration: 1,
    ease: 'power2.out',
    onUpdate: updateCup
  });
}

document.getElementById('reset-brew').addEventListener('click', () => animateToPreset(0, 0, 0, 0));
document.getElementById('preset-cappuccino').addEventListener('click', () => animateToPreset(0, 30, 30, 30));
document.getElementById('preset-latte').addEventListener('click', () => animateToPreset(0, 20, 60, 15));

// Initialize empty cup heights
updateCup();


// ── MENU FILTER LOGIC ───────────────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    // Toggle active classes
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filterVal = btn.getAttribute('data-filter');

    // Filter cards with smooth GSAP scaling & opacity
    menuCards.forEach(card => {
      const category = card.getAttribute('data-category');
      
      if (filterVal === 'all' || category === filterVal) {
        card.style.display = 'flex';
        gsap.fromTo(card, 
          { scale: 0.9, opacity: 0 }, 
          { scale: 1, opacity: 1, duration: 0.4, ease: 'power2.out', clearProps: 'transform' }
        );
      } else {
        gsap.to(card, {
          scale: 0.9,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.in',
          onComplete: () => {
            card.style.display = 'none';
          }
        });
      }
    });
  });
});


// ── SHOPPING CART LOGIC ─────────────────────────────────
let cart = [];

const cartDrawer = document.getElementById('cart-drawer');