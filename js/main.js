document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================================================
  // LUXURY PRELOADER
  // ==========================================================================
  const preloader = document.getElementById('preloader');
  const progressBar = document.getElementById('preloaderProgress');
  const percentageText = document.getElementById('preloaderPercentage');
  
  if (preloader && progressBar && percentageText) {
    let progress = 0;
    const duration = 1500; // 1.5 seconds loading
    const interval = 15; // update every 15ms
    const step = (interval / duration) * 100;
    
    // Disable body scroll while loading
    document.body.style.overflow = 'hidden';
    
    const loadingTimer = setInterval(() => {
      progress += step;
      if (progress >= 100) {
        progress = 100;
        clearInterval(loadingTimer);
        
        // Update bar and text
        progressBar.style.width = '100%';
        percentageText.textContent = '100%';
        
        // Fade out transition
        setTimeout(() => {
          preloader.classList.add('fade-out');
          document.body.style.overflow = ''; // Restore scroll
          document.body.classList.add('loaded'); // Trigger hero load animations
          
          // Fully remove from DOM after slide transition finishes
          setTimeout(() => {
            preloader.remove();
          }, 1000);
        }, 300);
      } else {
        const displayProgress = Math.floor(progress);
        progressBar.style.width = `${displayProgress}%`;
        percentageText.textContent = `${displayProgress}%`;
      }
    }, interval);
  }
  // ==========================================================================
  // HEADER SCROLL & BLUR EFFECT
  // ==========================================================================
  const header = document.getElementById('siteHeader');
  
  const handleHeaderScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll(); // Initialize state on load

  // ==========================================================================
  // MOBILE NAVIGATION DRAWER
  // ==========================================================================
  const burgerMenu = document.getElementById('burgerMenu');
  const mobileNav = document.getElementById('mobileNav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  
  const mobileNavBack = document.getElementById('mobileNavBack');

  const closeMobileNav = () => {
    burgerMenu.setAttribute('aria-expanded', 'false');
    burgerMenu.classList.remove('active');
    mobileNav.classList.remove('active');
    document.body.classList.remove('overflow-hidden');
  };
  
  const toggleMobileNav = () => {
    const isExpanded = burgerMenu.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeMobileNav();
    } else {
      burgerMenu.setAttribute('aria-expanded', 'true');
      burgerMenu.classList.add('active');
      mobileNav.classList.add('active');
      document.body.classList.add('overflow-hidden');
    }
  };
  
  burgerMenu.addEventListener('click', toggleMobileNav);
  
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });

  if (mobileNavBack) {
    mobileNavBack.addEventListener('click', (e) => {
      e.preventDefault();
      closeMobileNav();
    });
  }

  // ==========================================================================
  // BUTTON RIPPLE EFFECT
  // ==========================================================================
  const rippleButtons = document.querySelectorAll('.btn-ripple');
  
  rippleButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      // Create ripple element
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      
      // Get positions
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      
      this.appendChild(ripple);
      
      // Remove after animation finishes
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // ==========================================================================
  // LUXURY CUSTOM CURSOR GLOW
  // ==========================================================================
  const cursorGlow = document.getElementById('cursorGlow');
  
  if (cursorGlow) {
    document.addEventListener('mousemove', (e) => {
      // Set position of the custom glow
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    });
    
    // Scale glow slightly on interactive hover
    const hoverables = document.querySelectorAll('a, button, .gallery-item, .collection-card');
    hoverables.forEach(item => {
      item.addEventListener('mouseenter', () => {
        cursorGlow.style.width = '400px';
        cursorGlow.style.height = '400px';
      });
      item.addEventListener('mouseleave', () => {
        cursorGlow.style.width = '300px';
        cursorGlow.style.height = '300px';
      });
    });
  }

  // ==========================================================================
  // SCROLL REVEAL (FADE UP INTERSECTION OBSERVER)
  // ==========================================================================
  // Stagger reveal animations for grid children
  const staggerContainers = document.querySelectorAll('.collections-grid, .badges-grid, .why-us-features, .stats-grid, .faq-container, .process-timeline');
  staggerContainers.forEach(container => {
    const items = container.querySelectorAll('.fade-up');
    items.forEach((item, index) => {
      if (!item.style.transitionDelay) {
        item.style.transitionDelay = `${index * 0.08}s`; // 80ms stagger
      }
    });
  });

  const fadeUpElements = document.querySelectorAll('.fade-up');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // Stop tracking once revealed
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px -30px 0px'
  });
  
  fadeUpElements.forEach(el => revealObserver.observe(el));

  // ==========================================================================
  // BEST SELLERS CAROUSEL CONTROLS
  // ==========================================================================
  const carousel = document.getElementById('carouselScroller');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  
  if (carousel && prevBtn && nextBtn) {
    const getScrollAmount = () => {
      const card = carousel.querySelector('.carousel-item');
      if (card) {
        return card.offsetWidth + 24; // Card width + gap
      }
      return 320;
    };
    
    prevBtn.addEventListener('click', () => {
      carousel.scrollBy({
        left: -getScrollAmount(),
        behavior: 'smooth'
      });
    });
    
    nextBtn.addEventListener('click', () => {
      carousel.scrollBy({
        left: getScrollAmount(),
        behavior: 'smooth'
      });
    });

    // Disable arrows at scroll edges and update scrollbar fill
    const updateCarouselState = () => {
      const isAtStart = carousel.scrollLeft <= 5;
      const isAtEnd = carousel.scrollLeft + carousel.offsetWidth >= carousel.scrollWidth - 5;
      
      prevBtn.style.opacity = isAtStart ? '0.4' : '1';
      prevBtn.style.pointerEvents = isAtStart ? 'none' : 'auto';
      
      nextBtn.style.opacity = isAtEnd ? '0.4' : '1';
      nextBtn.style.pointerEvents = isAtEnd ? 'none' : 'auto';

      // Update scroll progress fill position
      const scrollFill = document.getElementById('carouselScrollFill');
      if (scrollFill) {
        const maxScroll = carousel.scrollWidth - carousel.offsetWidth;
        const scrollPercent = maxScroll > 0 ? (carousel.scrollLeft / maxScroll) : 0;
        scrollFill.style.transform = `translateX(${scrollPercent * 233.33}%)`;
      }
    };
    
    carousel.addEventListener('scroll', updateCarouselState);
    // Initial call
    setTimeout(updateCarouselState, 500);
  }

  // ==========================================================================
  // GALLERY LIGHTBOX (DIALOG)
  // ==========================================================================
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  if (lightbox && lightboxImg && lightboxCaption && lightboxClose) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const fullImgSrc = item.getAttribute('data-img');
        const captionText = item.getAttribute('data-caption');
        
        lightboxImg.src = fullImgSrc;
        lightboxCaption.textContent = captionText;
        
        lightbox.showModal();
        document.body.classList.add('overflow-hidden');
      });
    });
    
    const closeLightbox = () => {
      lightbox.close();
      document.body.classList.remove('overflow-hidden');
    };
    
    lightboxClose.addEventListener('click', closeLightbox);
    
    // Close lightbox on click outside content
    lightbox.addEventListener('click', (e) => {
      const rect = lightboxImg.getBoundingClientRect();
      const clickedImage = (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      );
      // Close only if click wasn't on the image or the close button
      if (!clickedImage && e.target !== lightboxClose && e.target !== lightboxImg) {
        closeLightbox();
      }
    });

    // Handle Escape key naturally from dialog
    lightbox.addEventListener('close', () => {
      document.body.classList.remove('overflow-hidden');
    });
  }

  // ==========================================================================
  // TESTIMONIALS AUTO-SLIDER
  // ==========================================================================
  const testimonials = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.dot');
  let currentSlide = 0;
  let testimonialInterval;
  
  const showSlide = (index) => {
    testimonials.forEach((card, idx) => {
      if (idx === index) {
        card.classList.add('active');
        dots[idx].classList.add('active');
      } else {
        card.classList.remove('active');
        dots[idx].classList.remove('active');
      }
    });
    currentSlide = index;
  };
  
  const nextSlide = () => {
    let nextIndex = currentSlide + 1;
    if (nextIndex >= testimonials.length) {
      nextIndex = 0;
    }
    showSlide(nextIndex);
  };
  
  const startAutoplay = () => {
    stopAutoplay();
    testimonialInterval = setInterval(nextSlide, 5000);
  };
  
  const stopAutoplay = () => {
    if (testimonialInterval) {
      clearInterval(testimonialInterval);
    }
  };
  
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      startAutoplay(); // Reset timer on interaction
    });
  });
  
  if (testimonials.length > 0) {
    startAutoplay();
  }

  // ==========================================================================
  // STATISTICS COUNTER ANIMATION
  // ==========================================================================
  const statNumbers = document.querySelectorAll('.stat-number');
  
  const animateCounter = (element) => {
    const target = parseInt(element.getAttribute('data-target'), 10);
    const duration = 1500; // 1.5 seconds
    const startTime = performance.now();
    
    const updateCount = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function: easeOutQuad
      const easedProgress = progress * (2 - progress);
      const currentVal = Math.floor(easedProgress * target);
      
      element.textContent = currentVal + '+';
      
      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        element.textContent = target + '+';
      }
    };
    
    requestAnimationFrame(updateCount);
  };
  
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        statsObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.5
  });
  
  statNumbers.forEach(num => statsObserver.observe(num));

  // ==========================================================================
  // FAQ ACCORDION TRANSITION
  // ==========================================================================
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');
    
    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close other open FAQs
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-content').style.maxHeight = '0px';
          otherItem.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
        }
      });
      
      if (isActive) {
        item.classList.remove('active');
        content.style.maxHeight = '0px';
        trigger.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('active');
        // Set dynamic scrollHeight for smooth transition
        content.style.maxHeight = `${content.scrollHeight}px`;
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ==========================================================================
  // FLOATING BUTTONS & MOBILE CTA SCROLL EVENTS
  // ==========================================================================
  const stickyCta = document.getElementById('stickyBottomCta');
  
  window.addEventListener('scroll', () => {
    const threshold = 400;
    
    // Toggle Mobile Sticky bottom CTA
    if (stickyCta) {
      if (window.scrollY > threshold) {
        stickyCta.classList.add('visible');
      } else {
        stickyCta.classList.remove('visible');
      }
    }
  });

  // ==========================================================================
  // CONTACT FORM SIMULATION
  // ==========================================================================
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Simple validation
      const name = document.getElementById('formName').value.trim();
      const email = document.getElementById('formEmail').value.trim();
      const phone = document.getElementById('formPhone').value.trim();
      const message = document.getElementById('formMessage').value.trim();
      
      if (!name || !email || !phone || !message) {
        alert('Please fill out all required fields.');
        return;
      }
      
      // Simulate success
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      submitBtn.textContent = 'Sending Enquiry...';
      submitBtn.disabled = true;
      
      setTimeout(() => {
        // Clear form
        contactForm.reset();
        
        // Show success visual card
        submitBtn.textContent = 'Enquiry Sent Successfully';
        submitBtn.style.backgroundColor = '#25D366'; // Green success color
        submitBtn.style.borderColor = '#25D366';
        
        // Reset label layouts
        const labels = contactForm.querySelectorAll('.form-label');
        labels.forEach(lbl => {
          lbl.style.color = '';
        });
        
        // Reset button after 3 seconds
        setTimeout(() => {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
          submitBtn.style.backgroundColor = '';
          submitBtn.style.borderColor = '';
        }, 3000);
        
      }, 1500);
    });
  }
});
