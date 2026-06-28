/* ═══════════════════════════════════════════════════════════════
   Beren — Doğum Günü Sürprizi
   Main Application Script
   ═══════════════════════════════════════════════════════════════ */

/* ────────────────────────────────────────────────────────────────
   Fotoğraf Verileri — Kolayca düzenlenebilir
   ──────────────────────────────────────────────────────────────── */
const memories = [
  {
    year: "2022",
    image: "images/2022.jpg",
    text: "Bazı anılar zaman geçtikçe eskimez"
  },
  {
    year: "2024",
    image: "images/2024.jpg",
    text: "AUUUUUUUUUUUUUUUUUUUUU"
  },
  {
    year: "2026",
    image: "images/2026.jpg",
    text: "Ve bugün... yeni bir yaş."
  }
];

/* ────────────────────────────────────────────────────────────────
   DOM Hazır olduğunda başlat
   ──────────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // GSAP ve ScrollTrigger yüklenene kadar bekle
  const waitForGSAP = setInterval(() => {
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      clearInterval(waitForGSAP);
      initApp();
    }
  }, 50);
});

/* ────────────────────────────────────────────────────────────────
   Ana Uygulama Başlatıcı
   ──────────────────────────────────────────────────────────────── */
function initApp() {
  // GSAP ScrollTrigger'ı kaydet
  gsap.registerPlugin(ScrollTrigger);

  // Tüm modülleri başlat
  initPreloader();
  initStarsCanvas();
  initMouseGlow();
  initScrollProgress();
  initMusicPlayer();
  initSplitText();
  initCustomCursor();
  initClickExplosion();
  buildTimeline();
  initHeroAnimations();
  initTimelineAnimations();
  initLetterAnimations();
  initFinaleAnimations();
}

/* ════════════════════════════════════════════════════════════════
   PRELOADER
   ════════════════════════════════════════════════════════════════ */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  function hidePreloader() {
    setTimeout(() => {
      preloader.classList.add('is-hidden');
      // Hero animasyonlarını preloader gizlendikten sonra başlat
      setTimeout(() => {
        startHeroSequence();
      }, 400);
    }, 800);
  }

  // Sayfa çoktan yüklendiyse hemen gizle
  if (document.readyState === 'complete') {
    hidePreloader();
  } else {
    // Yüklenmediyse event bekle
    window.addEventListener('load', hidePreloader);
    
    // Fallback: 5 saniye sonra ne olursa olsun kapat (takılı kalmayı önlemek için)
    setTimeout(() => {
      if (!preloader.classList.contains('is-hidden')) {
        hidePreloader();
      }
    }, 5000);
  }
}

/* ════════════════════════════════════════════════════════════════
   YILDIZLI GÖKYÜZÜ CANVAS
   Performanslı yıldız animasyonu — requestAnimationFrame ile
   ════════════════════════════════════════════════════════════════ */
