// ==========================================================================
// Ahmed Mohamed Zaki - High-End Interactive & Animated Portfolio Logic
// Features: Canvas Particle Network, Scroll Reveal, Theme Toggle, 3D ID Card,
// Bilingual Portfolio Assistant, Spotlight Mouse Effect, and Chart.js BI Simulation
// ==========================================================================

(function applyInitialTheme() {
  try {
    const savedTheme = localStorage.getItem('portfolio_theme');
    if (savedTheme === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  } catch (err) {
    document.documentElement.classList.add('dark');
  }
})();

document.addEventListener('DOMContentLoaded', () => {

  // 1. Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 1b. Theme Toggle (Dark / Light Mode persisted in localStorage)
  initThemeToggle();

  // 1c. Interactive 3D Flippable Analyst ID Card
  initFlipIdCard();

  // 1d. Bilingual Floating Portfolio AI Assistant
  initPortfolioAssistant();

  // 2. Interactive Data Network Canvas in Hero
  initParticleNetwork();

  // 3. Static Hero Headline (No JS truncation for recruiters/crawlers)
  // initTypewriter disabled intentionally to keep H1 always complete.

  // 4. Scroll Reveal Intersection Observer
  initScrollReveal();

  // 5. Dynamic Spotlight Cursor Follower on Cards
  initSpotlightEffect();

  // 6. Interactive 3D Card Tilt
  init3DTilt();

  // 7. Navbar Sticky Scroll Glass Effect
  initNavbarScroll();

  // 8. Mobile Menu Toggle
  initMobileMenu();

  // 9. Interactive Chart.js Simulation
  initChartSimulation();

  // 10. Contact Form & WhatsApp Handlers
  initContactHandlers();

  // 11. Interactive Certificates Gallery & Lightbox Modal
  initCertificatesGallery();

  // 12. Interactive Project Video Demo Modal
  initVideoModal();

  // 13. Projects Page Category Filter Tabs
  initProjectsFilter();
});

// --------------------------------------------------------------------------
// 2. Particle Data Network (Nodes & Connections)
// --------------------------------------------------------------------------
function initParticleNetwork() {
  const canvas = document.getElementById('data-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = canvas.parentElement.offsetWidth);
  let height = (canvas.height = canvas.parentElement.offsetHeight);

  window.addEventListener('resize', () => {
    if (!canvas.parentElement) return;
    width = canvas.width = canvas.parentElement.offsetWidth;
    height = canvas.height = canvas.parentElement.offsetHeight;
  });

  const particleCount = Math.floor(Math.min(width, 1200) / 22);
  const particles = [];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 1.8 + 0.8,
      alpha: Math.random() * 0.5 + 0.2
    });
  }

  let mouse = { x: null, y: null, maxDist: 120 };

  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    if (e.clientY <= rect.bottom) {
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    } else {
      mouse.x = null;
      mouse.y = null;
    }
  });

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      // Mouse attraction
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.maxDist) {
          p.x += (dx / dist) * 0.3;
          p.y += (dy / dist) * 0.3;
        }
      }

      // Draw particle node
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(16, 185, 129, ${p.alpha})`;
      ctx.fill();

      // Connect nearby particles (Graph edges)
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 100) {
          const edgeAlpha = (1 - dist / 100) * 0.15;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(6, 182, 212, ${edgeAlpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

// --------------------------------------------------------------------------
// 3. Dynamic Typewriter Effect
// --------------------------------------------------------------------------
function initTypewriter() {
  const target = document.getElementById('typewriter-text');
  if (!target) return;

  const phrases = [
    "Actionable Business Insights.",
    "Executive Power BI Dashboards.",
    "Star Schema & Scalable Data Models.",
    "Algorithmic Data Solutions."
  ];

  let phraseIdx = 0;
  let charIdx = phrases[0].length;
  let isDeleting = true;
  let typingSpeed = 2400;

  target.textContent = phrases[0];

  function type() {
    const currentPhrase = phrases[phraseIdx];

    if (isDeleting) {
      target.textContent = currentPhrase.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 35;
    } else {
      target.textContent = currentPhrase.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 75;
    }

    if (!isDeleting && charIdx === currentPhrase.length) {
      typingSpeed = 2200; // Pause at end of sentence
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      typingSpeed = 400; // Pause before new sentence
    }

    setTimeout(type, typingSpeed);
  }

  setTimeout(type, typingSpeed);
}

// --------------------------------------------------------------------------
// 4. Scroll Reveal Intersection Observer & Counter Animation
// --------------------------------------------------------------------------
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  function activateElement(el) {
    if (el.classList.contains('active')) return;
    el.classList.add('active');

    // Animate any number counters inside this revealed block
    const counters = el.querySelectorAll('.counter-val');
    counters.forEach(counter => {
      if (!counter.dataset.animated) {
        animateCounter(counter);
        counter.dataset.animated = 'true';
      }
    });

    // Animate any progress bars
    const bars = el.querySelectorAll('.skill-bar-fill');
    bars.forEach(bar => {
      const targetWidth = bar.dataset.targetWidth || '80%';
      bar.style.width = targetWidth;
    });
  }

  // Use threshold: 0 so tall sections on mobile (like 9 stacked certificates) trigger immediately upon entering viewport
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        activateElement(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0,
    rootMargin: '0px 0px 60px 0px'
  });

  reveals.forEach(el => observer.observe(el));

  // Lightweight scroll/resize fallback to guarantee zero blank gaps on mobile browsers
  function checkVisibleFallback() {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    reveals.forEach(el => {
      if (!el.classList.contains('active')) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh + 80 && rect.bottom >= -80) {
          activateElement(el);
          observer.unobserve(el);
        }
      }
    });
  }

  window.addEventListener('scroll', checkVisibleFallback, { passive: true });
  window.addEventListener('resize', checkVisibleFallback, { passive: true });
  checkVisibleFallback();

  // Directly observe skill bars so they always animate even without outer section .reveal
  const allBars = document.querySelectorAll('.skill-bar-fill');
  if (allBars.length > 0) {
    const barObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          bar.style.width = bar.dataset.targetWidth || '80%';
          obs.unobserve(bar);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px 40px 0px' });
    allBars.forEach(bar => barObserver.observe(bar));
  }
}

// Counter Animator
function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const isDecimal = el.dataset.decimal === 'true';
  const duration = 1600;
  const startTime = performance.now();

  function updateCount(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Smooth easeOutCubic
    const easeProgress = 1 - Math.pow(1 - progress, 3);
    const currentVal = easeProgress * target;

    el.textContent = `${prefix}${isDecimal ? currentVal.toFixed(1) : Math.floor(currentVal)}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(updateCount);
    } else {
      el.textContent = `${prefix}${isDecimal ? target.toFixed(1) : target}${suffix}`;
    }
  }

  requestAnimationFrame(updateCount);
}

