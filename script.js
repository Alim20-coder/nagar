// ===== LOADER =====
const loaderBar = document.getElementById('loaderBar');
const loader = document.getElementById('loader');
let w = 0;
const interval = setInterval(() => {
  w += Math.random() * 15;
  if (w >= 100) { w = 100; clearInterval(interval); setTimeout(() => loader.classList.add('hidden'), 300); }
  loaderBar.style.width = w + '%';
}, 80);

// ===== CURSOR =====
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');
document.addEventListener('mousemove', e => {
  cursor.style.left = (e.clientX - 8) + 'px';
  cursor.style.top = (e.clientY - 8) + 'px';
  cursorDot.style.left = (e.clientX - 3) + 'px';
  cursorDot.style.top = (e.clientY - 3) + 'px';
});
document.querySelectorAll('a,button,.filter-btn,.portfolio-item').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
});

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  // progress bar
  const prog = document.getElementById('readProgress');
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  prog.style.transform = `scaleX(${scrollTop / docHeight})`;
  // back to top
  document.getElementById('backToTop').classList.toggle('show', scrollTop > 400);
});
document.getElementById('backToTop').addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));

// ===== COUNT UP =====
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const target = +e.target.dataset.target;
      let current = 0;
      const step = target / 80;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        e.target.textContent = Math.floor(current) + (e.target.dataset.target == '98' ? '' : '+');
      }, 20);
      countObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-number').forEach(el => countObserver.observe(el));

// ===== PORTFOLIO CARDS WITH CANVAS =====
const portfolioData = [
  { title: 'باب رئيسي فاخر من السنديان', category: 'door', colors: ['#3b1f0a','#6b3a1f','#8b4513'] },
  { title: 'مرآة جدارية بإطار خشبي مذهب', category: 'decor', colors: ['#2c1505','#5a3520','#c8804a'] },
  { title: 'مرآة كلاسيكية طويلة فاخرة', category: 'decor', colors: ['#1a0d05','#3b1f0a','#6b3a1f'] },
  { title: 'ديكور وأرفف محلات النظارات', category: 'decor', colors: ['#4a2210','#7a4520','#a0622a'] },
  { title: 'وحدات عرض خشبية للمحلات', category: 'decor', colors: ['#3b1f0a','#8b4513','#d4a574'] },
  { title: 'نافذة خشبية مقوسة كلاسيكية', category: 'door', colors: ['#2a1204','#5c3015','#9b5523'] },
  { title: 'باب خارجي مزدوج فخم', category: 'door', colors: ['#1e0e04','#4a2210','#8b5030'] },
  { title: 'ديكورات أرفف عرض مضيئة', category: 'decor', colors: ['#3d2008','#7a4520','#b07040'] },
  { title: 'خزانة ملابس زجاجية بإضاءة LED', category: 'bedroom', colors: ['#8b4513','#c8804a','#d4a574'] },
  { title: 'باب داخلي أبيض حديث', category: 'door', colors: ['#5a3520','#9b6230','#d4a574'] },
  { title: 'باب غرفة نوم كلاسيكي ناعم', category: 'door', colors: ['#2c1505','#6b3a1f','#a05028'] },
  { title: 'غرفة ملابس خشبية واسعة متكاملة', category: 'bedroom', colors: ['#4a2210','#8b5030','#c8804a'] },
  { title: 'طاولات خشبية تحت التجهيز والطلاء', category: 'decor', colors: ['#3b1f0a','#6b3a1f','#9b5523'] },
  { title: 'أثاث مكتبي ورفوف تخزين بيضاء', category: 'decor', colors: ['#1a0d05','#4a2810','#8b5030'] },
  { title: 'خزانة ملابس وتسريحة مدمجة', category: 'bedroom', colors: ['#3b2010','#7a4020','#b06030'] },
  { title: 'مطبخ خشبي متكامل بتصميم مودرن', category: 'kitchen', colors: ['#2c1505','#5a3020','#9b6030'] },
];

