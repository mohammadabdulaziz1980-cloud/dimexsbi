const navButtons = document.querySelectorAll('.nav-btn');
const pages = document.querySelectorAll('.page');
const cafeForm = document.getElementById('cafe-form');
const upcomingSchedule = document.getElementById('upcoming-schedule');
const favoriteApps = document.getElementById('favorite-apps');
const cafeTimeline = document.getElementById('cafe-timeline');
const cafeResources = document.getElementById('cafe-resources');
const trainingCatalog = document.getElementById('training-catalog');
const projectBoard = document.getElementById('project-board');
const appDirectory = document.getElementById('app-directory');
const faqList = document.getElementById('faq-list');
const filterButtons = document.querySelectorAll('.filter-btn');

const scheduleItems = [
  { date: '14 Apr 2026', title: 'Sesi Sharing UI/UX', tag: 'Dimex Cafe' },
  { date: '16 Apr 2026', title: 'Workshop Agile SBI', tag: 'Dimex Training' },
  { date: '20 Apr 2026', title: 'Demo Proyek Inovasi', tag: 'Dimex Project' },
];

const favoriteAppItems = [
  { name: 'SINTA', desc: 'Sistem IDP & training', url: '#' },
  { name: 'TIMS', desc: 'Kolaborasi proyek', url: '#' },
  { name: 'Helpdesk', desc: 'Dukungan IT', url: '#' },
];

const cafeEvents = [
  { time: '14 Apr 2026', title: 'Sharing: Design Sprint', speaker: 'Ayu Sukma', note: 'Praktik design sprint untuk tim digital.' },
  { time: '21 Apr 2026', title: 'Coffee Talk: Data AI', speaker: 'Rudi Hasan', note: 'Diskusi tentang data-driven innovation.' },
  { time: '28 Apr 2026', title: 'Museum Project Review', speaker: 'Nina Lestari', note: 'Arsip materi dan lessons learned.' },
];

const cafeArchive = [
  { title: 'UI/UX Strategy - April 2026', type: 'PDF', link: '#' },
  { title: 'Video: Agile Delivery', type: 'Video', link: '#' },
  { title: 'Material: Project Showcase', type: 'PDF', link: '#' },
];

const trainingModules = [
  { title: 'Frontend Modern Web', date: '18 Apr 2026', quota: '12/20', status: 'Tersedia' },
  { title: 'Data Analytics SBI', date: '25 Apr 2026', quota: '20/20', status: 'Penuh' },
  { title: 'Product Management', date: '02 Mei 2026', quota: '8/20', status: 'Tersedia' },
  { title: 'Cloud Infrastructure', date: '09 Mei 2026', quota: '15/20', status: 'Tersedia' },
];

const projects = [
  { name: 'Portal Analitik SBI', status: 'Planning', team: 'Tim Data & BI', desc: 'Dashboard analitik internal untuk manajemen.' },
  { name: 'Aplikasi Customer 360', status: 'On-Progress', team: 'Tim CRM', desc: 'Integrasi data nasabah di satu platform.' },
  { name: 'Automasi Pengajuan Kredit', status: 'Done', team: 'Tim Fintech', desc: 'Proses kredit digital end-to-end.' },
];

const apps = [
  { title: 'SINTA', description: 'Manajemen IDP dan pelatihan.', category: 'HR' },
  { title: 'TIMS', description: 'Kolaborasi proyek internal.', category: 'Proyek' },
  { title: 'Helpdesk', description: 'Laporan tiket dan dukungan IT.', category: 'Support' },
  { title: 'Asset Tracker', description: 'Inventaris perangkat digital.', category: 'Operasional' },
  { title: 'Learning Hub', description: 'Katalog e-learning untuk karyawan.', category: 'Pembelajaran' },
];

const faqItems = [
  { q: 'Bagaimana cara mendaftar training?', a: 'Pilih modul training di halaman Dimex Training dan klik tombol Daftar untuk mengajukan ke tim pelatihan.' },
  { q: 'Bagaimana request topik sharing?', a: 'Gunakan formulir di halaman Dimex Cafe untuk mengirim usulan topik atau jadi pembicara.' },
  { q: 'Di mana saya melihat status proyek?', a: 'Buka Dimex Project untuk melihat status Planning, On-Progress, dan Done.' },
  { q: 'Bagaimana menghubungi IT Helpdesk?', a: 'Lihat informasi kontak di halaman Bantuan & FAQ. Email dan nomor telepon tersedia di sana.' },
];

