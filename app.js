
  document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    // 1. Mobile Menu Toggle
    if (menuBtn && mobileMenu) {
      menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });
    }

    // 2. Select Elements to Animate
    const revealTargets = document.querySelectorAll(
      '#home h1, #home p, #menu .text-center, #menu .group, #story img, #story .space-y-6, #locations .text-center, #locations .rounded-2xl'
    );

    // Speed & Easing Settings (Increase 1.2s to 1.5s for even slower motion)
    const duration = '0.9s';
    const easing = 'cubic-bezier(0.22, 1, 0.36, 1)';

    const resetInstant = (el) => {
      el.style.transition = 'none';
      el.style.transitionDelay = '0ms';
      el.style.opacity = '0';
      el.style.transform = 'translateY(45px)';
    };

    const animateIn = (el, delay = 0) => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          el.style.transition = `opacity ${duration} ${easing}, transform ${duration} ${easing}`;
          el.style.transitionDelay = `${delay}ms`;
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        });
      });
    };

    // Hide all targets initially
    revealTargets.forEach((el) => resetInstant(el));

    // 3. Infinite IntersectionObserver with Stagger Effect
    const observer = new IntersectionObserver(
      (entries) => {
        let visibleBatchIndex = 0;

        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Stagger items appearing together by 120ms each
            animateIn(entry.target, visibleBatchIndex * 120);
            visibleBatchIndex++;
          } else {
            // Reset immediately when scrolled out of view
            resetInstant(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    revealTargets.forEach((el) => observer.observe(el));

    // 4. Smooth Scroll + Replay Slow Animation on Nav Click
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        if (!targetId || targetId === '#') return;

        const targetSection = document.querySelector(targetId);
        if (!targetSection) return;

        e.preventDefault();

        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
          mobileMenu.classList.add('hidden');
        }

        const navbarOffset = 80;
        const elementPosition = targetSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - navbarOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });

        const sectionItems = targetSection.querySelectorAll(
          'h1, h2, p, .group, img, .rounded-2xl'
        );
        sectionItems.forEach((item, index) => {
          resetInstant(item);
          setTimeout(() => animateIn(item, index * 120), 250);
        });
      });
    });
  });