// --------------------------------------------------------------------------
// 5. Spotlight Cursor Follower on Cards
// --------------------------------------------------------------------------
function initSpotlightEffect() {
  const cards = document.querySelectorAll('.spotlight-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

// --------------------------------------------------------------------------
// 6. Interactive 3D Card Tilt
// --------------------------------------------------------------------------
function init3DTilt() {
  const tiltCards = document.querySelectorAll('.tilt-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      const rotateX = (-y / (rect.height / 2)) * 6;
      const rotateY = (x / (rect.width / 2)) * 6;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

// --------------------------------------------------------------------------
// 7. Navbar Sticky Scroll Glass Effect
// --------------------------------------------------------------------------
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled-nav');
    } else {
      navbar.classList.remove('scrolled-nav');
    }
  });
}

// --------------------------------------------------------------------------
// 8. Mobile Menu Toggle
// --------------------------------------------------------------------------
function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }
}

// --------------------------------------------------------------------------
// 9. Interactive Chart.js Simulation
// --------------------------------------------------------------------------
function initChartSimulation() {
  const ctx = document.getElementById('swvlChart');
  if (!ctx || !window.Chart) return;

  let currentChart = null;

  const revenueData = {
    type: 'bar',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      datasets: [
        {
          label: 'Net Sales ($K)',
          data: [210, 245, 280, 260, 310, 340, 385, 415, 395, 435, 480, 530],
          backgroundColor: 'rgba(16, 185, 129, 0.45)',
          borderColor: '#10b981',
          borderWidth: 2,
          borderRadius: 6,
          yAxisID: 'y'
        },
        {
          label: 'Profit Margin (%)',
          data: [20.5, 21.8, 22.4, 21.9, 23.6, 24.2, 25.4, 26.1, 25.8, 26.9, 27.5, 28.3],
          type: 'line',
          borderColor: '#06b6d4',
          backgroundColor: '#06b6d4',
          tension: 0.35,
          pointRadius: 4,
          pointHoverRadius: 6,
          yAxisID: 'y1'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: {
        duration: 900,
        easing: 'easeOutQuart'
      },
      interaction: {
        mode: 'index',
        intersect: false
      },
      plugins: {
        legend: {
          labels: {
            color: '#94a3b8',
            font: { family: 'Inter', size: 12 }
          }
        },
        tooltip: {
          backgroundColor: '#0B0F19',
          borderColor: '#374151',
          borderWidth: 1,
          titleFont: { family: 'Outfit', size: 13, weight: 'bold' },
          bodyFont: { family: 'Inter', size: 12 },
          padding: 10
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255, 255, 255, 0.05)' },
          ticks: { color: '#64748b', font: { family: 'Fira Code', size: 10 } }
        },
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          grid: { color: 'rgba(255, 255, 255, 0.05)' },
          ticks: { color: '#10b981', font: { family: 'Fira Code', size: 10 } }
        },
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          grid: { drawOnChartArea: false },
          ticks: {
            color: '#06b6d4',
            font: { family: 'Fira Code', size: 10 },
            callback: value => value + '%'
          }
        }
      }
    }
  };

  const regionalData = {
    type: 'doughnut',
    data: {
      labels: ['North America (US/CA)', 'Europe West', 'Middle East Metro', 'Australia & Pacific', 'Latin America'],
      datasets: [{
        data: [44, 25, 16, 9, 6],
        backgroundColor: [
          '#10b981',
          '#06b6d4',
          '#3b82f6',
          '#8b5cf6',
          '#f59e0b'
        ],
        borderWidth: 2,
        borderColor: '#0B0F19',
        hoverOffset: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: {
        animateRotate: true,
        animateScale: true,
        duration: 900
      },
      plugins: {
        legend: {
          position: 'right',
          labels: {
            color: '#cbd5e1',
            font: { family: 'Inter', size: 12 },
            padding: 16
          }
        },
        tooltip: {
          backgroundColor: '#0B0F19',
          borderColor: '#374151',
          borderWidth: 1,
          callbacks: {
            label: function(context) {
              return ` ${context.label}: ${context.raw}% of Territory Volume`;
            }
          }
        }
      }
    }
  };

  currentChart = new Chart(ctx, revenueData);

  const btnRevenue = document.getElementById('btn-revenue');
  const btnRegional = document.getElementById('btn-regional');
  const btnDax = document.getElementById('btn-dax');
  const btnSnapshot = document.getElementById('btn-snapshot');
  const chartView = document.getElementById('chart-view');
  const daxView = document.getElementById('dax-view');
  const snapshotView = document.getElementById('snapshot-view');
  const tabs = [btnRevenue, btnRegional, btnDax, btnSnapshot].filter(Boolean);

  function setActiveTab(activeBtn) {
    tabs.forEach(tab => {
      tab.classList.remove('bg-emerald-500/20', 'text-emerald-400');
      tab.classList.add('text-slate-400');
    });
    activeBtn.classList.add('bg-emerald-500/20', 'text-emerald-400');
    activeBtn.classList.remove('text-slate-400');
  }

  if (btnRevenue) {
    btnRevenue.addEventListener('click', () => {
      setActiveTab(btnRevenue);
      chartView.classList.remove('hidden');
      daxView.classList.add('hidden');
      if (snapshotView) snapshotView.classList.add('hidden');
      if (currentChart) currentChart.destroy();
      currentChart = new Chart(ctx, revenueData);
    });
  }

  if (btnRegional) {
    btnRegional.addEventListener('click', () => {
      setActiveTab(btnRegional);
      chartView.classList.remove('hidden');
      daxView.classList.add('hidden');
      if (snapshotView) snapshotView.classList.add('hidden');
      if (currentChart) currentChart.destroy();
      currentChart = new Chart(ctx, regionalData);
    });
  }

  if (btnDax) {
    btnDax.addEventListener('click', () => {
      setActiveTab(btnDax);
      chartView.classList.add('hidden');
      daxView.classList.remove('hidden');
      if (snapshotView) snapshotView.classList.add('hidden');
    });
  }

  if (btnSnapshot) {
    btnSnapshot.addEventListener('click', () => {
      setActiveTab(btnSnapshot);
      chartView.classList.add('hidden');
      daxView.classList.add('hidden');
      if (snapshotView) snapshotView.classList.remove('hidden');
    });
  }
}

// --------------------------------------------------------------------------
// 10. Contact Form & WhatsApp Handlers
// --------------------------------------------------------------------------
function initContactHandlers() {
  const contactForm = document.getElementById('contact-form');
  const whatsappBtn = document.getElementById('whatsapp-btn');
  const formSuccess = document.getElementById('form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const subjectEl = document.getElementById('contact-subject');
      const customSubject = subjectEl ? subjectEl.value.trim() : '';
      const message = document.getElementById('contact-message').value.trim();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Sending...</span>';
      }

      try {
        const response = await fetch('https://formsubmit.co/ajax/ahmed.alfeeqi@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: name,
            email: email,
            subject: customSubject || 'Portfolio Inquiry',
            message: message,
            _subject: customSubject ? `Portfolio: ${customSubject} — from ${name}` : `Portfolio Inquiry from ${name}`
          })
        });

        if (response.ok) {
          contactForm.reset();
          if (formSuccess) {
            formSuccess.textContent = 'Message sent directly to Ahmed’s inbox! Thank you for reaching out.';
            formSuccess.classList.remove('hidden');
            setTimeout(() => formSuccess.classList.add('hidden'), 6000);
          }
        } else {
          throw new Error('FormSubmit failed');
        }
      } catch (err) {
        const subjectLine = customSubject ? `${customSubject} — ${name}` : `Data Analytics Inquiry from ${name}`;
        const subject = encodeURIComponent(subjectLine);
        const body = encodeURIComponent(`Hi Ahmed,\n\nMy name is ${name} (${email}).\n\n${message}\n\nBest regards,\n${name}`);
        window.location.href = `mailto:ahmed.alfeeqi@gmail.com?subject=${subject}&body=${body}`;
        if (formSuccess) {
          formSuccess.textContent = 'Opening your default email client to send message...';
          formSuccess.classList.remove('hidden');
          setTimeout(() => formSuccess.classList.add('hidden'), 5000);
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }
      }
    });
  }

  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
      const name = document.getElementById('contact-name').value.trim() || 'Visitor';
      const subjectEl = document.getElementById('contact-subject');
      const customSubject = subjectEl ? subjectEl.value.trim() : '';
      const message = document.getElementById('contact-message').value.trim() || 'Hi Ahmed, I saw your Data Analyst portfolio and would like to connect!';
      const subjectPrefix = customSubject ? `Subject: ${customSubject}\n` : '';
      const text = encodeURIComponent(`Hello Ahmed! My name is ${name}.\n${subjectPrefix}${message}`);
      window.open(`https://wa.me/201097175629?text=${text}`, '_blank');
    });
  }
}