function renderSchedule() {
  upcomingSchedule.innerHTML = scheduleItems.map(item => `
    <li><strong>${item.title}</strong><br/><span>${item.date} • ${item.tag}</span></li>
  `).join('');
}

function renderFavorites() {
  favoriteApps.innerHTML = favoriteAppItems.map(app => `
    <a href="${app.url}" class="app-link">
      <h4>${app.name}</h4>
      <span>${app.desc}</span>
    </a>
  `).join('');
}

function renderCafeTimeline() {
  cafeTimeline.innerHTML = cafeEvents.map(event => `
    <div class="timeline-item">
      <div><strong>${event.title}</strong></div>
      <span>${event.time} • Speaker: ${event.speaker}</span>
      <p>${event.note}</p>
    </div>
  `).join('');
}

function renderCafeResources() {
  cafeResources.innerHTML = cafeArchive.map(resource => `
    <div class="resource-item">
      <div class="resource-meta"><strong>${resource.title}</strong> • ${resource.type}</div>
      <a href="${resource.link}">Lihat materi</a>
    </div>
  `).join('');
}

function renderTraining() {
  trainingCatalog.innerHTML = trainingModules.map((module, index) => `
    <div class="training-card card">
      <div>
        <h3>${module.title}</h3>
        <span>${module.date}</span>
      </div>
      <div class="training-details">
        <span>Kuota: ${module.quota}</span>
        <span>Status: ${module.status}</span>
      </div>
      <button class="primary" data-module-index="${index}">${module.status === 'Penuh' ? 'Tunggu' : 'Daftar'}</button>
    </div>
  `).join('');
}

function renderProjects(statusFilter = 'all') {
  const filtered = statusFilter === 'all' ? projects : projects.filter(project => project.status === statusFilter);
  projectBoard.innerHTML = filtered.map(project => `
    <div class="project-card card">
      <div>
        <h3>${project.name}</h3>
        <span class="badge ${project.status.toLowerCase().replace(' ', '')}">${project.status}</span>
      </div>
      <div class="project-meta">${project.team}</div>
      <p>${project.desc}</p>
    </div>
  `).join('');
}

function renderDirectory() {
  appDirectory.innerHTML = apps.map(app => `
    <div class="directory-item">
      <h4>${app.title}</h4>
      <span>${app.category}</span>
      <p>${app.description}</p>
    </div>
  `).join('');
}

function renderFaq() {
  faqList.innerHTML = faqItems.map(item => `
    <div class="faq-item">
      <h3>${item.q}</h3>
      <p>${item.a}</p>
    </div>
  `).join('');
}

function switchPage(target) {
  pages.forEach(page => page.classList.toggle('active', page.id === target));
  navButtons.forEach(button => button.classList.toggle('active', button.dataset.target === target));
}

navButtons.forEach(button => {
  button.addEventListener('click', () => switchPage(button.dataset.target));
});

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    renderProjects(button.dataset.status);
  });
});

trainingCatalog.addEventListener('click', event => {
  const btn = event.target.closest('button[data-module-index]');
  if (!btn) return;
  const index = Number(btn.dataset.moduleIndex);
  const module = trainingModules[index];
  if (module.status === 'Penuh') {
    alert('Maaf, kuota untuk modul ini sudah penuh.');
    return;
  }
  if (btn.textContent === 'Daftar') {
    btn.textContent = 'Terdaftar';
    btn.classList.add('secondary');
    btn.classList.remove('primary');
    alert(`Anda berhasil mendaftar: ${module.title}`);
  }
});

cafeForm.addEventListener('submit', event => {
  event.preventDefault();
  alert('Terima kasih! Request topik Anda telah diterima dan akan diproses oleh tim DIMEX.');
  cafeForm.reset();
});

renderSchedule();
renderFavorites();
renderCafeTimeline();
renderCafeResources();
renderTraining();
renderProjects();
renderDirectory();
renderFaq();
