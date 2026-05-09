/* ============================================
   Zarak Abbas — Portfolio JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Typing Effect ---------- */
  const titles = [
    'Web Developer',
    'Frontend Engineer',
    'UI/UX Enthusiast',
    'React Developer',
    'Creative Coder'
  ];
  const typedEl = document.getElementById('typedText');
  let titleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function typeLoop() {
    const current = titles[titleIdx];
    if (isDeleting) {
      typedEl.textContent = current.substring(0, charIdx--);
    } else {
      typedEl.textContent = current.substring(0, charIdx++);
    }

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIdx > current.length) {
      speed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIdx < 0) {
      isDeleting = false;
      titleIdx = (titleIdx + 1) % titles.length;
      speed = 400;
    }

    setTimeout(typeLoop, speed);
  }

  typeLoop();

  /* ---------- Header Scroll ---------- */
  const header = document.getElementById('header');
  const backToTop = document.getElementById('backToTop');

  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 50);
    backToTop.classList.toggle('visible', y > 400);
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Smooth Scroll ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Active Nav Link ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  function updateActiveLink() {
    const scrollY = window.scrollY + 200;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav__link[href="#${id}"]`);
      if (link) {
        link.classList.toggle('active', scrollY >= top && scrollY < top + height);
      }
    });
  }
  window.addEventListener('scroll', updateActiveLink, { passive: true });

  /* ---------- Mobile Nav ---------- */
  const navMenu = document.getElementById('navMenu');
  const navToggle = document.getElementById('navToggle');
  const navClose = document.getElementById('navClose');

  navToggle.addEventListener('click', () => navMenu.classList.add('show'));
  navClose.addEventListener('click', () => navMenu.classList.remove('show'));

  navLinks.forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('show'));
  });

  /* ---------- Theme Toggle ---------- */
  const themeToggle = document.getElementById('themeToggle');
  const stored = localStorage.getItem('theme');
  if (stored) document.documentElement.setAttribute('data-theme', stored);

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    themeToggle.querySelector('i').className =
      next === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  });

  /* ---------- Cursor Glow ---------- */
  const glow = document.getElementById('cursorGlow');
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });

  /* ---------- Scroll Reveal / Skill Bars ---------- */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        const bar = entry.target.querySelector('.skill-card__progress');
        if (bar) {
          bar.style.width = bar.dataset.width + '%';
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.skill-card').forEach(card => observer.observe(card));

  /* ---------- General Reveal ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.about__card, .contact__card, .project-card').forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });

  /* ---------- Project Filters ---------- */
  const filterBtns = document.querySelectorAll('.projects__filter');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        const cat = card.dataset.category;
        const show = filter === 'all' || cat === filter;
        card.style.display = show ? '' : 'none';
        if (show) {
          card.classList.remove('visible');
          void card.offsetWidth;
          card.classList.add('visible');
        }
      });
    });
  });

  /* ---------- Contact Form ---------- */
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name');
    alert(`Thanks ${name}! Your message has been received. I'll get back to you soon.`);
    form.reset();
  });

});