// --------------------------------------------------------------------------
// 11. Interactive Certificates Gallery & Lightbox Modal
// --------------------------------------------------------------------------
function initCertificatesGallery() {
  const filterBtns = document.querySelectorAll('.cert-filter-btn');
  const certCards = document.querySelectorAll('.cert-card');
  const modal = document.getElementById('cert-modal');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalIssuer = document.getElementById('modal-issuer');
  const modalDate = document.getElementById('modal-date');
  const modalCounter = document.getElementById('modal-counter');
  const modalPdfLink = document.getElementById('modal-pdf-link');
  const closeBtn = document.getElementById('modal-close-btn');
  const prevBtn = document.getElementById('modal-prev-btn');
  const nextBtn = document.getElementById('modal-next-btn');

  // Filter Buttons Logic
  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
          b.classList.remove('text-slate-950', 'bg-gradient-to-r', 'from-emerald-400', 'to-cyan-400', 'font-semibold', 'shadow-md', 'active');
          b.classList.add('text-slate-400', 'hover:text-white', 'hover:bg-slate-800/60');
        });
        btn.classList.add('text-slate-950', 'bg-gradient-to-r', 'from-emerald-400', 'to-cyan-400', 'font-semibold', 'shadow-md', 'active');
        btn.classList.remove('text-slate-400', 'hover:text-white', 'hover:bg-slate-800/60');

        const filter = btn.getAttribute('data-filter');
        certCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // Build list of certificates for modal carousel
  const triggers = document.querySelectorAll('.cert-img-trigger, .cert-open-btn');
  if (!modal || triggers.length === 0) return;

  const certData = [];
  document.querySelectorAll('.cert-img-trigger').forEach((trigger, idx) => {
    certData.push({
      img: trigger.getAttribute('data-img'),
      title: trigger.getAttribute('data-title'),
      issuer: trigger.getAttribute('data-issuer'),
      date: trigger.getAttribute('data-date'),
      pdf: trigger.getAttribute('data-pdf') || ''
    });
  });

  let currentIndex = 0;

  function renderModalIndex(idx) {
    if (idx < 0) idx = certData.length - 1;
    if (idx >= certData.length) idx = 0;
    currentIndex = idx;

    const item = certData[currentIndex];
    if (!item) return;

    modalImg.src = item.img;
    modalImg.alt = item.title;
    modalTitle.textContent = item.title;
    modalIssuer.textContent = item.issuer;
    modalDate.textContent = item.date;
    modalCounter.textContent = `${currentIndex + 1} / ${certData.length}`;

    if (item.pdf) {
      modalPdfLink.href = item.pdf;
      modalPdfLink.classList.remove('hidden');
      modalPdfLink.classList.add('inline-flex');
    } else {
      modalPdfLink.classList.add('hidden');
      modalPdfLink.classList.remove('inline-flex');
    }
  }

  function openModal(idx) {
    renderModalIndex(idx);
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      modal.classList.remove('opacity-0');
      modal.classList.add('opacity-100');
    });
    if (window.lucide) window.lucide.createIcons();
  }

  function closeModal() {
    modal.classList.remove('opacity-100');
    modal.classList.add('opacity-0');
    setTimeout(() => {
      modal.classList.remove('flex');
      modal.classList.add('hidden');
      document.body.style.overflow = '';
    }, 250);
  }

  // Attach click listeners to cards/triggers
  document.querySelectorAll('.cert-card').forEach((card, cardIndex) => {
    const trigger = card.querySelector('.cert-img-trigger');
    const btn = card.querySelector('.cert-open-btn');

    if (trigger) {
      trigger.addEventListener('click', () => openModal(cardIndex));
    }
    if (btn) {
      btn.addEventListener('click', () => openModal(cardIndex));
    }
  });

  // Modal Controls
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (prevBtn) prevBtn.addEventListener('click', () => renderModalIndex(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderModalIndex(currentIndex + 1));

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (modal.classList.contains('flex')) {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') renderModalIndex(currentIndex - 1);
      if (e.key === 'ArrowRight') renderModalIndex(currentIndex + 1);
    }
  });
}