function drawWoodCard(canvas, colors, title, index) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  // Wood grain background
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, colors[0]);
  grad.addColorStop(0.5, colors[1]);
  grad.addColorStop(1, colors[2]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Wood grain lines
  ctx.strokeStyle = 'rgba(255,255,255,0.04)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 20; i++) {
    ctx.beginPath();
    const y = (i / 20) * h + Math.sin(i * 0.8) * 8;
    ctx.moveTo(0, y);
    for (let x = 0; x <= w; x += 10) {
      ctx.lineTo(x, y + Math.sin(x * 0.05 + i) * 3);
    }
    ctx.stroke();
  }

  // Pattern based on index
  const patterns = ['bedroom','kitchen','door','decor'];
  const type = patterns[index % 4];
  ctx.fillStyle = 'rgba(201,168,76,0.15)';
  ctx.strokeStyle = 'rgba(201,168,76,0.4)';
  ctx.lineWidth = 2;

  if (type === 'bedroom') {
    // Draw a bed shape
    ctx.fillRect(w*0.2, h*0.35, w*0.6, h*0.35);
    ctx.strokeRect(w*0.2, h*0.35, w*0.6, h*0.35);
    ctx.fillRect(w*0.2, h*0.25, w*0.15, h*0.15);
    ctx.fillRect(w*0.65, h*0.25, w*0.15, h*0.15);
  } else if (type === 'kitchen') {
    // Cabinets
    ctx.strokeRect(w*0.15, h*0.25, w*0.3, h*0.45);
    ctx.strokeRect(w*0.55, h*0.25, w*0.3, h*0.45);
    ctx.beginPath(); ctx.moveTo(w*0.15, h*0.47); ctx.lineTo(w*0.85, h*0.47); ctx.stroke();
  } else if (type === 'door') {
    ctx.strokeRect(w*0.25, h*0.15, w*0.5, h*0.7);
    ctx.strokeRect(w*0.3, h*0.2, w*0.17, h*0.25);
    ctx.strokeRect(w*0.53, h*0.2, w*0.17, h*0.25);
    ctx.strokeRect(w*0.3, h*0.5, w*0.17, h*0.25);
    ctx.strokeRect(w*0.53, h*0.5, w*0.17, h*0.25);
    ctx.beginPath(); ctx.arc(w*0.68, h*0.5, 5, 0, Math.PI*2); ctx.fill();
  } else {
    // Decor circles/lines
    ctx.beginPath(); ctx.arc(w/2, h/2, w*0.25, 0, Math.PI*2); ctx.stroke();
    ctx.beginPath(); ctx.arc(w/2, h/2, w*0.15, 0, Math.PI*2); ctx.stroke();
    for (let a = 0; a < 8; a++) {
      const angle = (a/8)*Math.PI*2;
      ctx.beginPath();
      ctx.moveTo(w/2 + Math.cos(angle)*w*0.16, h/2 + Math.sin(angle)*w*0.16);
      ctx.lineTo(w/2 + Math.cos(angle)*w*0.26, h/2 + Math.sin(angle)*w*0.26);
      ctx.stroke();
    }
  }

  // Gold shimmer
  const shimmer = ctx.createRadialGradient(w*0.5, h*0.3, 0, w*0.5, h*0.3, w*0.6);
  shimmer.addColorStop(0, 'rgba(201,168,76,0.12)');
  shimmer.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = shimmer;
  ctx.fillRect(0, 0, w, h);
}

const portfolioGrid = document.getElementById('portfolioGrid');
portfolioData.forEach((item, i) => {
  const div = document.createElement('div');
  div.className = 'portfolio-item';
  div.dataset.category = item.category;
  
  const img = document.createElement('img');
  img.src = `Css/${i + 1}.jpeg`;
  img.alt = item.title;
  img.loading = 'lazy';
  
  const overlay = document.createElement('div');
  overlay.className = 'portfolio-overlay';
  overlay.innerHTML = `<span><i class="bi bi-zoom-in me-1"></i>${item.title}</span>`;
  
  const label = document.createElement('div');
  label.className = 'portfolio-label';
  const catNames = {bedroom:'غرفة نوم', kitchen:'مطبخ', door:'أبواب', decor:'ديكور'};
  label.textContent = catNames[item.category];
  
  div.appendChild(img);
  div.appendChild(overlay);
  div.appendChild(label);
  portfolioGrid.appendChild(div);
});

