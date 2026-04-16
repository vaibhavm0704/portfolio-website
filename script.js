/* ============================================
   VAIBHAV M — Portfolio Scripts
   ============================================ */

(function () {
  'use strict';

  // ---------- Scroll Reveal ----------
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // ---------- Navbar scroll effect ----------
  const nav = document.getElementById('nav');
  let lastScroll = 0;

  function handleNavScroll() {
    const currentScroll = window.scrollY;
    if (currentScroll > 60) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
    lastScroll = currentScroll;
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // ---------- Mobile Menu ----------
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active')
        ? 'hidden'
        : '';
    });

    // Close menu on link click
    mobileMenu.querySelectorAll('.mobile-menu__link').forEach((link) => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ---------- Smooth scroll for nav links ----------
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top =
          target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ---------- Active nav link highlighting ----------
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  function updateActiveLink() {
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('nav__link--active');
          if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('nav__link--active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });

  // ---------- Typing effect for terminal cursor ----------
  const terminalCursor = document.querySelector('.terminal__cursor');
  if (terminalCursor) {
    // Already handled by CSS animation
  }

  // ---------- Parallax on hero background text ----------
  const heroBgText = document.querySelector('.hero__bg-text');
  if (heroBgText) {
    window.addEventListener(
      'scroll',
      () => {
        const scrolled = window.scrollY;
        if (scrolled < window.innerHeight) {
          heroBgText.style.transform = `translateY(${scrolled * 0.15}px)`;
        }
      },
      { passive: true }
    );
  }

  // ---------- Skill card hover tilt (subtle) ----------
  document.querySelectorAll('.skill-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -3;
      const rotateY = ((x - centerX) / centerX) * 3;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ---------- Project card hover glow ----------
  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
      card.style.background = `radial-gradient(
        400px circle at ${x}px ${y}px,
        rgba(212, 168, 84, 0.04),
        var(--bg-card) 70%
      )`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });

  // ---------- Magnetic Elements ----------
  const magneticEls = document.querySelectorAll('.btn, .hero__social-link, .contact__link');

  magneticEls.forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const h = rect.width / 2;
      const x = e.clientX - rect.left - h;
      const y = e.clientY - rect.top - (rect.height / 2);
      
      const pull = 0.2;
      el.style.transform = `translate(${x * pull}px, ${y * pull}px)`;
    });
    
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });

  // ---------- Ambient Cursor Glow ----------
  const cursorGlow = document.getElementById('cursorGlow');
  if (cursorGlow) {
    let glowX = window.innerWidth / 2;
    let glowY = window.innerHeight / 2;
    let tgtX = glowX;
    let tgtY = glowY;

    document.addEventListener('mousemove', (e) => {
      tgtX = e.clientX;
      tgtY = e.clientY;
    });

    const updateGlow = () => {
      // Smooth lerp for a delayed tracking effect
      glowX += (tgtX - glowX) * 0.15;
      glowY += (tgtY - glowY) * 0.15;
      cursorGlow.style.transform = `translate(${glowX - 300}px, ${glowY - 300}px)`;
      requestAnimationFrame(updateGlow);
    };
    updateGlow();
  }

  // ---------- Print current year in footer ----------
  const footerText = document.querySelector('.footer__text');
  if (footerText) {
    const year = new Date().getFullYear();
    footerText.innerHTML = footerText.innerHTML.replace('2025', year);
  }
})();
