// ===== TableMagic Landing Page - JavaScript =====
// Vanilla JavaScript - No frameworks

document.addEventListener('DOMContentLoaded', () => {
  // ===== 1. HEADER SCROLL EFFECT =====
  const header = document.getElementById('header');

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 0) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  });

  // ===== 2. MOBILE MENU =====
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileClose = document.getElementById('mobile-close');
  const mobileLinks = document.querySelectorAll('.header__mobile-nav-link');

  function openMobileMenu() {
    mobileMenu.classList.add('header__mobile-menu--active');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    mobileMenu.classList.remove('header__mobile-menu--active');
    document.body.style.overflow = '';
  }

  if (burger) {
    burger.addEventListener('click', openMobileMenu);
  }

  if (mobileClose) {
    mobileClose.addEventListener('click', closeMobileMenu);
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // ===== 3. SMOOTH SCROLL =====
  const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');

  smoothScrollLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        closeMobileMenu();
      }
    });
  });

  // ===== 4. FAQ ACCORDION =====
  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq__question');

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('faq__item--active');

      // Close all other items
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('faq__item--active');
      });

      // Toggle current item
      if (!isActive) {
        item.classList.add('faq__item--active');
      }
    });
  });

  // ===== 5. CASES CAROUSEL =====
  const casesCarousel = {
    tabs: document.querySelectorAll('.cases__tab'),
    cards: document.querySelectorAll('.cases__card'),
    dots: document.querySelectorAll('.cases__dot'),
    arrowLeft: document.querySelector('.cases__arrow--left'),
    arrowRight: document.querySelector('.cases__arrow--right'),
    carousel: document.querySelector('.cases__carousel'),
    currentIndex: 0,
    currentCategory: 'agencies',
    autoplayInterval: null,
    touchStartX: 0,
    touchEndX: 0,

    init() {
      this.setupTabs();
      this.setupArrows();
      this.setupDots();
      this.setupTouch();
      this.startAutoplay();
      this.showSlide(0);
    },

    setupTabs() {
      this.tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const category = tab.dataset.tab;
          this.switchCategory(category);
        });
      });
    },

    switchCategory(category) {
      this.currentCategory = category;

      // Update active tab
      this.tabs.forEach(tab => {
        if (tab.dataset.tab === category) {
          tab.classList.add('cases__tab--active');
        } else {
          tab.classList.remove('cases__tab--active');
        }
      });

      this.currentIndex = 0;
      this.showSlide(0);
    },

    setupArrows() {
      if (this.arrowLeft) {
        this.arrowLeft.addEventListener('click', () => this.prevSlide());
      }
      if (this.arrowRight) {
        this.arrowRight.addEventListener('click', () => this.nextSlide());
      }
    },

    setupDots() {
      this.dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
          this.showSlide(index);
        });
      });
    },

    setupTouch() {
      if (!this.carousel) return;

      this.carousel.addEventListener('touchstart', (e) => {
        this.touchStartX = e.touches[0].clientX;
        this.stopAutoplay();
      });

      this.carousel.addEventListener('touchmove', (e) => {
        this.touchEndX = e.touches[0].clientX;
      });

      this.carousel.addEventListener('touchend', () => {
        const diff = this.touchStartX - this.touchEndX;
        const threshold = 50;

        if (diff > threshold) {
          this.nextSlide();
        } else if (diff < -threshold) {
          this.prevSlide();
        }

        this.startAutoplay();
      });

      // Pause on hover
      this.carousel.addEventListener('mouseenter', () => this.stopAutoplay());
      this.carousel.addEventListener('mouseleave', () => this.startAutoplay());
    },

    showSlide(index) {
      const filteredCards = Array.from(this.cards).filter(card =>
        card.dataset.category === this.currentCategory
      );

      if (filteredCards.length === 0) return;

      this.currentIndex = index;
      if (this.currentIndex >= filteredCards.length) this.currentIndex = 0;
      if (this.currentIndex < 0) this.currentIndex = filteredCards.length - 1;

      // Hide all cards
      this.cards.forEach(card => card.style.display = 'none');

      // Show current card
      filteredCards[this.currentIndex].style.display = 'block';

      // Update dots
      this.dots.forEach((dot, i) => {
        if (i === this.currentIndex) {
          dot.classList.add('cases__dot--active');
        } else {
          dot.classList.remove('cases__dot--active');
        }
      });

      // Trigger count-up animation for metrics
      this.animateMetrics(filteredCards[this.currentIndex]);
    },

    nextSlide() {
      const filteredCards = Array.from(this.cards).filter(card =>
        card.dataset.category === this.currentCategory
      );
      this.showSlide((this.currentIndex + 1) % filteredCards.length);
    },

    prevSlide() {
      this.showSlide(this.currentIndex - 1);
    },

    startAutoplay() {
      this.stopAutoplay();
      this.autoplayInterval = setInterval(() => this.nextSlide(), 6000);
    },

    stopAutoplay() {
      if (this.autoplayInterval) {
        clearInterval(this.autoplayInterval);
        this.autoplayInterval = null;
      }
    },

    animateMetrics(card) {
      const metricValues = card.querySelectorAll('.cases__metric-value');

      metricValues.forEach(valueEl => {
        const text = valueEl.textContent;
        const numbers = text.match(/[\d,]+/);

        if (numbers) {
          const targetValue = parseInt(numbers[0].replace(/,/g, ''));
          this.countUp(valueEl, 0, targetValue, 1500, text);
        }
      });
    },

    countUp(element, start, end, duration, originalText) {
      const startTime = performance.now();

      const animate = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const currentValue = Math.floor(start + (end - start) * progress);
        const formattedValue = currentValue.toLocaleString('ru-RU');

        // Replace numbers in original text
        element.textContent = originalText.replace(/[\d,]+/, formattedValue);

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }
  };

  if (document.querySelector('.cases__carousel')) {
    casesCarousel.init();
  }

  // ===== 6. HERO ANIMATION =====
  const heroAnimation = {
    container: document.getElementById('hero-animation'),
    currentStep: 0,
    animationInterval: null,

    steps: [
      { docField: 0, tableRow: 0 }, // Продавец
      { docField: 1, tableRow: 1 }, // Покупатель
      { docField: 2, tableRow: 2 }, // Адрес
      { docField: 3, tableRow: 3 }, // Сумма
    ],

    init() {
      if (!this.container) return;

      this.docFields = this.container.querySelectorAll('.placeholder-animation__doc p.highlight');
      this.tableRows = this.container.querySelectorAll('.placeholder-animation__table td.highlight');
      this.badge = this.container.querySelector('.placeholder-animation__badge');

      // Initially hide badge
      if (this.badge) {
        this.badge.style.opacity = '0';
      }

      this.startAnimation();
    },

    startAnimation() {
      this.animationInterval = setInterval(() => {
        this.animate();
      }, 8000);

      // Run first animation immediately
      this.animate();
    },

    animate() {
      // Reset all highlights
      this.resetHighlights();

      // Animate each step sequentially
      let delay = 0;

      this.steps.forEach((step, index) => {
        setTimeout(() => {
          this.highlightField(step.docField, step.tableRow);

          // Show badge at the end
          if (index === this.steps.length - 1 && this.badge) {
            setTimeout(() => {
              this.badge.style.opacity = '1';
              this.badge.style.transition = 'opacity 300ms ease';
            }, 500);
          }
        }, delay);

        delay += 500;
      });
    },

    highlightField(docIndex, tableIndex) {
      if (this.docFields[docIndex]) {
        this.docFields[docIndex].style.opacity = '1';
        this.docFields[docIndex].style.transform = 'scale(1.05)';
        this.docFields[docIndex].style.transition = 'all 300ms ease';
      }

      if (this.tableRows[tableIndex]) {
        this.tableRows[tableIndex].style.opacity = '1';
        this.tableRows[tableIndex].style.transition = 'opacity 300ms ease';
      }
    },

    resetHighlights() {
      this.docFields.forEach(field => {
        field.style.opacity = '0.6';
        field.style.transform = 'scale(1)';
      });

      this.tableRows.forEach(row => {
        row.style.opacity = '0.6';
      });

      if (this.badge) {
        this.badge.style.opacity = '0';
      }
    }
  };

  heroAnimation.init();

  // ===== 7. SCROLL ANIMATIONS (Intersection Observer) =====
  const scrollAnimations = {
    init() {
      const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
            observer.unobserve(entry.target); // Stop observing after animation
          }
        });
      }, observerOptions);

      // Observe cards and sections
      const elementsToAnimate = document.querySelectorAll('.card, .how-it-works__step, .pricing__card');

      elementsToAnimate.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
      });
    }
  };

  scrollAnimations.init();

  console.log('TableMagic loaded successfully! All interactive features initialized.');
});
