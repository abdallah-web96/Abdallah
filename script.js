

/* ==========================================
   ABDALLAH KHALID PORTFOLIO - SCRIPT.JS
   Premium Interactive Portfolio
   ========================================== */

// ==========================================
// LANGUAGE DATA
// ==========================================
const translations = {
  en: {
    'nav-about': 'About',
    'nav-skills': 'Skills',
    'nav-projects': 'Projects',
    'nav-certificates': 'Certificates',
    'nav-blog': 'Blog',
    'nav-contact': 'Contact',
    'hero-badge': 'Student Developer & Creative Designer',
    'hero-hi': "Hi, I'm",
    'hero-desc': 'Passionate about building beautiful, functional, and user-friendly digital experiences. I blend creativity with code to bring ideas to life.',
    'btn-projects': 'View Projects',
    'btn-contact': 'Get In Touch',
    'btn-cv': 'Download CV',
    'stat-projects': 'Projects',
    'stat-skills': 'Skills',
    'stat-hours': 'Hours',
    'stat-visitors': 'Visitors',
    'scroll-down': 'Scroll Down',
    'tag-about': 'About Me',
    'title-about': 'Who I Am',
    'subtitle-about': 'My journey, my passion, my vision',
    'about-who-title': 'Who I Am',
    'about-who-text': "I'm Abdallah Khalid, a dedicated student developer with a burning passion for technology and design. I believe in the power of code to transform ideas into reality and make a positive impact on the world.",
    'about-journey-title': 'My Learning Journey',
    'about-journey-text': 'My journey began with curiosity about how websites work. From my first "Hello World" to building full-stack applications, every step has been a thrilling adventure of discovery, challenges, and growth.',
    'about-goals-title': 'My Goals',
    'about-goals-text': 'I aim to become a world-class developer who creates meaningful digital experiences. My goal is to master modern technologies, contribute to open-source, and inspire others to start their coding journey.',
    'tag-skills': 'My Arsenal',
    'title-skills': 'Skills & Expertise',
    'subtitle-skills': 'Technologies I work with',
    'skill-webdev': 'Web Development',
    'skill-design': 'Designing',
    'skill-creativity': 'Creativity',
    'tag-qualities': 'Character',
    'title-qualities': 'Personal Qualities',
    'subtitle-qualities': 'What defines me as a person',
    'quality-calm': 'Calm',
    'quality-trust': 'Trustworthy',
    'quality-intelligent': 'Intelligent',
    'quality-funny': 'Funny',
    'quality-helpful': 'Helpful',
    'tag-hobbies': 'Interests',
    'title-hobbies': 'Hobbies & Passions',
    'subtitle-hobbies': 'What I love to do in my free time',
    'hobby-football': 'Football',
    'hobby-coding': 'Coding',
    'hobby-designing': 'Designing',
    'hobby-learning': 'Learning',
    'hobby-problem': 'Problem Solving',
    'tag-education': 'Education',
    'title-education': 'Learning Journey',
    'subtitle-education': 'My path of knowledge and growth',
    'edu-current': 'Present',
    'edu-current-title': 'Student Developer',
    'edu-current-desc': 'Currently studying and mastering web development, programming, and design. Building real-world projects every day.',
    'edu-past': 'Past',
    'edu-past-title': 'Started Coding Journey',
    'edu-past-desc': 'Discovered the world of programming and fell in love with creating things with code.',
    'edu-future': 'Future',
    'edu-future-title': 'Full-Stack Developer',
    'edu-future-desc': 'Aiming to become a professional full-stack developer with expertise in modern frameworks and technologies.',
    'tag-projects': 'Portfolio',
    'title-projects': 'My Projects',
    'subtitle-projects': "Things I've built with passion",
    'filter-all': 'All',
    'filter-web': 'Web',
    'filter-design': 'Design',
    'filter-app': 'App',
    'project-portfolio-desc': 'A premium personal portfolio showcasing skills, projects, and creative work with modern animations.',
    'project-landing-desc': 'A stunning landing page with smooth animations, responsive design, and conversion-focused layout.',
    'project-business-desc': 'A professional business website with modern UI, contact forms, and SEO optimization.',
    'tag-certificates': 'Achievements',
    'title-certificates': 'Certificates',
    'subtitle-certificates': 'Recognitions and accomplishments',
    'cert-html': 'HTML Fundamentals',
    'cert-html-desc': 'Mastered the building blocks of the web',
    'cert-css': 'CSS Styling',
    'cert-css-desc': 'Learned to style beautiful web pages',
    'cert-js': 'JavaScript Basics',
    'cert-js-desc': 'Started the journey into programming logic',
    'cert-responsive': 'Responsive Design',
    'cert-responsive-desc': 'Building websites that work everywhere',
    'cert-completed': 'Completed',
    'tag-stats': 'Numbers',
    'title-stats': 'Statistics',
    'subtitle-stats': 'By the numbers',
    'tag-testimonials': 'Reviews',
    'title-testimonials': 'Testimonials',
    'subtitle-testimonials': 'What people say about me',
    'testimonial-1': '"Abdallah is an incredibly talented and dedicated student. His passion for coding is contagious, and he consistently delivers high-quality work."',
    'testimonial-1-name': 'Teacher',
    'testimonial-1-role': 'Computer Science Instructor',
    'testimonial-2': '"Working with Abdallah on projects has been amazing. His creative, reliable, and always brings fresh ideas to the project."',
    'testimonial-2-name': 'Friend',
    'testimonial-2-role': 'Fellow Developer',
    'testimonial-3': '"His attention to detail and design sense is remarkable for someone his age. Abdallah has a bright future ahead in tech."',
    'testimonial-3-name': 'Mentor',
    'testimonial-3-role': 'Senior Developer',
    'tag-blog': 'Blog',
    'title-blog': 'Latest Articles',
    'subtitle-blog': 'Thoughts on coding and learning',
    'blog-1-title': 'My First Steps in Web Development',
    'blog-1-desc': 'How I started my journey into the world of web development and what I learned along the way.',
    'blog-2-title': 'Why I Love Problem Solving',
    'blog-2-desc': 'The joy of breaking down complex problems and finding elegant solutions through code.',
    'blog-3-title': 'Building My Portfolio from Scratch',
    'blog-3-desc': 'The process, challenges, and excitement of creating this very portfolio website.',
    'read-more': 'Read More',
    'tag-contact': 'Contact',
    'title-contact': 'Get In Touch',
    'subtitle-contact': "Let's create something amazing together",
    'contact-whatsapp': 'WhatsApp',
    'contact-email': 'Email',
    'contact-qr': 'QR Code',
    'btn-generate': 'Generate QR',
    'form-name': 'Your Name',
    'form-email': 'Your Email',
    'form-subject': 'Subject',
    'form-message': 'Your Message',
    'btn-send': 'Send Message',
    'qr-title': 'Website QR Code',
    'qr-desc': 'Scan to visit my portfolio',
    'footer-desc': 'Student Developer & Creative Designer. Building the future, one line of code at a time.',
    'footer-quick': 'Quick Links',
    'footer-social': 'Connect',
    'footer-copy': '\\u00A9 2026 Abdallah Khalid. All rights reserved.',
    'ai-title': 'AI Assistant',
    'ai-online': 'Online',
    'ai-greeting': "Hello! I'm your AI assistant. How can I help you explore Abdallah's portfolio today?",
    'ai-placeholder': 'Ask me anything...',
  },
  sw: {
    'nav-about': 'Kuhusu',
    'nav-skills': 'Ujuzi',
    'nav-projects': 'Miradi',
    'nav-certificates': 'Vyeti',
    'nav-blog': 'Blogu',
    'nav-contact': 'Wasiliana',
    'hero-badge': 'Mwanafunzi Msimbo & Mubuni Mwumbaji',
    'hero-hi': 'Habari, Mimi ni',
    'hero-desc': 'Nina shauku ya kujenga uzoefu wa kidigitali mzuri, wa kazi, na wa kirafiki. Ninaunganisha ubunifu na msimbo kuiletea maisha fikra.',
    'btn-projects': 'Tazama Miradi',
    'btn-contact': 'Wasiliana',
    'btn-cv': 'Pakua CV',
    'stat-projects': 'Miradi',
    'stat-skills': 'Ujuzi',
    'stat-hours': 'Masaa',
    'stat-visitors': 'Wageni',
    'scroll-down': 'Nenda Chini',
    'tag-about': 'Kuhusu Mimi',
    'title-about': 'Nani Mimi',
    'subtitle-about': 'Safari yangu, shauku yangu, maono yangu',
    'about-who-title': 'Nani Mimi',
    'about-who-text': 'Mimi ni Abdallah Khalid, mwanafunzi msimbo mwenye shauku kubwa kwa teknolojia na ubunifu. Ninaamini katika nguvu ya msimbo kubadilisha fikra kuwa ukweli na kuathiri dunia kwa njia chanya.',
    'about-journey-title': 'Safari Yangu ya Kujifunza',
    'about-journey-text': 'Safari yangu ilianza na uelewa wa jinsi tovuti zinavyofanya kazi. Kutoka "Hello World" yangu ya kwanza hadi kujenga programu kamili, kila hatua imekuwa safari ya kuvutia ya ugunduzi, changamoto, na ukuaji.',
    'about-goals-title': 'Malengo Yangu',
    'about-goals-text': 'Ninalenga kuwa msimbo wa daraja la dunia anayeunda uzoefu wa kidigitali wa maana. Lengo langu ni kujua teknolojia za kisasa, kuchangia open-source, na kuwahamasisha wengine kuanza safari yao ya uwekaji msimbo.',
    'tag-skills': 'Silaha Zangu',
    'title-skills': 'Ujuzi na Ujuzi',
    'subtitle-skills': 'Teknolojia ninazotumia',
    'skill-webdev': 'Maendeleo ya Tovuti',
    'skill-design': 'Ubunifu',
    'skill-creativity': 'Ubunifu',
    'tag-qualities': 'Tabia',
    'title-qualities': 'Sifa za Kibinafsi',
    'subtitle-qualities': 'Kile kinichofafanua kama mtu',
    'quality-calm': 'Mpole',
    'quality-trust': 'Muaminifu',
    'quality-intelligent': 'Mwenye Akili',
    'quality-funny': 'Mcheshi',
    'quality-helpful': 'Msaidizi',
    'tag-hobbies': 'Mapenzi',
    'title-hobbies': 'Mapenzi na Shauku',
    'subtitle-hobbies': 'Ninachopenda kufanya wakati wa bure',
    'hobby-football': 'Mpira wa Miguu',
    'hobby-coding': 'Uwekaji Msimbo',
    'hobby-designing': 'Ubunifu',
    'hobby-learning': 'Kujifunza',
    'hobby-problem': 'Kutatua Matatizo',
    'tag-education': 'Elimu',
    'title-education': 'Safari ya Kujifunza',
    'subtitle-education': 'Njia yangu ya maarifa na ukuaji',
    'edu-current': 'Sasa Hivi',
    'edu-current-title': 'Mwanafunzi Msimbo',
    'edu-current-desc': 'Ninajifunza na kujua maendeleo ya tovuti, uwekaji msimbo, na ubunifu. Nikijenga miradi ya uhalisia kila siku.',
    'edu-past': 'Zamani',
    'edu-past-title': 'Nilianza Safari ya Msimbo',
    'edu-past-desc': 'Niligundua ulimwengu wa uwekaji msimbo na nikapenda kuunda vitu kwa msimbo.',
    'edu-future': 'Baadaye',
    'edu-future-title': 'Msimbo wa Full-Stack',
    'edu-future-desc': 'Ninalenga kuwa msimbo wa full-stack mtaalamu mwenye ujuzi wa frameworks na teknolojia za kisasa.',
    'tag-projects': 'Kazi Zangu',
    'title-projects': 'Miradi Yangu',
    'subtitle-projects': 'Mambo niliyojenga kwa shauku',
    'filter-all': 'Zote',
    'filter-web': 'Tovuti',
    'filter-design': 'Ubunifu',
    'filter-app': 'Programu',
    'project-portfolio-desc': 'Portfolio ya kibinafsi ya kipekee inayoonyesha ujuzi, miradi, na kazi ya ubunifu na animations za kisasa.',
    'project-landing-desc': 'Ukurasa wa kukodisha wa kushangaza na animations laini, design ya responsive, na mpangilio wa kuzalisha.',
    'project-business-desc': 'Tovuti ya biashara ya kitaalamu na UI ya kisasa, fomu za mawasiliano, na SEO optimization.',
    'tag-certificates': 'Mafanikio',
    'title-certificates': 'Vyeti',
    'subtitle-certificates': 'Ufafanuzi na mafanikio',
    'cert-html': 'Misingi ya HTML',
    'cert-html-desc': 'Nilijua misingi ya kujenga tovuti',
    'cert-css': 'Ustadi wa CSS',
    'cert-css-desc': 'Nilijifunza kupamba kurasa za tovuti',
    'cert-js': 'Misingi ya JavaScript',
    'cert-js-desc': 'Nilianza safari ya mantiki ya uwekaji msimbo',
    'cert-responsive': 'Design ya Responsive',
    'cert-responsive-desc': 'Kujenga tovuti zinazofanya kazi kila mahali',
    'cert-completed': 'Imekamilika',
    'tag-stats': 'Namba',
    'title-stats': 'Takwimu',
    'subtitle-stats': 'Kwa idadi',
    'tag-testimonials': 'Maoni',
    'title-testimonials': 'Ushuhuda',
    'subtitle-testimonials': 'Watu wanasema nini kuhusu mimi',
    'testimonial-1': '"Abdallah ni mwanafunzi wa kipekee mwenye bidii. Shauku yake kwa uwekaji msimbo ni ya kuambukiza, na daima anatoa kazi ya ubora wa juu."',
    'testimonial-1-name': 'Mwalimu',
    'testimonial-1-role': 'Mwalimu wa Sayansi ya Kompyuta',
    'testimonial-2': '"Kufanya kazi na Abdallah katika miradi imekuwa ya kushangaza. Ni mwumbaji, mwaminifu, na daima analeta mawazo mapya."',
    'testimonial-2-name': 'Rafiki',
    'testimonial-2-role': 'Msimbo Mwenzangu',
    'testimonial-3': '"Umakini wake wa maelezo na hisia ya ubunifu ni ya kushangaza kwa mtu wa umri wake. Abdallah ana mustakabali mzuri mbele katika teknolojia."',
    'testimonial-3-name': 'Mshauri',
    'testimonial-3-role': 'Msimbo Mkuu',
    'tag-blog': 'Blogu',
    'title-blog': 'Makala za Hivi Punde',
    'subtitle-blog': 'Mawazo kuhusu uwekaji msimbo na kujifunza',
    'blog-1-title': 'Hatua Zangu za Kwanza katika Maendeleo ya Tovuti',
    'blog-1-desc': 'Jinsi nilivyoanza safari yangu katika ulimwengu wa maendeleo ya tovuti na nilichojifunza njiani.',
    'blog-2-title': 'Kwa Nini Napenda Kutatua Matatizo',
    'blog-2-desc': 'Furaha ya kuvunja matatizo magumu na kupata ufumbuzi mzuri kupitia msimbo.',
    'blog-3-title': 'Kujenga Portfolio Yangu Kutoka Mwanzo',
    'blog-3-desc': 'Mchakato, changamoto, na msisimko wa kuunda tovuti hii ya portfolio.',
    'read-more': 'Soma Zaidi',
    'tag-contact': 'Mawasiliano',
    'title-contact': 'Wasiliana Nami',
    'subtitle-contact': 'Tujenge kitu kizuri pamoja',
    'contact-whatsapp': 'WhatsApp',
    'contact-email': 'Barua Pepe',
    'contact-qr': 'Msimbo wa QR',
    'btn-generate': 'Tengeneza QR',
    'form-name': 'Jina Lako',
    'form-email': 'Barua Pepe Yako',
    'form-subject': 'Mada',
    'form-message': 'Ujumbe Wako',
    'btn-send': 'Tuma Ujumbe',
    'qr-title': 'Msimbo wa QR wa Tovuti',
    'qr-desc': 'Scan ili kutembelea portfolio yangu',
    'footer-desc': 'Mwanafunzi Msimbo & Mubuni Mwumbaji. Nikijenga mustakabali, mstari mmoja wa msimbo kwa wakati.',
    'footer-quick': 'Viungo vya Haraka',
    'footer-social': 'Unganisha',
    'footer-copy': '\\u00A9 2026 Abdallah Khalid. Haki zote zimehifadhiwa.',
    'ai-title': 'Msaidizi wa AI',
    'ai-online': 'Mtandaoni',
    'ai-greeting': 'Habari! Mimi ni msaidizi wako wa AI. Ninawezaje kukusaidia kuchunguza portfolio ya Abdallah leo?',
    'ai-placeholder': 'Uliza chochote...',
  }
};

