// Utility: select helpers
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

// Sticky navbar + mobile nav toggle
const navbar = $('#navbar');
const navToggle = $('#navToggle');
const navLinks = $('.nav-links');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile nav when a link is clicked
navLinks.addEventListener('click', (e) => {
  if (e.target.tagName === 'A' && navLinks.classList.contains('open')) {
    navLinks.classList.remove('open');
  }
});

// Smooth scroll for in-page links
$$('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href').slice(1);
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Scroll animations using IntersectionObserver
const animatedEls = $$('[data-animate]');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.getAttribute('data-delay');
        if (delay) {
          el.style.transitionDelay = `${delay}ms`;
        }
        el.classList.add('in-view');
        observer.unobserve(el);
      }
    });
  },
  { threshold: 0.18 }
);

animatedEls.forEach((el) => observer.observe(el));

// Gallery lightbox
const galleryGrid = $('#galleryGrid');
const lightbox = $('#lightbox');
const lightboxImage = $('#lightboxImage');
const lightboxClose = $('#lightboxClose');
const lightboxBackdrop = $('#lightboxBackdrop');

if (galleryGrid) {
  galleryGrid.addEventListener('click', (e) => {
    const item = e.target.closest('.gallery-item');
    if (!item) return;
    const src = item.getAttribute('data-full');
    if (!src) return;
    lightboxImage.src = src;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
}

const closeLightbox = () => {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.removeAttribute('src');
};

lightboxClose.addEventListener('click', closeLightbox);
lightboxBackdrop.addEventListener('click', closeLightbox);

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.classList.contains('open')) {
    closeLightbox();
  }
});

// Testimonials auto slider
const testimonialTrack = $('#testimonialTrack');
const testimonialDotsContainer = $('#testimonialDots');
const testimonials = $$('.testimonial', testimonialTrack);
let currentSlide = 0;
let sliderInterval;

if (testimonials.length && testimonialTrack && testimonialDotsContainer) {
  testimonials.forEach((_, index) => {
    const dot = document.createElement('button');
    if (index === 0) dot.classList.add('active');
    dot.setAttribute('aria-label', `Show testimonial ${index + 1}`);
    dot.addEventListener('click', () => goToSlide(index));
    testimonialDotsContainer.appendChild(dot);
  });

  const dots = $$('button', testimonialDotsContainer);

  const updateSlider = () => {
    testimonialTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentSlide);
    });
  };

  const goToSlide = (index) => {
    currentSlide = index;
    updateSlider();
    restartInterval();
  };

  const nextSlide = () => {
    currentSlide = (currentSlide + 1) % testimonials.length;
    updateSlider();
  };

  const startInterval = () => {
    sliderInterval = setInterval(nextSlide, 5000);
  };

  const restartInterval = () => {
    clearInterval(sliderInterval);
    startInterval();
  };

  startInterval();
}

// Contact form validation
const contactForm = $('#contactForm');

const validators = {
  name(value) {
    if (!value.trim()) return 'Name is required.';
    if (value.trim().length < 2) return 'Please enter a valid name.';
    return '';
  },
  email(value) {
    if (!value.trim()) return 'Email is required.';
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!pattern.test(value.trim())) return 'Please enter a valid email address.';
    return '';
  },
  phone(value) {
    if (!value.trim()) return 'Phone number is required.';
    const digits = value.replace(/\D/g, '');
    if (digits.length < 8) return 'Please enter a valid phone number.';
    return '';
  },
  message(value) {
    if (!value.trim()) return 'Message is required.';
    if (value.trim().length < 10) return 'Please provide a few more details.';
    return '';
  },
};

if (contactForm) {
  const fields = ['name', 'email', 'phone', 'message'];

  const showError = (input, message) => {
    const group = input.closest('.form-group');
    const errorEl = group ? $('.error-message', group) : null;
    input.classList.toggle('error', Boolean(message));
    if (errorEl) errorEl.textContent = message || '';
  };

  fields.forEach((field) => {
    const input = $(`#${field}`);
    input.addEventListener('blur', () => {
      const message = validators[field](input.value);
      showError(input, message);
    });
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) {
        const message = validators[field](input.value);
        showError(input, message);
      }
    });
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let hasError = false;

    fields.forEach((field) => {
      const input = $(`#${field}`);
      const message = validators[field](input.value);
      showError(input, message);
      if (message) hasError = true;
    });

    const successEl = $('#formSuccess');

    if (!hasError) {
      if (successEl) {
        successEl.textContent = 'Thank you! Your message has been received. We will contact you shortly.';
      }
      contactForm.reset();
      fields.forEach((field) => {
        const input = $(`#${field}`);
        input.classList.remove('error');
      });
    } else if (successEl) {
      successEl.textContent = '';
    }
  });
}

// Footer year
const yearEl = $('#year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