// --------------------------------------------------------------------------
// 12. Interactive Project Video Demo Modal
// --------------------------------------------------------------------------
function initVideoModal() {
  const videoModal = document.getElementById('video-modal');
  const videoIframe = document.getElementById('video-modal-iframe');
  const videoTitle = document.getElementById('video-modal-title');
  const videoDesc = document.getElementById('video-modal-desc');
  const videoYtLink = document.getElementById('video-modal-yt-link');
  const videoCloseBtn = document.getElementById('video-modal-close-btn');
  const triggers = document.querySelectorAll('.video-trigger');

  if (!videoModal || !videoIframe) return;

  function openVideoModal(videoId, title, desc) {
    if (videoTitle) videoTitle.textContent = title || 'Project Video Walkthrough';
    if (videoDesc) videoDesc.textContent = desc || 'Interactive Demo';
    if (videoYtLink) videoYtLink.href = `https://youtu.be/${videoId}`;
    videoIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;

    videoModal.classList.remove('hidden');
    videoModal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      videoModal.classList.remove('opacity-0');
      videoModal.classList.add('opacity-100');
    });
    if (window.lucide) window.lucide.createIcons();
  }

  window.openProjectVideo = openVideoModal;

  function closeVideoModal() {
    videoModal.classList.remove('opacity-100');
    videoModal.classList.add('opacity-0');
    setTimeout(() => {
      videoIframe.src = '';
      videoModal.classList.remove('flex');
      videoModal.classList.add('hidden');
      document.body.style.overflow = '';
    }, 250);
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.video-trigger');
    if (!trigger) return;
    e.preventDefault();
    e.stopPropagation();
    const videoId = trigger.getAttribute('data-video-id');
    const title = trigger.getAttribute('data-video-title');
    const desc = trigger.getAttribute('data-video-desc');
    if (videoId) {
      openVideoModal(videoId, title, desc);
    }
  });

  if (videoCloseBtn) {
    videoCloseBtn.addEventListener('click', closeVideoModal);
  }

  videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) closeVideoModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && videoModal.classList.contains('flex')) {
      closeVideoModal();
    }
  });
}