// Filter
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    const filter = this.dataset.filter;
    document.querySelectorAll('.portfolio-item').forEach(item => {
      if (filter === 'all' || item.dataset.category === filter) {
        item.style.display = '';
        item.style.animation = 'fadeInItem 0.4s ease forwards';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// ===== VIDEO CARDS =====
const videosData = [
  { title: 'تصنيع غرفة نوم كاملة', duration: '4:32', views: '12.5K', category: 'bedroom' },
  { title: 'مطبخ عصري من البداية للنهاية', duration: '6:15', views: '8.2K', category: 'kitchen' },
  { title: 'نحت باب خشبي فاخر', duration: '3:48', views: '15.7K', category: 'door' },
  { title: 'تركيب برجولة خارجية', duration: '5:20', views: '9.1K', category: 'decor' },
  { title: 'تلميع وترميم أثاث قديم', duration: '2:55', views: '6.8K', category: 'restore' },
  { title: 'ديكور سقف خشبي مذهل', duration: '7:10', views: '22.3K', category: 'decor' },
];

const videosGrid = document.getElementById('videosGrid');
videosData.forEach((vid, i) => {
  const col = document.createElement('div');
  col.className = 'col-md-6 col-lg-4 reveal';
  col.style.transitionDelay = (i * 0.08) + 's';

  col.innerHTML = `
    <div class="video-card" style="transition-delay:${i*0.08}s">
      <div class="video-thumb" id="vthumb${i}">
        <video id="video_${i}" src="Css/v${i+1}.mp4" preload="metadata" style="width:100%;height:100%;object-fit:cover;display:block;"></video>
        <div class="video-play-btn" id="playBtn_${i}">
          <div class="play-circle"><i class="bi bi-play-fill"></i></div>
        </div>
        <div class="video-duration">${vid.duration}</div>
      </div>
      <div class="video-info">
        <h6>${vid.title}</h6>
        <small><i class="bi bi-eye me-1"></i>${vid.views} مشاهدة</small>
      </div>
    </div>
  `;
  videosGrid.appendChild(col);
  if (typeof observer !== 'undefined') {
    observer.observe(col);
  }

  setTimeout(() => {
    const playBtn = document.getElementById(`playBtn_${i}`);
    const video = document.getElementById(`video_${i}`);
    if (playBtn && video) {
      playBtn.addEventListener('click', () => {
        video.setAttribute('controls', 'true');
        video.play();
        playBtn.style.display = 'none';
        
        // Pause other videos when this one starts playing
        document.querySelectorAll('video').forEach(v => {
          if (v !== video) {
            v.pause();
          }
        });
      });
    }
  }, 100);
});

// ===== ABOUT CANVAS =====
(function() {
  const c = document.getElementById('aboutCanvas');
  if (!c) return;
  const ctx = c.getContext('2d');
  const w = c.width, h = c.height;
  // Rich wood background
  const g = ctx.createLinearGradient(0,0,w,h);
  g.addColorStop(0,'#1a0d05');
  g.addColorStop(0.4,'#3b1f0a');
  g.addColorStop(0.8,'#6b3a1f');
  g.addColorStop(1,'#8b4513');
  ctx.fillStyle=g; ctx.fillRect(0,0,w,h);
  // Wood grain
  for(let i=0;i<30;i++){
    ctx.strokeStyle=`rgba(255,255,255,${0.02+Math.random()*0.03})`;
    ctx.lineWidth=Math.random()*2+0.5;
    ctx.beginPath();
    const startY = Math.random()*h;
    ctx.moveTo(0,startY);
    for(let x=0;x<=w;x+=8)
      ctx.lineTo(x,startY+Math.sin(x*0.03+i)*6+Math.random()*2);
    ctx.stroke();
  }
  // Carpenter silhouette (tools)
  ctx.fillStyle='rgba(201,168,76,0.12)';
  // Hammer
  ctx.fillRect(w*0.3-5,h*0.3,10,h*0.4);
  ctx.fillRect(w*0.3-20,h*0.3-15,40,25);
  // Saw
  ctx.strokeStyle='rgba(201,168,76,0.15)';
  ctx.lineWidth=8;
  ctx.beginPath(); ctx.moveTo(w*0.6,h*0.25); ctx.lineTo(w*0.6,h*0.75); ctx.stroke();
  ctx.lineWidth=2;
  for(let t=0;t<10;t++){
    const ty = h*0.25 + t*(h*0.5/10);
    ctx.beginPath();
    ctx.moveTo(w*0.6,ty); ctx.lineTo(w*0.6+15,ty+h*0.025); ctx.lineTo(w*0.6,ty+h*0.05);
    ctx.stroke();
  }
  // Gold shimmer top-right
  const sh=ctx.createRadialGradient(w*0.8,h*0.2,0,w*0.8,h*0.2,w*0.5);
  sh.addColorStop(0,'rgba(201,168,76,0.2)'); sh.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=sh; ctx.fillRect(0,0,w,h);
  // Workshop text
  ctx.font='bold 24px Tajawal,sans-serif';
  ctx.fillStyle='rgba(201,168,76,0.6)';
  ctx.textAlign='center';
  ctx.fillText('ورشة النجار الماهر', w/2, h*0.88);
  ctx.font='16px Tajawal,sans-serif';
  ctx.fillStyle='rgba(255,255,255,0.3)';
  ctx.fillText('جدة ● منذ 2010', w/2, h*0.93);
})();

// ===== NAVBAR ACTIVE LINK =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) link.style.color = 'var(--gold)';
  });
});

// Close mobile menu on link click
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    const navCollapse = document.getElementById('mainNav');
    if (navCollapse.classList.contains('show')) {
      bootstrap.Collapse.getInstance(navCollapse)?.hide();
    }
  });
});

// ===== PORTFOLIO LIGHTBOX =====
const lightbox = document.getElementById('portfolioLightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const closeBtn = document.querySelector('.close-lightbox');

if (portfolioGrid && lightbox && lightboxImg && lightboxCaption && closeBtn) {
  portfolioGrid.addEventListener('click', (e) => {
    const item = e.target.closest('.portfolio-item');
    if (!item) return;
    const img = item.querySelector('img');
    const title = item.querySelector('.portfolio-overlay span').textContent;
    if (img) {
      lightbox.style.display = 'block';
      lightboxImg.src = img.src;
      lightboxCaption.textContent = title;
    }
  });

  closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target === closeBtn) {
      lightbox.style.display = 'none';
    }
  });
}

console.log('%c🪵 النجار الماهر — جدة', 'font-size:20px;color:#c9a84c;font-family:serif;');
