/* ============================================================
   Abhishek R – Portfolio | script.js
   ============================================================ */

'use strict';

/* ── Navbar: scroll shadow & active link ── */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function updateNavbar() {
  // Shadow on scroll
  navbar.classList.toggle('scrolled', window.scrollY > 20);

  // Active link based on section in view
  const scrollY = window.scrollY + 100;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();

/* ── Mobile hamburger ── */
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  // Animate hamburger → X
  const spans = hamburger.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.transform = 'translateY(7px) rotate(45deg)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

// Close menu on nav link click (mobile)
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

/* ── Scroll-reveal (lightweight AOS substitute) ── */
function initScrollReveal() {
  const targets = document.querySelectorAll('[data-aos]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.aosDelay
          ? parseInt(entry.target.dataset.aosDelay)
          : 0;
        setTimeout(() => {
          entry.target.classList.add('aos-animate');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', initScrollReveal);

/* ── Skill bars animation ── */
function animateSkillBars() {
  const bars = document.querySelectorAll('.skill-bar');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.dataset.width;
        bar.style.width = width + '%';
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(bar => observer.observe(bar));
}
document.addEventListener('DOMContentLoaded', animateSkillBars);

/* ── Back to top button ── */
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  backToTopBtn.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── Contact form validation & submit ── */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('nameInput');
  const emailInput = document.getElementById('emailInput');
  const msgInput = document.getElementById('messageInput');
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const msgError = document.getElementById('messageError');
  const submitBtn = document.getElementById('submitBtn');
  const formSuccess = document.getElementById('formSuccess');

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function setError(field, errorEl, msg) {
    field.style.borderColor = 'rgba(248,113,113,0.6)';
    errorEl.textContent = msg;
    return false;
  }

  function clearError(field, errorEl) {
    field.style.borderColor = '';
    errorEl.textContent = '';
    return true;
  }

  function validate() {
    let valid = true;
    if (!nameInput.value.trim()) {
      valid = setError(nameInput, nameError, 'Please enter your name.') && valid;
    } else {
      clearError(nameInput, nameError);
    }
    if (!emailInput.value.trim()) {
      valid = setError(emailInput, emailError, 'Please enter your email.') && valid;
    } else if (!validateEmail(emailInput.value.trim())) {
      valid = setError(emailInput, emailError, 'Please enter a valid email address.') && valid;
    } else {
      clearError(emailInput, emailError);
    }
    if (!msgInput.value.trim()) {
      valid = setError(msgInput, msgError, 'Please enter a message.') && valid;
    } else if (msgInput.value.trim().length < 10) {
      valid = setError(msgInput, msgError, 'Message must be at least 10 characters.') && valid;
    } else {
      clearError(msgInput, msgError);
    }
    return valid;
  }

  // Live validation
  [nameInput, emailInput, msgInput].forEach(field => {
    field.addEventListener('input', validate);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Simulate send
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoading.style.display = 'flex';

    setTimeout(() => {
      submitBtn.disabled = false;
      btnText.style.display = '';
      btnLoading.style.display = 'none';
      form.reset();
      formSuccess.style.display = 'flex';
      setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
    }, 1800);
  });
});

/* ── Typed-text effect in hero title ── */
document.addEventListener('DOMContentLoaded', () => {
  const titleEl = document.querySelector('.hero-title');
  if (!titleEl) return;
  const titles = ['Web Developer', 'Frontend Developer', 'PHP Developer', 'Full-Stack Learner'];
  let titleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeLoop() {
    const current = titles[titleIndex];
    if (deleting) {
      titleEl.textContent = current.substring(0, charIndex--);
    } else {
      titleEl.textContent = current.substring(0, charIndex++);
    }

    let delay = deleting ? 60 : 100;
    if (!deleting && charIndex > current.length) {
      delay = 2200;
      deleting = true;
    } else if (deleting && charIndex < 0) {
      deleting = false;
      charIndex = 0;
      titleIndex = (titleIndex + 1) % titles.length;
      delay = 400;
    }
    setTimeout(typeLoop, delay);
  }

  // Start after a short pause
  setTimeout(typeLoop, 1400);
});

/* ── Smooth active section highlight on click ── */
navLinks.forEach(link => {
  link.addEventListener('click', function () {
    navLinks.forEach(l => l.classList.remove('active'));
    this.classList.add('active');
  });
});

/* ── Parallax glow on hero mouse move ── */
const heroSection = document.querySelector('.hero');
if (heroSection) {
  heroSection.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    const blurs = heroSection.querySelectorAll('.hero-bg-blur');
    blurs.forEach((blur, i) => {
      const factor = i === 0 ? 1 : -1;
      blur.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  });
}

/* ── Project card tilt effect ── */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateZ(10px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease';
  });
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.1s ease';
  });
});