// --------------------------------------------------------------------------
// 13. Projects Page Category Filter Tabs
// --------------------------------------------------------------------------
function initProjectsFilter() {
  const filterBtns = document.querySelectorAll('.proj-filter-btn');
  const projectItems = document.querySelectorAll('.project-item');
  if (filterBtns.length === 0 || projectItems.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('text-slate-950', 'bg-gradient-to-r', 'from-emerald-400', 'to-cyan-400', 'font-semibold', 'shadow-md', 'active');
        b.classList.add('text-slate-400', 'hover:text-white', 'hover:bg-slate-800/60', 'font-medium');
      });
      btn.classList.add('text-slate-950', 'bg-gradient-to-r', 'from-emerald-400', 'to-cyan-400', 'font-semibold', 'shadow-md', 'active');
      btn.classList.remove('text-slate-400', 'hover:text-white', 'hover:bg-slate-800/60', 'font-medium');

      const filter = btn.getAttribute('data-proj-filter');
      projectItems.forEach(item => {
        const tags = (item.getAttribute('data-proj-tags') || '').split(/\s+/);
        if (filter === 'all' || tags.includes(filter)) {
          item.style.display = '';
          item.classList.add('active');
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

// --------------------------------------------------------------------------
// 14. Dark / Light Mode Theme Toggle
// --------------------------------------------------------------------------
function initThemeToggle() {
  const buttons = document.querySelectorAll('.theme-toggle-btn');
  if (buttons.length === 0) return;

  function syncThemeIcons() {
    const isDark = document.documentElement.classList.contains('dark');
    buttons.forEach(btn => {
      btn.setAttribute('aria-label', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
      btn.setAttribute('title', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
      btn.innerHTML = isDark
        ? '<i data-lucide="sun" class="w-4 h-4 text-amber-400"></i>'
        : '<i data-lucide="moon" class="w-4 h-4 text-slate-700"></i>';
    });
    if (window.lucide) window.lucide.createIcons();
  }

  syncThemeIcons();

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      try {
        localStorage.setItem('portfolio_theme', isDark ? 'dark' : 'light');
      } catch (err) {
        // Ignore storage write errors in restricted browsing contexts
      }
      syncThemeIcons();
    });
  });
}

// --------------------------------------------------------------------------
// 15. Interactive 3D Flippable Analyst ID Card
// --------------------------------------------------------------------------
function initFlipIdCard() {
  const card = document.getElementById('analyst-id-card');
  if (!card) return;

  function toggleCard() {
    const flipped = card.classList.toggle('is-flipped');
    card.setAttribute('aria-pressed', flipped ? 'true' : 'false');
  }

  card.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;
    toggleCard();
  });

  card.addEventListener('keydown', (e) => {
    if (e.target.closest('a')) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleCard();
    }
  });
}