let currentLang = 'en';

// ==========================================
// DOM READY
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initLoadingScreen();
  initCustomCursor();
  initScrollProgress();
  initParticles();
  initNavbar();
  initTypingEffect();
  initScrollReveal();
  initCounterAnimation();
  initProjectFilters();
  initTestimonialSlider();
  initContactForm();
  initThemeToggle();
  initLanguageToggle();
  initMusicToggle();
  initAIAssistant();
  initBackToTop();
  initMobileMenu();
  initSmoothScroll();
  initLiveClock();
  initCVDownload();
  initQRCode();
  initVisitorCounter();
  initRippleEffect();
});

// ==========================================
// LOADING SCREEN
// ==========================================
function initLoadingScreen() {
  const loader = document.getElementById('loading-screen');
  if (!loader) return;
  setTimeout(() => {
    loader.classList.add('hidden');
    setTimeout(() => { loader.style.display = 'none'; }, 800);
  }, 2500);
}

// ==========================================
// CUSTOM CURSOR
// ==========================================
function initCustomCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring || window.innerWidth <= 768) return;

  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX - 4 + 'px';
    dot.style.top = mouseY - 4 + 'px';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    ring.style.left = ringX - 20 + 'px';
    ring.style.top = ringY - 20 + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const interactiveElements = document.querySelectorAll('a, button, .project-card, .skill-card, .glass');
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.style.width = '60px';
      ring.style.height = '60px';
      ring.style.borderColor = 'var(--accent)';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.width = '40px';
      ring.style.height = '40px';
      ring.style.borderColor = 'var(--cursor-color)';
    });
  });
}

