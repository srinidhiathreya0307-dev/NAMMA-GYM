/**
 * NAMMA GYM BODY TRANSFORM — Stage 2 Homepage Interactions
 * Copyright (c) 2026 Srinidhi. All rights reserved.
 * Modular vanilla JS handling navigation state, program pre-selection,
 * scroll reveal animations, form validation, and WhatsApp enquiry formatting.
 */

'use strict';

(function () {
  const GYM_WHATSAPP_NUMBER = '919880920403';
  // Set this endpoint when Stage 4/Backend (Express or Supabase) is connected.
  const ENQUIRY_API_ENDPOINT = '';

  const navbar = document.getElementById('siteNavbar');
  const navCollapseEl = document.getElementById('mainNavCollapse');
  const navLinks = document.querySelectorAll('.site-navbar .nav-link');
  const programButtons = document.querySelectorAll('[data-select-program]');
  const enquiryForm = document.getElementById('gymEnquiryForm');
  const formStatusBox = document.getElementById('formStatusBox');
  const formWhatsappSendBtn = document.getElementById('formWhatsappSendBtn');
  const yearEl = document.getElementById('currentYear');

  /* ------------------------------------------------------------------------
     1. Footer Year
     ------------------------------------------------------------------------ */
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. Sticky Navbar Scroll State & Mobile Auto-Collapse
     ------------------------------------------------------------------------ */
  function updateNavbarScrollState() {
    if (!navbar) return;
    if (window.scrollY > 24) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', updateNavbarScrollState, { passive: true });
  updateNavbarScrollState();

  if (navCollapseEl && typeof bootstrap !== 'undefined') {
    const bsCollapse = new bootstrap.Collapse(navCollapseEl, { toggle: false });
    document.querySelectorAll('#mainNavCollapse a').forEach((link) => {
      link.addEventListener('click', () => {
        if (navCollapseEl.classList.contains('show')) {
          bsCollapse.hide();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Active Section Highlight on Scroll
     ------------------------------------------------------------------------ */
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          const href = link.getAttribute('href');
          if (href === `#${activeId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
  );

  document.querySelectorAll('main section[id]').forEach((section) => {
    sectionObserver.observe(section);
  });

  /* ------------------------------------------------------------------------
     4. Subtle Scroll Reveal Animation
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. Program Card -> Pre-select in Enquiry Form & Smooth Scroll
     ------------------------------------------------------------------------ */
  programButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const programName = btn.getAttribute('data-select-program');
      const programSelect = document.getElementById('interestedProgram');
      const targetSection = document.getElementById('enquiry-form-section');

      if (programSelect && programName) {
        programSelect.value = programName;
        programSelect.classList.remove('is-invalid');
      }

      if (targetSection) {
        targetSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }

      const nameInput = document.getElementById('fullName');
      if (nameInput) {
        setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Enquiry Form Validation, Backend-Ready Handler & WhatsApp Helper
     ------------------------------------------------------------------------ */
  function showFormStatus(type, htmlMessage) {
    if (!formStatusBox) return;
    formStatusBox.className = `form-status-box is-visible form-status-box--${type}`;
    formStatusBox.innerHTML = htmlMessage;
  }

  function validateIndianPhone(rawPhone) {
    const digits = rawPhone.replace(/\D/g, '');
    if (digits.length === 10 && /^[6-9]/.test(digits)) return true;
    if (digits.length === 12 && digits.startsWith('91') && /^[6-9]/.test(digits.slice(2))) return true;
    return false;
  }

  function collectAndValidateForm() {
    if (!enquiryForm) return null;

    const fullNameEl = document.getElementById('fullName');
    const phoneEl = document.getElementById('phoneNumber');
    const programEl = document.getElementById('interestedProgram');
    const timeEl = document.getElementById('preferredTime');
    const messageEl = document.getElementById('optionalMessage');

    let isValid = true;

    if (!fullNameEl.value.trim() || fullNameEl.value.trim().length < 2) {
      fullNameEl.classList.add('is-invalid');
      isValid = false;
    } else {
      fullNameEl.classList.remove('is-invalid');
    }

    if (!validateIndianPhone(phoneEl.value.trim())) {
      phoneEl.classList.add('is-invalid');
      isValid = false;
    } else {
      phoneEl.classList.remove('is-invalid');
    }

    if (!programEl.value) {
      programEl.classList.add('is-invalid');
      isValid = false;
    } else {
      programEl.classList.remove('is-invalid');
    }

    if (!timeEl.value) {
      timeEl.classList.add('is-invalid');
      isValid = false;
    } else {
      timeEl.classList.remove('is-invalid');
    }

    if (!isValid) {
      showFormStatus('error', '<strong>Please check the highlighted fields</strong> before sending your enquiry.');
      return null;
    }

    return {
      fullName: fullNameEl.value.trim(),
      phoneNumber: phoneEl.value.trim(),
      interestedProgram: programEl.value,
      preferredTime: timeEl.value,
      optionalMessage: messageEl.value.trim()
    };
  }

  function buildWhatsAppUrl(data) {
    const lines = [
      'Hi NAMMA GYM BODY TRANSFORM,',
      `Name: ${data.fullName}`,
      `Phone: ${data.phoneNumber}`,
      `Interested In: ${data.interestedProgram}`,
      `Preferred Contact Time: ${data.preferredTime}`
    ];
    if (data.optionalMessage) {
      lines.push(`Message: ${data.optionalMessage}`);
    }
    return `https://wa.me/${GYM_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  if (enquiryForm) {
    // Clear invalid styling as user corrects input
    enquiryForm.querySelectorAll('input, select, textarea').forEach((field) => {
      field.addEventListener('input', () => field.classList.remove('is-invalid'));
      field.addEventListener('change', () => field.classList.remove('is-invalid'));
    });

    enquiryForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const payload = collectAndValidateForm();
      if (!payload) return;

      // Backend-ready check: never claim submission succeeded if no backend is configured.
      if (!ENQUIRY_API_ENDPOINT) {
        const waUrl = buildWhatsAppUrl(payload);
        showFormStatus(
          'info',
          `<strong>Form validated (Backend Not Configured Yet):</strong> No server or form service is connected in this static Stage 2 preview. ` +
          `Use the <strong>Send via WhatsApp</strong> button or <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="text-accent text-decoration-underline">click here to send these details on WhatsApp</a>.`
        );
        return;
      }

      try {
        const response = await fetch(ENQUIRY_API_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        showFormStatus('info', '<strong>Enquiry received!</strong> Our team will contact you at your preferred time.');
        enquiryForm.reset();
      } catch (err) {
        showFormStatus(
          'error',
          `<strong>Could not reach enquiry server:</strong> Please use WhatsApp or call +91 98809 20403 directly.`
        );
      }
    });
  }

  if (formWhatsappSendBtn) {
    formWhatsappSendBtn.addEventListener('click', () => {
      const payload = collectAndValidateForm();
      if (!payload) return;
      const waUrl = buildWhatsAppUrl(payload);
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }
})();