// --------------------------------------------------------------------------
// 16. Bilingual Floating Portfolio AI Assistant (EN / Egyptian Arabic)
// --------------------------------------------------------------------------
function initPortfolioAssistant() {
  if (document.getElementById('portfolio-assistant-root')) return;

  const root = document.createElement('div');
  root.id = 'portfolio-assistant-root';
  root.innerHTML = `
    <button id="portfolio-assistant-toggle" type="button" aria-label="Open Ahmed's Portfolio Assistant" title="Ask Ahmed's Portfolio Assistant"
      class="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 text-slate-950 shadow-xl shadow-emerald-500/30 hover:scale-105 active:scale-95 transition-transform flex items-center justify-center border border-emerald-300/60">
      <i data-lucide="bot" class="w-6 h-6"></i>
      <span class="absolute top-0.5 right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-slate-950 animate-pulse"></span>
    </button>

    <section id="portfolio-assistant-panel" role="dialog" aria-label="Ahmed's Portfolio Assistant"
      class="assistant-closed fixed bottom-22 bottom-[5.25rem] right-4 sm:right-5 z-50 w-[calc(100vw-2rem)] sm:w-[370px] max-h-[72vh] flex flex-col rounded-2xl bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 shadow-2xl overflow-hidden">
      <div class="px-4 py-3 bg-gradient-to-r from-emerald-500/15 via-cyan-500/10 to-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center font-display font-bold text-slate-950 text-xs shrink-0">
            AA
          </div>
          <div>
            <h3 class="text-sm font-display font-bold text-white leading-tight">Ahmed's Portfolio Assistant</h3>
            <p class="text-[11px] font-mono text-emerald-400">EN / عربي • Instant Portfolio Q&amp;A</p>
          </div>
        </div>
        <button id="assistant-close-btn" type="button" aria-label="Close Assistant" class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
          <i data-lucide="x" class="w-4 h-4"></i>
        </button>
      </div>

      <div id="portfolio-assistant-messages" class="flex-1 overflow-y-auto p-3.5 space-y-3 bg-slate-950/60 text-xs leading-relaxed"></div>

      <div class="px-3 py-2 border-t border-slate-800 flex flex-wrap gap-1.5 bg-slate-900/80">
        <button type="button" class="assistant-chip px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-800 border border-slate-700 text-slate-200 hover:border-emerald-400 transition-colors" data-prompt="Show Ahmed's top projects & metrics">Top Projects</button>
        <button type="button" class="assistant-chip px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-800 border border-slate-700 text-slate-200 hover:border-emerald-400 transition-colors" data-prompt="What is Ahmed's tech stack?">Tech Stack</button>
        <button type="button" class="assistant-chip px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-800 border border-slate-700 text-slate-200 hover:border-emerald-400 transition-colors" data-prompt="Tell me about Ahmed's experience">Experience</button>
        <button type="button" class="assistant-chip px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-800 border border-slate-700 text-slate-200 hover:border-emerald-400 transition-colors" data-prompt="How can I contact Ahmed or download his CV?">CV &amp; Contact</button>
      </div>

      <form id="assistant-form" class="p-2.5 border-t border-slate-800 bg-slate-900 flex items-center gap-2">
        <input id="assistant-input" type="text" autocomplete="off" placeholder="Ask about projects, skills, CV... / اسألني"
          class="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-400">
        <button type="submit" aria-label="Send message" class="p-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 hover:opacity-90 transition-opacity shrink-0">
          <i data-lucide="send" class="w-4 h-4"></i>
        </button>
      </form>
    </section>
  `;

  document.body.appendChild(root);
  if (window.lucide) window.lucide.createIcons();

  const toggleBtn = document.getElementById('portfolio-assistant-toggle');
  const panel = document.getElementById('portfolio-assistant-panel');
  const closeBtn = document.getElementById('assistant-close-btn');
  const messagesEl = document.getElementById('portfolio-assistant-messages');
  const form = document.getElementById('assistant-form');
  const input = document.getElementById('assistant-input');
  const chips = root.querySelectorAll('.assistant-chip');

  function appendUserBubble(text) {
    const wrap = document.createElement('div');
    wrap.className = 'flex justify-end';
    const bubble = document.createElement('div');
    bubble.className = 'max-w-[85%] px-3 py-2 rounded-2xl rounded-br-sm bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-medium break-words';
    bubble.textContent = text;
    wrap.appendChild(bubble);
    messagesEl.appendChild(wrap);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function appendBotBubble(html) {
    const wrap = document.createElement('div');
    wrap.className = 'flex justify-start';
    const bubble = document.createElement('div');
    bubble.className = 'assistant-bot-bubble max-w-[90%] px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-slate-900 border border-slate-800 text-slate-200 space-y-1.5 break-words';
    bubble.innerHTML = html;
    wrap.appendChild(bubble);
    messagesEl.appendChild(wrap);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function getAssistantReply(rawQuery) {
    const q = rawQuery.toLowerCase();
    const isAr = /[\u0600-\u06FF]/.test(rawQuery);

    if (/(project|portfolio|swvl|weather|cairo|sales|store|forecast|ml|crm|star schema|مشاريع|مشروع|داشبورد|تحليل|مبيعات|طقس)/.test(q)) {
      if (isAr) {
        return `<p><strong>أحمد أنجز 5 مشاريع أساسية في تحليل البيانات والـ BI:</strong></p>
          <ul class="list-disc pl-4 space-y-1">
            <li><strong>Store Sales &amp; 2019 ML Forecasting (DEPI):</strong> مبيعات <code>$2.26M</code> (<code>9,799</code> صف)، نموذج Star Schema على PostgreSQL، وتوقع 2019 بقيمة <code>$876,283</code> (نمو <code>+21.4%</code>، و<code>R² = 0.670</code> لنموذج Random Forest).</li>
            <li><strong>Multi-Schema Sales &amp; CRM Power BI:</strong> 5 صفحات، 4 نماذج بيانات، <code>24</code> مقياس DAX، و<code>19</code> علاقة (Superstore <code>$2.30M</code> وCRM بقيمة <code>$68.9K</code>).</li>
            <li><strong>Internet Sales (AdventureWorks):</strong> Star Schema من 6 جداول بمبيعات <code>$3.42M</code> و<code>60.3K+</code> طلب.</li>
            <li><strong>Cairo Weather (2000–2025):</strong> تحليل <code>9,406</code> يوم و54 متغير مناخي عبر Power BI.</li>
            <li><strong>SWVL Operational &amp; Financial Dashboard:</strong> جولة فيديو لتحليل التشغيل والمالية.</li>
          </ul>
          <p><a href="projects.html" class="text-emerald-400 underline font-semibold">شاهد تفاصيل المشاريع ←</a></p>`;
      }
      return `<p><strong>Ahmed has 5 documented Data &amp; BI projects:</strong></p>
        <ul class="list-disc pl-4 space-y-1">
          <li><strong>Store Sales &amp; 2019 ML Forecasting (DEPI):</strong> <code>$2.26M</code> sales across <code>9,799</code> rows, 6-table PostgreSQL Star Schema, Random Forest holdout <code>R² = 0.670</code>, and Gradient Boosting 2019 forecast of <code>$876,283</code> (<code>+21.4% YoY</code>).</li>
          <li><strong>Multi-Schema Sales &amp; CRM Dashboard:</strong> 5 Power BI pages, 4 semantic models, <code>24</code> DAX measures, <code>19</code> relationships (<code>$2.30M</code> Superstore &amp; <code>$68.9K</code> CRM).</li>
          <li><strong>Executive Internet Sales:</strong> 6-table Star Schema (<code>$3.42M</code>, <code>60.3K+</code> orders).</li>
          <li><strong>Cairo Weather Analytics:</strong> <code>9,406</code> daily records (Jan 2000 – Oct 2025).</li>
          <li><strong>SWVL Operational &amp; Financial Dashboard:</strong> Interactive video walkthrough.</li>
        </ul>
        <p><a href="projects.html" class="text-emerald-400 underline font-semibold">Explore all 5 projects →</a></p>`;
    }

    if (/(skill|tool|stack|power bi|sql|python|tableau|looker|lookml|dax|excel|مهارات|ادوات|تولز|مهارة)/.test(q)) {
      if (isAr) {
        return `<p><strong>أهم الأدوات والمهارات التقنية عند أحمد:</strong></p>
          <ul class="list-disc pl-4 space-y-1">
            <li><strong>BI &amp; Visualization:</strong> Power BI (DAX، Power Query، Star Schema)، Tableau، Looker &amp; LookML.</li>
            <li><strong>Data &amp; Programming:</strong> SQL (PostgreSQL، T-SQL)، Python (Pandas، scikit-learn)، Excel.</li>
            <li><strong>Problem Solving:</strong> متأهل 3 مرات لمسابقة البرمجة الجامعية ECPC + اللغة الإنجليزية: Intermediate – B1.</li>
          </ul>`;
      }
      return `<p><strong>Ahmed's core analytics stack:</strong></p>
        <ul class="list-disc pl-4 space-y-1">
          <li><strong>BI &amp; Modeling:</strong> Power BI (DAX, Power Query, Star Schema), Tableau, Looker &amp; LookML, Excel.</li>
          <li><strong>Databases &amp; Code:</strong> SQL (PostgreSQL, T-SQL), Python (Pandas, scikit-learn).</li>
          <li><strong>Problem Solving &amp; Language:</strong> 3x ECPC Qualifier, English (Intermediate – B1).</li>
        </ul>`;
    }

    if (/(experience|work|gdg|ischool|cpc|lead|teach|instructor|mentor|خبرة|شغل|تدريس|تطوع)/.test(q)) {
      if (isAr) {
        return `<p><strong>الخبرات والقيادة التقنية:</strong></p>
          <ul class="list-disc pl-4 space-y-1">
            <li><strong>GDG on Campus Obour:</strong> قائد تراك تحليل البيانات (سبتمبر 2026 – الآن) — تدريب وتوجيه حوالي <code>20</code> طالب.</li>
            <li><strong>iSchool:</strong> مدرب برمجة وتقنية بدوام جزئي On-site (يونيو 2026 – الآن) — تقديم <code>~70</code> سيشن عملي وتدريس <code>~300</code> طالب عبر الدفعات.</li>
            <li><strong>CPC Obour:</strong> مدرب تقني ورئيس الموارد البشرية (2024 – 2025) — تدريب حوالي <code>30</code> طالب.</li>
          </ul>`;
      }
      return `<p><strong>Experience &amp; Leadership highlights:</strong></p>
        <ul class="list-disc pl-4 space-y-1">
          <li><strong>GDG on Campus Obour — Data Analysis Track Lead</strong> (Sep 2026 – Present): Leading workshops &amp; mentoring <code>~20 students</code>.</li>
          <li><strong>iSchool — Coding &amp; Tech Instructor, On-site</strong> (Jun 2026 – Present): Delivered <code>~70</code> hands-on sessions to <code>~300 students across cohorts</code>.</li>
          <li><strong>CPC Obour — Technical Coach &amp; Head of HR</strong> (2024 – 2025): Mentored <code>~30 students</code> in algorithms &amp; recruitment.</li>
        </ul>`;
    }

    if (/(education|degree|university|college|obour|grad|english|b1|تعليم|كلية|جامعة|معهد|انجليزي|تخرج)/.test(q)) {
      if (isAr) {
        return `<p>أحمد طالب بالفرقة الرابعة (Senior) في <strong>معهد العبور العالي للإدارة والحاسبات ونظم المعلومات</strong> — بكالوريوس الإدارة والحاسبات ونظم المعلومات (التخرج المتوقع: <strong>2027</strong>)، القاهرة. مستوى اللغة الإنجليزية: <strong>Intermediate – B1</strong>.</p>`;
      }
      return `<p>Ahmed is a <strong>Senior (4th Year)</strong> student pursuing a <strong>B.Sc. in Management, Computers &amp; Information Systems</strong> at Higher Obour Institute (Expected Graduation: <strong>2027</strong>), Cairo. English proficiency: <strong>Intermediate – B1</strong>.</p>`;
    }

    if (/(cert|badge|ecpc|icpc|ibm|eraasoft|nasa|google|شهادات|شهادة|بادج|مسابقة)/.test(q)) {
      if (isAr) {
        return `<p><strong>أبرز الشهادات والإنجازات:</strong> Google Cloud Skills Boost Looker Skill Badge (+ 6 بادجات، نوفمبر 2026)، دبلومة EraaSoft للتحليل (100 ساعة، يناير 2026)، IBM Data Fundamentals (Credly، سبتمبر 2026)، معسكر Data Engineering (أبريل 2026)، وتأهل 3 مرات لـ ECPC (المركز 174 في 2024، 122 في 2025، 168 في 2026).</p>
          <p><a href="certificates.html" class="text-emerald-400 underline font-semibold">عرض كل الشهادات ←</a></p>`;
      }
      return `<p><strong>Credentials:</strong> Google Cloud Skills Boost Looker Skill Badge (+6 completion badges, Nov 2026), EraaSoft 100-Hour Data Analyst Diploma (Jan 2026), IBM Data Fundamentals via Credly (Sep 2026), Data Engineering Camp (Apr 2026), and 3x ECPC Qualifier (174th 2024, 122nd 2025, 168th 2026).</p>
        <p><a href="certificates.html" class="text-emerald-400 underline font-semibold">Inspect all certificates →</a></p>`;
    }

    if (/(cv|resume|hire|contact|email|phone|whatsapp|linkedin|github|تواصل|وظيفة|سي في|رقم|ايميل|تحميل)/.test(q)) {
      if (isAr) {
        return `<p><strong>طرق التواصل وتحميل السيرة الذاتية:</strong></p>
          <ul class="list-disc pl-4 space-y-1">
            <li><a href="Ahmed-Alfeqi-CV.pdf" download="Ahmed-Alfeqi-CV.pdf" class="text-emerald-400 underline font-semibold">تحميل ATS CV (PDF)</a></li>
            <li><a href="contact.html" class="text-emerald-400 underline font-semibold">صفحة التواصل وإرسال رسالة</a></li>
            <li>إيميل: <a href="mailto:ahmed.alfeeqi@gmail.com" class="text-cyan-400 underline">ahmed.alfeeqi@gmail.com</a></li>
            <li>واتساب / هاتف: <a href="https://wa.me/201097175629" target="_blank" rel="noopener noreferrer" class="text-emerald-400 underline">+20 109 717 5629</a></li>
          </ul>`;
      }
      return `<p><strong>Hire or reach Ahmed directly:</strong></p>
        <ul class="list-disc pl-4 space-y-1">
          <li><a href="Ahmed-Alfeqi-CV.pdf" download="Ahmed-Alfeqi-CV.pdf" class="text-emerald-400 underline font-semibold">Download ATS Resume (PDF)</a></li>
          <li><a href="contact.html" class="text-emerald-400 underline font-semibold">Open Contact Page →</a></li>
          <li>Email: <a href="mailto:ahmed.alfeeqi@gmail.com" class="text-cyan-400 underline">ahmed.alfeeqi@gmail.com</a></li>
          <li>WhatsApp: <a href="https://wa.me/201097175629" target="_blank" rel="noopener noreferrer" class="text-emerald-400 underline">+20 109 717 5629</a></li>
          <li><a href="https://www.linkedin.com/in/ahmed-alfeqi-ab4702295/" target="_blank" rel="noopener noreferrer" class="text-blue-400 underline">LinkedIn</a> · <a href="https://github.com/ahmed-alfeeqe" target="_blank" rel="noopener noreferrer" class="text-slate-300 underline">GitHub</a></li>
        </ul>`;
    }

    if (isAr) {
      return `<p>أهلاً بك! اسألني عن <strong>المشاريع</strong>، <strong>المهارات</strong>، <strong>الخبرات (GDG / iSchool / CPC)</strong>، <strong>الشهادات</strong>، أو <strong>تحميل الـ CV والتواصل</strong>.</p>`;
    }
    return `<p>Hi! I can help with Ahmed's <strong>5 projects</strong>, <strong>tech stack</strong> (Power BI, SQL, Python, Tableau, Looker), <strong>experience</strong> (GDG, iSchool, CPC), <strong>certifications</strong>, or <strong>CV &amp; contact links</strong>. Try a quick topic below!</p>`;
  }

  function handleQuery(text) {
    const clean = text.trim();
    if (!clean) return;
    appendUserBubble(clean);
    const replyHtml = getAssistantReply(clean);
    appendBotBubble(replyHtml);
  }

  appendBotBubble(
    `<p><strong>Welcome! 👋 أهلاً بك!</strong> Ask me in English or Arabic about Ahmed Alfeqi's <strong>projects, skills, experience, certificates, or CV</strong>.</p>`
  );

  function setOpen(shouldOpen) {
    if (shouldOpen) {
      panel.classList.remove('assistant-closed');
      panel.classList.add('assistant-open');
      setTimeout(() => input.focus(), 120);
    } else {
      panel.classList.remove('assistant-open');
      panel.classList.add('assistant-closed');
    }
  }

  toggleBtn.addEventListener('click', () => {
    const isClosed = panel.classList.contains('assistant-closed');
    setOpen(isClosed);
  });

  closeBtn.addEventListener('click', () => setOpen(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('assistant-open')) {
      setOpen(false);
    }
  });

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      handleQuery(chip.getAttribute('data-prompt') || chip.textContent);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value;
    input.value = '';
    handleQuery(val);
  });
}