function initStarsCanvas() {
  const canvas = document.getElementById('stars-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let stars = [];
  let particles = [];
  let animationId;
  let width, height;

  // Canvas boyutunu ayarla
  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  // Yıldızları oluştur
  function createStars() {
    const count = Math.min(Math.floor((width * height) / 8000), 200);
    stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5 + 0.3,
        opacity: Math.random() * 0.8 + 0.2,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinkleOffset: Math.random() * Math.PI * 2,
        drift: (Math.random() - 0.5) * 0.1 // Çok hafif hareket
      });
    }
  }

  // Işık parçacıkları oluştur
  function createParticles() {
    const count = Math.min(Math.floor(width / 60), 15);
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2 + 1,
        opacity: Math.random() * 0.3 + 0.05,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.2,
        hue: Math.random() > 0.5 ? 45 : 250 // Altın veya mor
      });
    }
  }

  // Render döngüsü
  function render(time) {
    ctx.clearRect(0, 0, width, height);

    // Yıldızları çiz
    stars.forEach(star => {
      const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset);
      const currentOpacity = star.opacity * (0.5 + twinkle * 0.5);

      // Çok hafif sürüklenme
      star.x += star.drift;
      if (star.x < 0) star.x = width;
      if (star.x > width) star.x = 0;

      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${currentOpacity})`;
      ctx.fill();
    });

    // Parçacıkları çiz
    particles.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;

      // Ekrandan çıkarsa karşı taraftan gir
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      if (p.y > height + 10) p.y = -10;

      const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3);
      gradient.addColorStop(0, `hsla(${p.hue}, 60%, 70%, ${p.opacity})`);
      gradient.addColorStop(1, 'transparent');

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();
    });

    animationId = requestAnimationFrame(render);
  }

  // Başlat
  resize();
  createStars();
  createParticles();
  animationId = requestAnimationFrame(render);

  // Pencere boyutu değiştiğinde yeniden oluştur
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      resize();
      createStars();
      createParticles();
    }, 200);
  });

  // Sayfa gizlendiğinde animasyonu durdur (performans)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(animationId);
    } else {
      animationId = requestAnimationFrame(render);
    }
  });
}

/* ════════════════════════════════════════════════════════════════
   CUSTOM CURSOR
   Fareyi takip eden pürüzsüz imleç efekti
   ════════════════════════════════════════════════════════════════ */
function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  const follower = document.getElementById('custom-cursor-follower');
  if (!cursor || !follower || window.innerWidth < 769) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let followerX = mouseX;
  let followerY = mouseY;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Asıl nokta anında fareye gitsin
    cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  });

  // Halka pürüzsüz bir şekilde takip etsin (lerp)
  function renderCursor() {
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;

    follower.style.transform = `translate(${followerX}px, ${followerY}px) translate(-50%, -50%)`;

    requestAnimationFrame(renderCursor);
  }

  renderCursor();

  // Fare tıklandığında büyüsün
  document.addEventListener('mousedown', () => {
    follower.style.transform = `translate(${followerX}px, ${followerY}px) translate(-50%, -50%) scale(0.8)`;
  });
  
  document.addEventListener('mouseup', () => {
    follower.style.transform = `translate(${followerX}px, ${followerY}px) translate(-50%, -50%) scale(1)`;
  });
}

/* ════════════════════════════════════════════════════════════════
   CLICK EXPLOSION EFEKTİ
   Tıklanan yerde altın parçacıkların patlaması
   ════════════════════════════════════════════════════════════════ */
function initClickExplosion() {
  if (window.innerWidth < 769) return; // mobilde çok kalabalık olmasın

  document.addEventListener('click', (e) => {
    // 8 adet parçacık oluştur
    const particleCount = 8;
    const colors = ['#C9A96E', '#F8E8C7', '#ffffff', '#8A2BE2']; // Altın, açık altın, beyaz, mor

    for (let i = 0; i < particleCount; i++) {
      createParticle(e.clientX, e.clientY, colors[Math.floor(Math.random() * colors.length)]);
    }
  });

  function createParticle(x, y, color) {
    const el = document.createElement('div');
    el.classList.add('click-particle');
    document.body.appendChild(el);

    // Rastgele boyut (4px - 8px)
    const size = Math.random() * 4 + 4;
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.style.backgroundColor = color;
    el.style.boxShadow = `0 0 10px ${color}`;

    // Başlangıç konumu
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;

    // Rastgele hareket (dağılım açısı ve mesafe)
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 60 + 30; // 30px ile 90px arası dağılım
    
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;

    // GSAP ile animasyon
    gsap.to(el, {
      x: tx,
      y: ty,
      opacity: 0,
      scale: 0.2,
      duration: Math.random() * 0.4 + 0.4, // 0.4 - 0.8 saniye arası
      ease: "power2.out",
      onComplete: () => {
        el.remove();
      }
    });
  }
}

/* ════════════════════════════════════════════════════════════════
   MOUSE GLOW
   Fare hareketine tepki veren parlama efekti
   ════════════════════════════════════════════════════════════════ */
function initMouseGlow() {
  const glow = document.getElementById('mouse-glow');
  if (!glow || window.innerWidth < 769) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let currentX = mouseX;
  let currentY = mouseY;

  // Fare pozisyonunu takip et
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Smooth izleme — lerp ile
  function updateGlow() {
    currentX += (mouseX - currentX) * 0.08;
    currentY += (mouseY - currentY) * 0.08;

    glow.style.left = currentX + 'px';
    glow.style.top = currentY + 'px';

    requestAnimationFrame(updateGlow);
  }

  updateGlow();
}

/* ════════════════════════════════════════════════════════════════
   SCROLL PROGRESS BAR
   Üstteki altın rengi ilerleme çubuğu
   ════════════════════════════════════════════════════════════════ */
function initScrollProgress() {
  const bar = document.querySelector('.scroll-progress__bar');
  if (!bar) return;

  // ScrollTrigger ile ilerleme çubuğunu güncelle
  ScrollTrigger.create({
    trigger: document.body,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
      bar.style.width = (self.progress * 100) + '%';
    }
  });
}

/* ════════════════════════════════════════════════════════════════
   TIMELINE OLUŞTUR
   memories dizisinden HTML oluştur
   ════════════════════════════════════════════════════════════════ */
function buildTimeline() {
  const container = document.getElementById('timeline-container');
  if (!container) return;

  memories.forEach((memory, index) => {
    const item = document.createElement('div');
    item.className = 'memory';
    item.setAttribute('data-index', index);

    item.innerHTML = `
      <div class="memory__image-wrapper">
        <img
          class="memory__image"
          src="${memory.image}"
          alt="${memory.year} yılından bir anı"
          loading="lazy"
          decoding="async"
          onload="this.classList.add('is-loaded')"
          onerror="this.style.display='none'"
        />
      </div>
      <div class="memory__content">
        <span class="memory__year">${memory.year}</span>
        <div class="memory__divider" aria-hidden="true"></div>
        <p class="memory__text">${memory.text}</p>
      </div>
    `;

    container.appendChild(item);
  });
}

/* ════════════════════════════════════════════════════════════════
   ARKA PLAN MÜZİĞİ
   Play/pause ile kontrollü, fade-in ses yükselme
   ════════════════════════════════════════════════════════════════ */
function initMusicPlayer() {
  const audio = document.getElementById('bg-music');
  const toggle = document.getElementById('music-toggle');
  if (!audio || !toggle) return;

  let isPlaying = false;

  // Ses seviyesini 0'dan başlat, fade-in yapacağız
  audio.volume = 0;

  // Ses yükseltme animasyonu (fade-in)
  function fadeInVolume(targetVolume, duration) {
    const startVolume = audio.volume;
    const startTime = performance.now();

    function step(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-in-out
      const eased = progress < 0.5
        ? 2 * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;

      audio.volume = startVolume + (targetVolume - startVolume) * eased;

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  // Ses azaltma animasyonu (fade-out)
  function fadeOutVolume(duration) {
    const startVolume = audio.volume;
    const startTime = performance.now();

    function step(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = progress < 0.5
        ? 2 * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;

      audio.volume = startVolume * (1 - eased);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        audio.pause();
      }
    }

    requestAnimationFrame(step);
  }

  // Toggle butonu
  toggle.addEventListener('click', () => {
    if (isPlaying) {
      // Fade-out yap ve durdur
      fadeOutVolume(800);
      toggle.classList.remove('is-playing');
      isPlaying = false;
    } else {
      // Çal ve fade-in yap
      audio.play().then(() => {
        fadeInVolume(0.4, 1500);
        toggle.classList.add('is-playing');
        isPlaying = true;
      }).catch(() => {
        // Tarayıcı autoplay engeli — sessizce geç
      });
    }
  });
}

/* ════════════════════════════════════════════════════════════════
   SPLIT TEXT
   Hero ismini harf harf ayırıp span'lara dönüştür
   ════════════════════════════════════════════════════════════════ */
function initSplitText() {
  const nameEl = document.getElementById('hero-name');
  if (!nameEl) return;

  const text = 'AUUUUUUUUU';

  // Her karakteri ayrı bir span'a sar
  text.split('').forEach(char => {
    const span = document.createElement('span');
    span.className = 'hero__char';

    if (char === ' ') {
      span.classList.add('hero__char--space');
      span.innerHTML = '&nbsp;';
    } else {
      span.textContent = char;
    }

    nameEl.appendChild(span);
  });
}

/* ════════════════════════════════════════════════════════════════
   HERO ANİMASYONLARI
   Sinematik açılış sekansı — harf harf beliren isim
   ════════════════════════════════════════════════════════════════ */
let heroTimeline;

function initHeroAnimations() {
  // Timeline oluştur ama otomatik başlatma
  heroTimeline = gsap.timeline({ paused: true });

  const chars = document.querySelectorAll('.hero__char');

  heroTimeline
    // İlk alıntı: fade-in
    .to('.hero__quote--first', {
      opacity: 1,
      duration: 1.8,
      ease: 'power2.inOut'
    })
    // Bekle
    .to({}, { duration: 2 })
    // İlk alıntı: fade-out
    .to('.hero__quote--first', {
      opacity: 0,
      duration: 1,
      ease: 'power2.inOut'
    })
    // İkinci alıntı: fade-in
    .to('.hero__quote--second', {
      opacity: 1,
      duration: 1.8,
      ease: 'power2.inOut'
    })
    // Bekle
    .to({}, { duration: 1.5 })
    // İkinci alıntı: fade-out
    .to('.hero__quote--second', {
      opacity: 0,
      duration: 1,
      ease: 'power2.inOut'
    })
    // İsim: harf harf sinematik şekilde gelsin
    .to(chars, {
      opacity: 1,
      y: 0,
      rotateX: 0,
      duration: 0.8,
      stagger: 0.06,
      ease: 'back.out(1.4)'
    })
    // Alt yazı
    .to('.hero__subtitle', {
      opacity: 1,
      duration: 1.2,
      ease: 'power2.inOut'
    }, '-=0.3')
    // Scroll CTA
    .to('.hero__scroll-cta', {
      opacity: 1,
      duration: 1,
      ease: 'power2.inOut'
    }, '-=0.3');
}

function startHeroSequence() {
  if (heroTimeline) {
    heroTimeline.play();
  }
}

/* ════════════════════════════════════════════════════════════════
   TIMELINE ANİMASYONLARI
   Scroll ile tetiklenen fotoğraf geçişleri
   ════════════════════════════════════════════════════════════════ */
function initTimelineAnimations() {
  // Timeline başlık animasyonu
  gsap.from('.timeline__intro', {
    scrollTrigger: {
      trigger: '.timeline__intro',
      start: 'top 80%',
      end: 'top 40%',
      toggleActions: 'play none none reverse'
    },
    opacity: 0,
    y: 60,
    duration: 1.2,
    ease: 'power3.out'
  });

  // Her anı kartı için animasyon
  document.querySelectorAll('.memory').forEach((memory, index) => {
    const imageWrapper = memory.querySelector('.memory__image-wrapper');
    const content = memory.querySelector('.memory__content');
    const year = memory.querySelector('.memory__year');
    const divider = memory.querySelector('.memory__divider');
    const text = memory.querySelector('.memory__text');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: memory,
        start: 'top 75%',
        end: 'top 25%',
        toggleActions: 'play none none reverse'
      }
    });

    // Kartı görünür yap
    tl.to(memory, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out'
    });

    // Fotoğraf: blur + zoom animasyonu
    tl.from(imageWrapper, {
      scale: 0.9,
      opacity: 0,
      filter: 'blur(10px)',
      duration: 1,
      ease: 'power3.out'
    }, '-=0.6');

    // Yıl
    tl.from(year, {
      opacity: 0,
      x: index % 2 === 0 ? 40 : -40,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.6');

    // Çizgi
    tl.from(divider, {
      width: 0,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out'
    }, '-=0.4');

    // Açıklama metni
    tl.from(text, {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: 'power2.out'
    }, '-=0.3');

    // Parallax efekti
    gsap.to(imageWrapper, {
      scrollTrigger: {
        trigger: memory,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      },
      y: -30,
      ease: 'none'
    });
  });
}

/* ════════════════════════════════════════════════════════════════
   MEKTUP ANİMASYONLARI
   Scroll ile satır satır beliren mektup
   ════════════════════════════════════════════════════════════════ */
function initLetterAnimations() {
  // Kart genel animasyonu
  gsap.from('.glass-card', {
    scrollTrigger: {
      trigger: '.section--letter',
      start: 'top 70%',
      end: 'top 30%',
      toggleActions: 'play none none reverse'
    },
    opacity: 0,
    y: 80,
    scale: 0.95,
    duration: 1.2,
    ease: 'power3.out'
  });

  // Başlık animasyonu
  gsap.from('.letter__heading', {
    scrollTrigger: {
      trigger: '.letter__heading',
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    },
    opacity: 0,
    x: -30,
    duration: 1,
    ease: 'power3.out'
  });

  // Her mektup satırı ayrı ayrı belirsin
  document.querySelectorAll('.letter__line').forEach((line, index) => {
    gsap.to(line, {
      scrollTrigger: {
        trigger: line,
        start: 'top 85%',
        end: 'top 60%',
        toggleActions: 'play none none reverse'
      },
      opacity: 1,
      y: 0,
      duration: 0.8,
      delay: index * 0.05,
      ease: 'power2.out'
    });
  });

  // İmza animasyonu
  gsap.to('.letter__signature', {
    scrollTrigger: {
      trigger: '.letter__signature',
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    },
    opacity: 1,
    y: 0,
    duration: 1,
    ease: 'power3.out'
  });
}

/* ════════════════════════════════════════════════════════════════
   FİNAL ANİMASYONLARI
   Kek, son mesaj ve konfeti
   ════════════════════════════════════════════════════════════════ */
function initFinaleAnimations() {
  const finaleTl = gsap.timeline({
    scrollTrigger: {
      trigger: '.section--finale',
      start: 'top 60%',
      toggleActions: 'play none none reverse'
    }
  });

  // Kek emoji
  finaleTl.to('.finale__cake', {
    opacity: 1,
    scale: 1,
    duration: 1,
    ease: 'back.out(1.7)'
  });

  // Başlık
  finaleTl.to('.finale__title', {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: 'power3.out'
  }, '-=0.3');

  // Söz
  finaleTl.to('.finale__promise', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power2.out'
  }, '-=0.3');

  // İmza
  finaleTl.to('.finale__sign', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power2.out'
  }, '-=0.2');

  // Konfeti başlat
  finaleTl.add(() => {
    launchConfetti();
  }, '-=0.3');
}

/* ════════════════════════════════════════════════════════════════
   KONFETİ SİSTEMİ
   Canvas tabanlı konfeti efekti — 2-3 saniye sürer
   ════════════════════════════════════════════════════════════════ */
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const section = canvas.parentElement;

  canvas.width = section.offsetWidth;
  canvas.height = section.offsetHeight;

  const confettiPieces = [];
  const colors = [
    '#c9a96e', '#dfc69a', '#6c3fa0', '#8b5fc7',
    '#2a4494', '#4a6bd4', '#ffffff', '#e8e6e3'
  ];

  // Konfeti parçalarını oluştur
  const PIECE_COUNT = 120;
  for (let i = 0; i < PIECE_COUNT; i++) {
    confettiPieces.push({
      x: canvas.width / 2 + (Math.random() - 0.5) * canvas.width * 0.6,
      y: -20 - Math.random() * 100,
      width: Math.random() * 10 + 5,
      height: Math.random() * 6 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 8,
      speedX: (Math.random() - 0.5) * 4,
      speedY: Math.random() * 3 + 2,
      gravity: 0.05 + Math.random() * 0.03,
      opacity: 1,
      fadeRate: 0.003 + Math.random() * 0.002
    });
  }

  let confettiActive = true;
  let startTime = Date.now();
  const CONFETTI_DURATION = 3000; // 3 saniye

  function animateConfetti() {
    if (!confettiActive) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const elapsed = Date.now() - startTime;
    const progress = Math.min(elapsed / CONFETTI_DURATION, 1);

    let activeCount = 0;

    confettiPieces.forEach(piece => {
      if (piece.opacity <= 0) return;
      activeCount++;

      // Fizik güncelle
      piece.x += piece.speedX;
      piece.speedY += piece.gravity;
      piece.y += piece.speedY;
      piece.rotation += piece.rotationSpeed;

      // Solma — süre dolunca başlasın
      if (progress > 0.5) {
        piece.opacity -= piece.fadeRate * 2;
      }

      // Çiz
      ctx.save();
      ctx.translate(piece.x, piece.y);
      ctx.rotate((piece.rotation * Math.PI) / 180);
      ctx.globalAlpha = Math.max(0, piece.opacity);
      ctx.fillStyle = piece.color;
      ctx.fillRect(-piece.width / 2, -piece.height / 2, piece.width, piece.height);
      ctx.restore();
    });

    if (activeCount > 0 && elapsed < CONFETTI_DURATION + 2000) {
      requestAnimationFrame(animateConfetti);
    } else {
      // Temizle
      confettiActive = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  requestAnimationFrame(animateConfetti);
}

/* ════════════════════════════════════════════════════════════════
   YARDIMCI FONKSİYONLAR
   ════════════════════════════════════════════════════════════════ */

// Sayfa boyutlandırması değiştiğinde ScrollTrigger'ı güncelle
let refreshTimeout;
window.addEventListener('resize', () => {
  clearTimeout(refreshTimeout);
  refreshTimeout = setTimeout(() => {
    ScrollTrigger.refresh();
  }, 300);
});