// ==========================================
// SCROLL PROGRESS
// ==========================================
function initScrollProgress() {
  const progress = document.getElementById('scroll-progress');
  if (!progress) return;
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progress.style.width = scrollPercent + '%';
  });
}

// ==========================================
// PARTICLES BACKGROUND
// ==========================================
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0) this.x = canvas.width;
      if (this.x > canvas.width) this.x = 0;
      if (this.y < 0) this.y = canvas.height;
      if (this.y > canvas.height) this.y = 0;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 212, 255, ${this.opacity})`;
      ctx.fill();
    }
  }

  const particleCount = Math.min(80, Math.floor(window.innerWidth / 15));
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0, 212, 255, ${0.1 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    connectParticles();
    animationId = requestAnimationFrame(animate);
  }
  animate();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(animationId);
    } else {
      animate();
    }
  });
}

// ==========================================
// NAVBAR
// ==========================================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// ==========================================
// TYPING EFFECT
// ==========================================
function initTypingEffect() {
  const el = document.getElementById('typing-text');
  if (!el) return;
  const phrases = [
    'Student Developer',
    'Web Developer',
    'Creative Designer',
    'Problem Solver',
    'Future Full-Stack Dev'
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const current = phrases[phraseIndex];
    if (isDeleting) {
      el.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === current.length) {
      isDeleting = true;
      typingSpeed = 2000;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 500;
    }
    setTimeout(type, typingSpeed);
  }
  setTimeout(type, 3000);
}

// ==========================================
// SCROLL REVEAL
// ==========================================
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        const progress = entry.target.querySelector('.skill-progress');
        if (progress) {
          const width = progress.dataset.width;
          setTimeout(() => { progress.style.width = width + '%'; }, 300);
        }
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  reveals.forEach(el => observer.observe(el));
}

// ==========================================
// COUNTER ANIMATION
// ==========================================
function initCounterAnimation() {
  const counters = document.querySelectorAll('[data-count]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = Math.floor(current).toLocaleString();
        }, 16);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

// ==========================================
// PROJECT FILTERS
// ==========================================
function initProjectFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      cards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'block';
          card.style.animation = 'fadeInUp 0.5s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// ==========================================
// TESTIMONIAL SLIDER
// ==========================================
function initTestimonialSlider() {
  const cards = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.dot');
  let current = 0;

  function showSlide(index) {
    cards.forEach((card, i) => {
      card.classList.toggle('active', i === index);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      current = i;
      showSlide(current);
    });
  });

  setInterval(() => {
    current = (current + 1) % cards.length;
    showSlide(current);
  }, 5000);
}

// ==========================================
// CONTACT FORM
// ==========================================
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    if (!name || !email || !subject || !message) {
      showToast('Please fill in all fields!');
      return;
    }

    if (!isValidEmail(email)) {
      showToast('Please enter a valid email!');
      return;
    }

    showToast('Message sent successfully!');
    form.reset();
  });
}

function isValidEmail(email) {
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');
  if (!toast) return;
  toastMsg.textContent = msg;
  toast.classList.remove('hidden');
  setTimeout(() => { toast.classList.add('hidden'); }, 3000);
}

// ==========================================
// THEME TOGGLE
// ==========================================
function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const icon = btn.querySelector('i');

  btn.addEventListener('click', () => {
    const body = document.body;
    const isDark = body.dataset.theme === 'dark';
    body.dataset.theme = isDark ? 'light' : 'dark';
    icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
    localStorage.setItem('theme', isDark ? 'light' : 'dark');
  });

  const saved = localStorage.getItem('theme');
  if (saved) {
    document.body.dataset.theme = saved;
    icon.className = saved === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  }
}

// ==========================================
// LANGUAGE TOGGLE
// ==========================================
function initLanguageToggle() {
  const btn = document.getElementById('lang-toggle');
  if (!btn) return;
  const label = document.getElementById('lang-label');

  btn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'sw' : 'en';
    label.textContent = currentLang.toUpperCase();
    updateLanguage();
    localStorage.setItem('lang', currentLang);
  });

  const saved = localStorage.getItem('lang');
  if (saved && translations[saved]) {
    currentLang = saved;
    label.textContent = currentLang.toUpperCase();
    updateLanguage();
  }
}

function updateLanguage() {
  const data = translations[currentLang];
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.dataset.key;
    if (data[key]) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = data[key];
      } else {
        el.textContent = data[key];
      }
    }
  });
}

// ==========================================
// MUSIC TOGGLE
// ==========================================
function initMusicToggle() {
  const btn = document.getElementById('music-toggle');
  if (!btn) return;
  const icon = btn.querySelector('i');
  let playing = false;

  btn.addEventListener('click', () => {
    playing = !playing;
    icon.className = playing ? 'fas fa-volume-up' : 'fas fa-music';
    showToast(playing ? 'Music enabled (simulated)' : 'Music disabled');
  });
}

// ==========================================
// AI ASSISTANT
// ==========================================
function initAIAssistant() {
  const toggle = document.getElementById('ai-toggle');
  const close = document.getElementById('ai-close');
  const assistant = document.getElementById('ai-assistant');
  const sendBtn = document.getElementById('ai-send');
  const input = document.getElementById('ai-input');
  const messages = document.getElementById('ai-messages');

  if (!toggle || !assistant) return;

  toggle.addEventListener('click', () => {
    assistant.classList.toggle('hidden');
  });

  close.addEventListener('click', () => {
    assistant.classList.add('hidden');
  });

  function addMessage(text, isUser) {
    const msg = document.createElement('div');
    msg.className = `ai-message ${isUser ? 'user' : 'bot'}`;
    msg.innerHTML = `<p>${text}</p>`;
    messages.appendChild(msg);
    messages.scrollTop = messages.scrollHeight;
  }

  function getAIResponse(query) {
    const q = query.toLowerCase();
    const data = translations[currentLang];
    if (q.includes('project') || q.includes('miradi')) return data['title-projects'];
    if (q.includes('skill') || q.includes('ujuzi')) return data['title-skills'];
    if (q.includes('contact') || q.includes('wasiliana')) return data['title-contact'];
    if (q.includes('about') || q.includes('kuhusu')) return data['title-about'];
    if (q.includes('hello') || q.includes('habari')) return data['ai-greeting'];
    if (q.includes('name') || q.includes('jina')) return 'My name is Abdallah Khalid!';
    return currentLang === 'en' 
      ? "I'm here to help! Try asking about projects, skills, or contact info."
      : "Niko hapa kusaidia! Jaribu kuuliza kuhusu miradi, ujuzi, au maelezo ya mawasiliano.";
  }

  function handleSend() {
    const text = input.value.trim();
    if (!text) return;
    addMessage(text, true);
    input.value = '';
    setTimeout(() => {
      addMessage(getAIResponse(text));
    }, 600);
  }

  sendBtn.addEventListener('click', handleSend);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
  });
}

// ==========================================
// BACK TO TOP
// ==========================================
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.remove('hidden');
    } else {
      btn.classList.add('hidden');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ==========================================
// MOBILE MENU
// ==========================================
function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    menu.classList.toggle('open');
    const icon = toggle.querySelector('i');
    icon.className = menu.classList.contains('open') ? 'fas fa-times' : 'fas fa-bars';
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.querySelector('i').className = 'fas fa-bars';
    });
  });
}

// ==========================================
// SMOOTH SCROLL
// ==========================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ==========================================
// LIVE CLOCK
// ==========================================
function initLiveClock() {
  const clock = document.getElementById('live-clock');
  if (!clock) return;

  function updateClock() {
    const now = new Date();
    clock.textContent = now.toLocaleTimeString('en-US', {
      hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
    });
  }
  updateClock();
  setInterval(updateClock, 1000);
}

// ==========================================
// CV DOWNLOAD
// ==========================================
function initCVDownload() {
  const btn = document.getElementById('cv-download');
  if (!btn) return;

  btn.addEventListener('click', () => {
    showToast(currentLang === 'en' ? 'CV download coming soon!' : 'Upakuaji wa CV unakuja hivi karibuni!');
  });
}

// ==========================================
// QR CODE GENERATOR
// ==========================================
function initQRCode() {
  const qrBtn = document.getElementById('qr-btn');
  const modal = document.getElementById('qr-modal');
  const close = modal ? modal.querySelector('.modal-close') : null;
  const canvas = document.getElementById('qr-canvas');
  if (!qrBtn || !modal || !canvas) return;

  qrBtn.addEventListener('click', () => {
    drawQRCode(canvas);
    modal.classList.remove('hidden');
  });

  close.addEventListener('click', () => {
    modal.classList.add('hidden');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
  });
}

function drawQRCode(canvas) {
  const ctx = canvas.getContext('2d');
  const size = 200;
  const cellSize = size / 25;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);

  function drawFinder(x, y) {
    ctx.fillStyle = '#0a0a0f';
    ctx.fillRect(x * cellSize, y * cellSize, 7 * cellSize, 7 * cellSize);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect((x + 1) * cellSize, (y + 1) * cellSize, 5 * cellSize, 5 * cellSize);
    ctx.fillStyle = '#0a0a0f';
    ctx.fillRect((x + 2) * cellSize, (y + 2) * cellSize, 3 * cellSize, 3 * cellSize);
  }

  drawFinder(0, 0);
  drawFinder(18, 0);
  drawFinder(0, 18);

  ctx.fillStyle = '#0a0a0f';
  for (let i = 0; i < 25; i++) {
    for (let j = 0; j < 25; j++) {
      if (Math.random() > 0.5 && !((i < 7 && j < 7) || (i < 7 && j > 17) || (i > 17 && j < 7))) {
        ctx.fillRect(i * cellSize, j * cellSize, cellSize, cellSize);
      }
    }
  }
}

// ==========================================
// VISITOR COUNTER
// ==========================================
function initVisitorCounter() {
  const counter = document.getElementById('visitor-counter');
  const liveVisitor = document.getElementById('live-visitor');
  if (!counter) return;

  let count = parseInt(localStorage.getItem('visitorCount')) || 1024;
  if (!localStorage.getItem('visitorCount')) {
    count = Math.floor(Math.random() * 500) + 800;
    localStorage.setItem('visitorCount', count);
  }

  if (liveVisitor) {
    liveVisitor.textContent = 'Visitors: ' + count.toLocaleString();
  }
}

// ==========================================
// RIPPLE EFFECT
// ==========================================
function initRippleEffect() {
  document.querySelectorAll('.ripple-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        position: absolute; border-radius: 50%; background: rgba(255,255,255,0.4);
        transform: scale(0); animation: rippleEffect 0.6s ease-out;
        width: ${size}px; height: ${size}px;
        left: ${e.clientX - rect.left - size/2}px;
        top: ${e.clientY - rect.top - size/2}px;
        pointer-events: none;
      `;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  document.head.insertAdjacentHTML('beforeend', `
    <style>
      @keyframes rippleEffect {
        to { transform: scale(4); opacity: 0; }
      }
    </style>
  `);
}
