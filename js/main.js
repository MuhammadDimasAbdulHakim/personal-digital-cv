'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const toast = document.getElementById('toast');
  const yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Live Semarang WIB Clock in Hero Bento Widget
  const liveClock = document.getElementById('live-clock');
  if (liveClock) {
    const updateClock = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('id-ID', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      liveClock.textContent = `WIB ${timeStr}`;
    };
    updateClock();
    setInterval(updateClock, 30000);
  }

  // Toast helper
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  // Theme Toggle with localStorage persistence
  const savedTheme = localStorage.getItem('cv-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    html.setAttribute('data-theme', savedTheme);
  }

  themeToggle?.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('cv-theme', next);
  });

  // Mobile Menu Toggle
  navToggle?.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // Active Nav Link on Scroll
  const sections = document.querySelectorAll('main section[id]');
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );
  sections.forEach((sec) => sectionObserver.observe(sec));

  // Scroll Reveal Animation
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // Skills Filter
  const skillButtons = document.querySelectorAll('[data-skill-filter]');
  const skillCards = document.querySelectorAll('.skill-card');

  skillButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.skillFilter;
      skillButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      skillCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.skillType === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // Projects Filter
  const projectButtons = document.querySelectorAll('[data-project-filter]');
  const projectCards = document.querySelectorAll('.project-card');

  projectButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.projectFilter;
      projectButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.projectCat === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // Project Detail Modal
  const projectDetails = [
    {
      badge: 'Pathloss 5',
      title: 'Rancangan Transmisi Microwave Point-to-Point',
      desc: 'Merancang tautan komunikasi gelombang mikro Point-to-Point antar dua stasiun (Bawen–Jetak pada frekuensi 6000 MHz) untuk memastikan keandalan transmisi bebas hambatan.',
      images: [
        'project%20picture/Point%20to%20point/Screenshot%202026-12-12%20180137.png'
      ],
      points: [
        'Analisis profil elevasi lintasan dan kelurusan Line of Sight (LoS).',
        'Evaluasi clearance Fresnel Zone (60% F1) dan penentuan tinggi menara antena.',
        'Perhitungan Link Budget (EIRP ~66 dBm, Free Space Loss 132.17 dB, Receive Signal -25.80 dBm, dan Thermal Fade Margin 38.20 dB).'
      ]
    },
    {
      badge: 'CST Studio Suite',
      title: 'Desain Antena Mikrostrip 915 MHz (4x1 Array)',
      desc: 'Merancang dan mensimulasikan antena mikrostrip konfigurasi 4x1 array yang bekerja pada pita frekuensi 915 MHz.',
      images: [],
      points: [
        'Perhitungan dimensi patch, saluran pencatu (feedline), dan teknik matching impedansi.',
        'Optimasi parameter S11 (Return Loss < -10 dB) dan VSWR pada frekuensi kerja 915 MHz.',
        'Peningkatan gain dan directivity menggunakan susunan array 4x1 elemen.'
      ]
    },
    {
      badge: 'Atoll',
      title: 'Rancangan Sistem Komunikasi Seluler 4G Kota Salatiga',
      desc: 'Melakukan perencanaan jaringan akses radio 4G LTE untuk wilayah Kota Salatiga menggunakan perangkat lunak Atoll.',
      images: [
        'project%20picture/rancang%20sistem%20seluler%204g%20salatiga/Screenshot%202026-12-12%20180756.png',
        'project%20picture/rancang%20sistem%20seluler%204g%20salatiga/Screenshot%202026-12-12%20180807.png'
      ],
      points: [
        'Pemetaan area layanan dan estimasi kebutuhan trafik pelanggan di Kota Salatiga.',
        'Penentuan lokasi site eNodeB, azimuth, tinggi antena, dan mechanical/electrical tilt.',
        'Simulasi prediksi cakupan sinyal (RSRP) dan kualitas interferensi (SINR).'
      ]
    },
    {
      badge: 'TEMS Investigation',
      title: 'Analisis Kualitas Jaringan Seluler 2G, 3G, dan 4G',
      desc: 'Melaksanakan pengukuran kualitas jaringan seluler secara langsung di lapangan menggunakan metode Drive Test.',
      images: [
        'project%20picture/analisa%20kualiatas%20sinyal%20jaringan%202g%203g%204g/Screenshot%202026-12-12%20180913.png',
        'project%20picture/analisa%20kualiatas%20sinyal%20jaringan%202g%203g%204g/Screenshot%202026-12-12%20180928.png'
      ],
      points: [
        'Pengumpulan log data parameter radio untuk teknologi 2G (RxLev/RxQual), 3G (RSCP/EcNo), dan 4G (RSRP/RSRQ).',
        'Identifikasi event handover, dropped call, serta area dengan sinyal lemah (weak coverage).',
        'Penyusunan laporan evaluasi performa jaringan serta rekomendasi optimasi.'
      ]
    },
    {
      badge: 'Cisco Packet Tracer',
      title: 'Perancangan Sistem Jaringan Komputer Kampus',
      desc: 'Merancang dan mensimulasikan infrastruktur jaringan komputer gedung kampus multi-ruangan dalam mode Logical dan Physical (denah Lantai 4 & peta lokasi).',
      images: [
        'project%20picture/perancangan%20sistem%20jaringan%20komputer%20kampus%20berbasis%20cisco%20packet%20tracer/Screenshot%202026-12-12%20181237.png',
        'project%20picture/perancangan%20sistem%20jaringan%20komputer%20kampus%20berbasis%20cisco%20packet%20tracer/Screenshot%202026-12-12%20181336.png',
        'project%20picture/perancangan%20sistem%20jaringan%20komputer%20kampus%20berbasis%20cisco%20packet%20tracer/Screenshot%202026-12-12%20181346.png'
      ],
      points: [
        'Perancangan topologi jaringan untuk Ruang Dekan, Ruang Rapat, Perpustakaan, dan ruang kelas (Kelas 4.1–4.3).',
        'Integrasi perangkat switch, wireless router/access point, serta pengalamatan IP untuk banyak host client.',
        'Pengujian konektivitas antar-ruangan menggunakan simulasi paket ICMP (ping) pada mode Realtime dan Physical.'
      ]
    },
    {
      badge: 'IoT & Web Control',
      title: 'Smart Fan Cooling System Berbasis IoT dan Web',
      desc: 'Merancang sistem pendingin laptop pintar berbasis IoT yang dapat dikontrol dan dipantau secara online melalui antarmuka website dengan dua mode operasi (otomatis dan manual).',
      images: [
        'project%20picture/project%20IoT%20smart%20fan%20cooling%20system/IMG_20251123_081323_283@1621616579.jpg',
        'project%20picture/project%20IoT%20smart%20fan%20cooling%20system/Screenshot%202026-12-12%20185208.png'
      ],
      points: [
        'Integrasi mikrokontroler Wi-Fi (ESP32), sensor suhu & kelembapan DHT11, modul motor driver L298N, dan kipas DC 12V.',
        'Mode Otomatis menyesuaikan kecepatan putaran kipas (PWM) berdasarkan pembacaan suhu dari sensor DHT11.',
        'Mode Manual memungkinkan pengaturan kecepatan kipas kiri dan kanan secara langsung melalui website serta ditampilkan pada LCD 16x2.'
      ]
    },
    {
      badge: 'OTDR • OptiSystem',
      title: 'Splicing Fiber Optik, Analisis OTDR & Simulasi FTTH',
      desc: 'Melakukan penyambungan kabel serat optik single-mode, pengujian kualitas sambungan dan link optik menggunakan OTDR, serta perancangan simulasi jaringan akses FTTH dengan OptiSystem.',
      images: [
        'project%20picture/Fiber%20optik/WhatsApp%20Image%202026-12-13%20at%208.38.47%20PM.jpeg',
        'project%20picture/Fiber%20optik/WhatsApp%20Image%202026-12-13%20at%208.38.46%20PM.jpeg',
        'project%20picture/Fiber%20optik/IMG-20241215-WA0061.jpg'
      ],
      points: [
        'Penyambungan inti serat optik Single Mode (SM) menggunakan Fusion Splicer dengan proteksi sleeve 60mm.',
        'Pengukuran dan analisis kurva OTDR pada panjang gelombang 1310 nm (total loss, atenuasi dB/km, dan deteksi jarak event/ujung fiber).',
        'Simulasi arsitektur jaringan Fiber-to-the-Home (FTTH) dan evaluasi power link budget menggunakan software OptiSystem.'
      ]
    },
    {
      badge: 'ExpressPCB • EasyEDA',
      title: 'Perancangan & Fabrikasi PCB Sirkuit Elektronik',
      desc: 'Merancang skematik dan jalur layout Printed Circuit Board (PCB) hingga merealisasikannya menjadi papan sirkuit fisik siap pakai.',
      images: [
        'project%20picture/PCB/WhatsApp%20Image%202026-12-13%20at%208.41.53%20PM.jpeg',
        'project%20picture/PCB/WhatsApp%20Image%202026-12-13%20at%208.41.37%20PM.jpeg',
        'project%20picture/PCB/WhatsApp%20Image%202026-12-13%20at%208.42.41%20PM.jpeg'
      ],
      points: [
        'Desain layout PCB rangkaian pemancar Mic Wireless (3 x 5 cm, trace 1 mm) menggunakan ExpressPCB hingga proses etching dan penyolderan komponen nyata.',
        'Perancangan layout PCB multi-layer pada EasyEDA yang mengintegrasikan modul ESP-WROOM, LoRa RFM95W, dan antarmuka RS485.',
        'Pengujian fisik kontinuitas jalur, pemasangan komponen pasif/aktif, dan verifikasi fungsi sirkuit.'
      ]
    }
  ];

  const modal = document.getElementById('project-modal');
  const modalBadge = document.getElementById('modal-badge');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalGallery = document.getElementById('modal-gallery');
  const modalPoints = document.getElementById('modal-points');
  const modalClose = document.getElementById('modal-close');

  document.querySelectorAll('.project-detail-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.project);
      const data = projectDetails[idx];
      if (!data || !modal) return;

      modalBadge.textContent = data.badge;
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.desc;
      if (modalGallery) {
        modalGallery.innerHTML = (data.images || [])
          .map(
            (src, i) =>
              `<a href="${src}" target="_blank" rel="noopener noreferrer" title="Buka gambar penuh"><img src="${src}" alt="${data.title} - Gambar ${i + 1}" loading="lazy" /></a>`
          )
          .join('');
      }
      modalPoints.innerHTML = data.points.map((p) => `<li>${p}</li>`).join('');
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  modalClose?.addEventListener('click', closeModal);
  modal?.querySelector('.modal-backdrop')?.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  // Copy Email Buttons (Hero Widget & Contact Section)
  async function copyEmail() {
    const email = 'dimas.aviation777@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      showToast('Email berhasil disalin!');
    } catch {
      showToast(email);
    }
  }
  document.getElementById('copy-email')?.addEventListener('click', copyEmail);
  document.getElementById('hero-copy-email')?.addEventListener('click', copyEmail);

  // Print CV Button
  document.getElementById('print-cv')?.addEventListener('click', () => {
    window.print();
  });

  // Contact Form -> mailto
  document.getElementById('contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('sender-name').value.trim();
    const subject = document.getElementById('sender-subject').value.trim();
    const message = document.getElementById('sender-message').value.trim();

    const body = encodeURIComponent(`Halo Dimas,\n\nNama: ${name}\n\n${message}`);
    const mailtoUrl = `mailto:dimas.aviation777@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    window.location.href = mailtoUrl;
    showToast('Membuka aplikasi email...');
  });

  // Subtle Network Topology Canvas Background
  const canvas = document.getElementById('network-canvas');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const nodeCount = Math.min(48, Math.floor((width * height) / 28000));
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 2 + 1.2
    }));

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    function animate() {
      ctx.clearRect(0, 0, width, height);
      const isLight = html.getAttribute('data-theme') === 'light';
      const dotColor = isLight ? 'rgba(5, 150, 105, 0.45)' : 'rgba(16, 185, 129, 0.58)';
      const lineBase = isLight ? '5, 150, 105' : '16, 185, 129';

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 145) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${lineBase}, ${(1 - dist / 145) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animate);
    }
    animate();
  }
});
