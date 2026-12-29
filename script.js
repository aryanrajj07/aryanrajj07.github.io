/* ───────────────────────────────────────────────────────────────────────────
   Aryan Kumar Raj — Portfolio Data & Interactive Logic
   Project records synced from https://github.com/aryanrajj07
   ─────────────────────────────────────────────────────────────────────────── */

const PROJECTS = [
  {
    id: 'intelmeet-live',
    repo: 'aryanrajj07/intelmeet-live',
    title: 'IntelMeet — Real-Time Video Meeting App',
    category: 'full-stack',
    categoryLabel: 'Full-Stack · Real-Time',
    role: 'Creator & Full-Stack Developer',
    date: 'Dec 2026',
    featured: true,
    image: 'assets/intelmeet.jpg',
    imageAlt: 'IntelMeet real-time video conferencing web application interface mockup',
    summary:
      'A mobile-friendly video meeting platform built with React 19, Firebase Auth, Cloud Firestore, and WebRTC — featuring 1-click Google Sign-In, instant meeting rooms, live chat, floating emoji reactions, screen sharing, shared notes, and local WebM recording playback.',
    highlights: [
      'WebRTC P2P Video',
      '1-Click Google Auth',
      'Hardened Firestore Rules',
      'Cloud Run + Pages',
    ],
    features: [
      '1-click Google Sign-In via Firebase Auth with guest preview fallback',
      'Instant meeting creation and shareable /room/CODE invite links',
      'Peer-to-peer WebRTC signaling powered by Cloud Firestore (plus Express & Socket.IO server)',
      'Searchable emoji picker, hover message reactions, and animated floating emoji bursts',
      'Screen sharing, raised hands, shared notes with .txt export, and IndexedDB WebM recordings',
      'Hardened Firestore security rules and automated GitHub Pages + Cloud Run deployment',
    ],
    tech: [
      'TypeScript',
      'React',
      'Vite',
      'Tailwind CSS',
      'Firebase Auth',
      'Cloud Firestore',
      'WebRTC',
      'Socket.IO',
      'Node.js',
      'Express',
      'Google Cloud Run',
      'GitHub Actions',
    ],
    links: [
      { label: 'Live Demo', url: 'https://aryanrajj07.github.io/intelmeet-live/', primary: true },
      { label: 'Cloud Run', url: 'https://intelmeet-1013888170552.asia-southeast1.run.app', primary: false },
      { label: 'GitHub', url: 'https://github.com/aryanrajj07/intelmeet-live', primary: false },
    ],
  },
  {
    id: 'ecommerce-qa-portfolio',
    repo: 'aryanrajj07/ecommerce-qa-portfolio',
    title: 'E-Commerce QA Automation Suite',
    category: 'qa',
    categoryLabel: 'QA Automation · CI/CD',
    role: 'QA Automation Engineer',
    date: 'Dec 2026',
    featured: false,
    image: 'assets/qa-suite.jpg',
    imageAlt: 'Automated QA testing pipeline with UI, API, and database validation layers',
    summary:
      'An end-to-end E-Commerce Quality Assurance framework combining manual QA documentation (84 test cases & RTM), Selenium UI automation (POM), REST API & JSON Schema testing, MySQL 8.0 / SQLite integrity validation, Allure reporting, and a daily GitHub Actions CI/CD pipeline.',
    highlights: [
      '84 Manual Test Cases',
      '50+ Automated Tests',
      'Docker MySQL 8.0',
      'Daily CI/CD Dashboard',
    ],
    features: [
      '17 Selenium WebDriver UI tests built with the Page Object Model (auth, search, filters, cart, checkout)',
      '21 REST API & JSON Schema tests across Automation Exercise and Fake Store CRUD endpoints',
      '12 SQL database integrity & reconciliation tests targeting MySQL 8.0 (with zero-setup SQLite mirror)',
      'Multi-tab Excel workbook with 84 test cases, 35 scenarios, and Requirements Traceability Matrix',
      'Jira defect import CSV, bug report templates, and Allure + HTML reporting with failure screenshots',
      'Scheduled daily GitHub Actions pipeline deploying an interactive live QA dashboard to GitHub Pages',
    ],
    tech: [
      'Python',
      'Selenium',
      'Pytest',
      'Page Object Model',
      'Requests',
      'Postman',
      'JSON Schema',
      'MySQL',
      'SQLite',
      'Docker',
      'Allure Reports',
      'Jira',
      'openpyxl',
      'GitHub Actions',
    ],
    links: [
      { label: 'Live Dashboard', url: 'https://aryanrajj07.github.io/ecommerce-qa-portfolio/', primary: true },
      { label: 'GitHub', url: 'https://github.com/aryanrajj07/ecommerce-qa-portfolio', primary: false },
    ],
  },
  {
    id: 'fruitkha-store',
    repo: 'aryanrajj07/Fruits-selling-website_project',
    title: 'Fruitkha — Organic Fruit E-Commerce Store',
    category: 'ecommerce',
    categoryLabel: 'Frontend · E-Commerce',
    role: 'Lead Developer',
    date: 'Aug 2024 – Dec 2026',
    featured: false,
    image: 'assets/fruitkha.jpg',
    imageAlt: 'Studio photograph of fresh organic seasonal fruits arranged on stone',
    summary:
      'A responsive multi-page online fruit storefront featuring category filtering, live search overlay, wishlist & pack-size selection, localStorage basket drawer, promo codes, printable GST invoices, and a multi-method payment gateway supporting UPI/QR, Cards, Net Banking, Wallets, and COD.',
    highlights: [
      'UPI / Card / COD UI',
      'Promo Codes & Wishlist',
      'GST Invoice Receipts',
    ],
    features: [
      'Editorial multi-page storefront: home, shop, product detail, cart, checkout, journal, and contact',
      'Live search overlay, category filters (Berries, Citrus, Tropical, Orchard), and sort controls',
      'localStorage-persisted basket drawer with coupon codes (FRESH10, WELCOME50, FRUIT20)',
      'Interactive payment gateway with dynamic UPI QR, Luhn card check, live card preview, and Razorpay hook',
      'Order history persistence and printable GST invoice receipt generation',
    ],
    tech: [
      'JavaScript',
      'HTML5',
      'CSS3',
      'PHP',
      'localStorage',
      'Razorpay Ready',
      'GitHub Pages',
    ],
    links: [
      { label: 'Live Demo', url: 'https://aryanrajj07.github.io/Fruits-selling-website_project/', primary: true },
      { label: 'GitHub', url: 'https://github.com/aryanrajj07/Fruits-selling-website_project', primary: false },
    ],
  },
  {
    id: 'pathfinder-ai',
    repo: 'aryanrajj07/AI-based-learning-systems',
    title: 'PathFinder AI — Career Guidance Platform',
    category: 'ai',
    categoryLabel: 'AI · Web Platform',
    role: 'Supporting Developer',
    date: 'Aug 2025 – May 2026',
    featured: false,
    image: 'assets/pathfinder.jpg',
    imageAlt: 'Editorial compass pathway illustration representing AI career guidance',
    summary:
      'An AI-powered career navigation and personalized learning web app helping students explore Science, Commerce, and Arts streams through interactive quizzes, an AI guidance chatbot, college & scholarship discovery, PDF result export, and Supabase authentication.',
    highlights: [
      '10K+ Users Guided',
      '85% Match Accuracy',
      'PDF Report Export',
    ],
    features: [
      'Interactive quiz-based career stream recommendation engine (Science / Commerce / Arts)',
      'Integrated AI chatbot offering personalized guidance and learning feedback',
      'College and scholarship directory with visual analytics via Recharts',
      'Downloadable and shareable PDF result reports powered by jsPDF & html2canvas',
      'Supabase auth & database with PWA support, Framer Motion transitions, and Vitest setup',
    ],
    tech: [
      'TypeScript',
      'React',
      'Vite',
      'Tailwind CSS',
      'Supabase',
      'Framer Motion',
      'Radix UI',
      'Recharts',
      'jsPDF',
      'Zod',
      'Vitest',
      'PWA',
      'Vercel',
    ],
    links: [
      { label: 'Live Demo', url: 'https://career-guider-six.vercel.app/about', primary: true },
      { label: 'GitHub', url: 'https://github.com/aryanrajj07/AI-based-learning-systems', primary: false },
    ],
  },
  {
    id: 'cgpa-converter',
    repo: 'aryanrajj07/CGPA-into-percentage-conveter-app',
    title: 'CGPA / SGPA to Percentage Converter',
    category: 'python',
    categoryLabel: 'Python · Desktop Utility',
    role: 'Developer',
    date: 'May 2026 – Jun 2026',
    featured: false,
    image: 'assets/cgpa.jpg',
    imageAlt: 'Sleek glass dial illustration representing academic GPA to percentage conversion',
    summary:
      'A lightweight Python desktop application built with Tkinter and ttk that converts CGPA or SGPA into academic percentage (using the standard × 9.5 formula) with smooth animated color transitions, pulsing feedback, and instant validation.',
    highlights: [
      'Zero External Deps',
      'Animated Tkinter UI',
      'Instant Validation',
    ],
    features: [
      'Accurate CGPA & SGPA to percentage calculation using the standard 9.5 multiplier',
      'Smooth animated background hue transitions and pulsing result typography',
      'Clean centered layout with graceful error handling for non-numeric input',
      'Built purely with Python standard library (Tkinter / ttk) for instant local execution',
    ],
    tech: ['Python', 'Tkinter', 'GUI Development'],
    links: [
      { label: 'GitHub', url: 'https://github.com/aryanrajj07/CGPA-into-percentage-conveter-app', primary: true },
    ],
  },
];

const SKILL_GROUPS = [
  {
    title: 'Languages',
    skills: ['TypeScript', 'Python', 'JavaScript', 'HTML5', 'CSS3', 'PHP', 'SQL', 'Java', 'C', 'C++'],
  },
  {
    title: 'Frontend & UI',
    skills: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Framer Motion',
      'Radix UI',
      'Recharts',
      'PWA',
      'localStorage',
      'Tkinter',
    ],
  },
  {
    title: 'Backend, Real-Time & Cloud',
    skills: [
      'Node.js',
      'Express',
      'WebRTC',
      'Socket.IO',
      'Firebase Auth',
      'Cloud Firestore',
      'Supabase',
      'Google Cloud Run',
      'Vercel',
      'REST APIs',
    ],
  },
  {
    title: 'QA Automation & Testing',
    skills: [
      'Selenium',
      'Pytest',
      'Page Object Model',
      'Requests',
      'Postman',
      'JSON Schema',
      'Allure Reports',
      'Vitest',
      'Jira',
      'openpyxl',
    ],
  },
  {
    title: 'Data, DevOps & Tooling',
    skills: [
      'MySQL',
      'SQLite',
      'Docker',
      'Git',
      'GitHub',
      'GitHub Actions',
      'GitHub Pages',
      'jsPDF',
      'Zod',
      'VS Code',
    ],
  },
  {
    title: 'Core CS & Soft Skills',
    skills: [
      'DSA',
      'OOP',
      'DBMS',
      'Security Rules',
      'GUI Development',
      'Razorpay Ready',
      'Problem Solving',
      'Teamwork',
      'Communication',
    ],
  },
];

const CATEGORIES = [
  { id: 'all', label: 'All Work' },
  { id: 'full-stack', label: 'Full-Stack' },
  { id: 'qa', label: 'QA & Testing' },
  { id: 'ecommerce', label: 'E-Commerce' },
  { id: 'ai', label: 'AI & Web' },
  { id: 'python', label: 'Python' },
];

/* ─── DOM Helpers ─── */
const projectsGrid = document.getElementById('projectsGrid');
const filterTabs = document.getElementById('filterTabs');
const skillsGrid = document.getElementById('skillsGrid');
const activeSkillBanner = document.getElementById('activeSkillFilter');
const activeSkillName = document.getElementById('activeSkillName');
const clearSkillBtn = document.getElementById('clearSkillFilter');
const emptyProjects = document.getElementById('emptyProjects');
const resetAllBtn = document.getElementById('resetFiltersBtn');

const modalBackdrop = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalImg = document.getElementById('modalImg');
const modalCategory = document.getElementById('modalCategory');
const modalRole = document.getElementById('modalRole');
const modalDate = document.getElementById('modalDate');
const modalRepo = document.getElementById('modalRepo');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalFeatures = document.getElementById('modalFeatures');
const modalTech = document.getElementById('modalTech');
const modalActions = document.getElementById('modalActions');
const toastEl = document.getElementById('toast');

let currentCategory = 'all';
let currentSkill = null;
let lastFocusedEl = null;

function countProjectsWithSkill(skill) {
  return PROJECTS.filter((p) => p.tech.includes(skill)).length;
}

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.remove('show'), 2400);
}

/* ─── Render Filter Tabs ─── */
function renderFilterTabs() {
  filterTabs.innerHTML = CATEGORIES.map((cat) => {
    const count =
      cat.id === 'all'
        ? PROJECTS.length
        : PROJECTS.filter((p) => p.category === cat.id).length;
    const activeClass = cat.id === currentCategory ? ' active' : '';
    return `
      <button
        type="button"
        class="filter-tab${activeClass}"
        data-category="${cat.id}"
        aria-pressed="${cat.id === currentCategory}"
      >
        <span>${cat.label}</span>
        <span class="filter-count">${count}</span>
      </button>
    `;
  }).join('');

  filterTabs.querySelectorAll('.filter-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentCategory = btn.dataset.category;
      currentSkill = null;
      syncUI();
    });
  });
}

/* ─── Render Projects ─── */
function renderProjects() {
  projectsGrid.innerHTML =
    PROJECTS.map((project) => {
      const cardClass = project.featured ? 'project-card featured reveal' : 'project-card reveal';
      const externalLinks = project.links
        .map(
          (link) => `
          <a
            href="${escapeHtml(link.url)}"
            target="_blank"
            rel="noopener noreferrer"
            class="project-link${link.primary ? ' primary-link' : ''}"
          >
            ${escapeHtml(link.label)}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M7 17L17 7"></path>
              <path d="M7 7h10v10"></path>
            </svg>
          </a>
        `
        )
        .join('');

      const shownTech = project.featured ? project.tech.slice(0, 8) : project.tech.slice(0, 6);
      const extraCount = project.tech.length - shownTech.length;

      return `
        <article
          class="${cardClass}"
          data-id="${project.id}"
          data-category="${project.category}"
          data-tech="${escapeHtml(project.tech.join('|'))}"
        >
          <div class="project-media">
            <button type="button" class="project-media-btn" data-open-modal="${project.id}" aria-label="View details for ${escapeHtml(project.title)}">
              <img src="${project.image}" alt="${escapeHtml(project.imageAlt)}" width="1280" height="720" />
            </button>
          </div>
          <div class="project-body">
            <div>
              <div class="project-meta-top">
                <span class="project-category">${escapeHtml(project.categoryLabel)}</span>
                <span class="project-date">${escapeHtml(project.date)}</span>
              </div>
              <h3 style="margin-top:0.55rem;margin-bottom:0.7rem;">
                <button type="button" class="project-title" data-open-modal="${project.id}">
                  ${escapeHtml(project.title)}
                </button>
              </h3>
              <p class="project-desc">${escapeHtml(project.summary)}</p>
              <div class="project-highlights" style="margin-top:1rem;">
                ${project.highlights.map((h) => `<span>${escapeHtml(h)}</span>`).join('')}
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:1rem;">
              <div class="project-tech">
                ${shownTech.map((t) => `<span class="tech-chip">${escapeHtml(t)}</span>`).join('')}
                ${extraCount > 0 ? `<span class="tech-chip">+${extraCount}</span>` : ''}
              </div>
              <div class="project-footer">
                <div class="project-links">${externalLinks}</div>
                <button type="button" class="btn btn-ghost" data-open-modal="${project.id}">
                  Details
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('') +
    `
      <div class="empty-projects" id="emptyProjectsFallback" hidden>
        <p style="margin-bottom:1rem;">No projects match the current filter.</p>
        <button type="button" class="btn btn-secondary" id="resetInlineBtn">Reset Filters</button>
      </div>
    `;

  projectsGrid.querySelectorAll('[data-open-modal]').forEach((el) => {
    el.addEventListener('click', () => openProjectModal(el.dataset.openModal));
  });

  const resetInlineBtn = document.getElementById('resetInlineBtn');
  if (resetInlineBtn) {
    resetInlineBtn.addEventListener('click', () => {
      currentCategory = 'all';
      currentSkill = null;
      syncUI();
    });
  }
}

/* ─── Render Skills Matrix ─── */
function renderSkills() {
  skillsGrid.innerHTML = SKILL_GROUPS.map((group) => {
    const pills = group.skills
      .map((skill) => {
        const count = countProjectsWithSkill(skill);
        if (count > 0) {
          const selectedClass = currentSkill === skill ? ' selected' : '';
          return `
            <button
              type="button"
              class="skill-pill${selectedClass}"
              data-skill="${escapeHtml(skill)}"
              title="Filter projects using ${escapeHtml(skill)}"
            >
              <span>${escapeHtml(skill)}</span>
              <span class="skill-usage">${count}</span>
            </button>
          `;
        }
        return `<span class="skill-pill">${escapeHtml(skill)}</span>`;
      })
      .join('');

    return `
      <div class="skill-group reveal">
        <div class="skill-group-head">
          <h3 class="skill-group-title">${escapeHtml(group.title)}</h3>
          <span class="skill-group-count">${group.skills.length}</span>
        </div>
        <div class="skill-list">${pills}</div>
      </div>
    `;
  }).join('');

  skillsGrid.querySelectorAll('button.skill-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const skill = btn.dataset.skill;
      if (currentSkill === skill) {
        currentSkill = null;
      } else {
        currentSkill = skill;
        currentCategory = 'all';
      }
      syncUI();
      if (currentSkill) {
        document.getElementById('projects').scrollIntoView({ behavior: 'smooth', block: 'start' });
        showToast(`Showing projects using ${skill}`);
      }
    });
  });
}

/* ─── Sync Filters & Active States ─── */
function syncUI() {
  filterTabs.querySelectorAll('.filter-tab').forEach((btn) => {
    const isActive = !currentSkill && btn.dataset.category === currentCategory;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  skillsGrid.querySelectorAll('button.skill-pill').forEach((btn) => {
    btn.classList.toggle('selected', btn.dataset.skill === currentSkill);
  });

  if (currentSkill) {
    activeSkillName.textContent = currentSkill;
    activeSkillBanner.hidden = false;
  } else {
    activeSkillBanner.hidden = true;
  }

  let visibleCount = 0;
  projectsGrid.querySelectorAll('.project-card').forEach((card) => {
    const matchesCategory = currentCategory === 'all' || card.dataset.category === currentCategory;
    const techList = (card.dataset.tech || '').split('|');
    const matchesSkill = !currentSkill || techList.includes(currentSkill);
    const shouldShow = matchesCategory && matchesSkill;
    card.classList.toggle('is-hidden', !shouldShow);
    if (shouldShow) visibleCount++;
  });

  const fallback = document.getElementById('emptyProjectsFallback');
  if (fallback) fallback.hidden = visibleCount > 0;
  if (emptyProjects) emptyProjects.hidden = true;
}

if (clearSkillBtn) {
  clearSkillBtn.addEventListener('click', () => {
    currentSkill = null;
    syncUI();
  });
}

if (resetAllBtn) {
  resetAllBtn.addEventListener('click', () => {
    currentCategory = 'all';
    currentSkill = null;
    syncUI();
  });
}

/* ─── Project Details Modal ─── */
function openProjectModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  lastFocusedEl = document.activeElement;
  modalImg.src = project.image;
  modalImg.alt = project.imageAlt;
  modalCategory.textContent = project.categoryLabel;
  modalRole.textContent = project.role;
  modalDate.textContent = project.date;
  modalRepo.textContent = project.repo;
  modalTitle.textContent = project.title;
  modalDesc.textContent = project.summary;

  modalFeatures.innerHTML = project.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('');
  modalTech.innerHTML = project.tech.map((t) => `<span class="tech-chip">${escapeHtml(t)}</span>`).join('');
  modalActions.innerHTML = project.links
    .map(
      (link) => `
      <a
        href="${escapeHtml(link.url)}"
        target="_blank"
        rel="noopener noreferrer"
        class="btn ${link.primary ? 'btn-primary' : 'btn-secondary'}"
      >
        ${escapeHtml(link.label)}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M7 17L17 7"></path>
          <path d="M7 7h10v10"></path>
        </svg>
      </a>
    `
    )
    .join('');

  modalBackdrop.classList.add('open');
  modalBackdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  modalClose.focus();
}

function closeProjectModal() {
  modalBackdrop.classList.remove('open');
  modalBackdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
    lastFocusedEl.focus();
  }
}

modalClose.addEventListener('click', closeProjectModal);
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeProjectModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) {
    closeProjectModal();
  }
});

/* ─── Certificate Preview Modal (Internship, Experience & Training) ─── */
const CERTIFICATES = {
  internship: {
    title: 'Zidio Development — Certificate of Internship',
    meta: 'Certificate ID: ZID-V-AABFE80F37C0 · Issued Sep 23, 2026',
    image: 'assets/zidio-certificate-preview.jpg',
    alt: 'Zidio Development Certificate of Internship awarded to Aryan Kumar Raj for Web Development',
    pdf: 'assets/zidio-internship-certificate.pdf',
    verifyUrl: '',
  },
  experience: {
    title: 'Zidio Development — Certificate of Experience',
    meta: 'Ref: ZID-EXP-66A9D6B · Authorized Signatory: Mr. Shakti Prasad · Issued Sep 23, 2026',
    image: 'assets/zidio-experience-preview.jpg',
    alt: 'Zidio Development Certificate of Experience awarded to Aryan Kumar Raj as Web Development Intern',
    pdf: 'assets/zidio-experience-certificate.pdf',
    verifyUrl: 'https://zidio.in/verify',
  },
  training: {
    title: 'Zidio Development — Certificate of Training',
    meta: 'Certificate ID: ZID-V-AB2E866A0DEB · Issued Sep 23, 2026',
    image: 'assets/zidio-training-preview.jpg',
    alt: 'Zidio Development Certificate of Training awarded to Aryan Kumar Raj for Web Development',
    pdf: 'assets/zidio-training-certificate.pdf',
    verifyUrl: '',
  },
};

const certModal = document.getElementById('certModal');
const certModalImg = document.getElementById('certModalImg');
const certModalTitle = document.getElementById('certModalTitle');
const certModalMeta = document.getElementById('certModalMeta');
const certModalPdf = document.getElementById('certModalPdf');
const certModalVerify = document.getElementById('certModalVerify');
const certModalClose = document.getElementById('certModalClose');
let lastCertFocusEl = null;

function openCertModal(certKey) {
  const cert = CERTIFICATES[certKey] || CERTIFICATES.internship;
  if (!certModal || !cert) return;
  lastCertFocusEl = document.activeElement;
  if (certModalImg) {
    certModalImg.src = cert.image;
    certModalImg.alt = cert.alt;
  }
  if (certModalTitle) certModalTitle.textContent = cert.title;
  if (certModalMeta) certModalMeta.textContent = cert.meta;
  if (certModalPdf) certModalPdf.href = cert.pdf;
  if (certModalVerify) {
    if (cert.verifyUrl) {
      certModalVerify.href = cert.verifyUrl;
      certModalVerify.hidden = false;
    } else {
      certModalVerify.hidden = true;
    }
  }
  certModal.classList.add('open');
  certModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (certModalClose) certModalClose.focus();
}

function closeCertModal() {
  if (!certModal) return;
  certModal.classList.remove('open');
  certModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastCertFocusEl && typeof lastCertFocusEl.focus === 'function') {
    lastCertFocusEl.focus();
  }
}

document.querySelectorAll('[data-open-cert]').forEach((btn) => {
  btn.addEventListener('click', () => openCertModal(btn.dataset.openCert));
});

if (certModalClose) {
  certModalClose.addEventListener('click', closeCertModal);
}
if (certModal) {
  certModal.addEventListener('click', (e) => {
    if (e.target === certModal) closeCertModal();
  });
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && certModal && certModal.classList.contains('open')) {
    closeCertModal();
  }
});

/* ─── Theme Toggle ─── */
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('akr-theme');
if (savedTheme === 'light' || savedTheme === 'dark') {
  document.documentElement.setAttribute('data-theme', savedTheme);
}

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  const next = current === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('akr-theme', next);
});

/* ─── Mobile Drawer ─── */
const hamburger = document.getElementById('hamburger');
const mobileDrawer = document.getElementById('mobileDrawer');

hamburger.addEventListener('click', () => {
  const isOpen = mobileDrawer.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

mobileDrawer.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => {
    mobileDrawer.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

/* ─── Copy Email ─── */
const copyEmailBtn = document.getElementById('copyEmailBtn');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    const email = 'aryanjnv1234@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      showToast('Email copied to clipboard');
    } catch {
      showToast(email);
    }
  });
}

/* ─── Scroll Progress & Active Nav Spy ─── */
const scrollProgress = document.getElementById('scrollProgress');
const sections = Array.from(document.querySelectorAll('main section[id]'));
const navLinks = Array.from(document.querySelectorAll('.nav-links .nav-link'));

function onScroll() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
  scrollProgress.style.width = `${pct}%`;

  let currentId = sections[0]?.id || '';
  for (const sec of sections) {
    if (window.scrollY >= sec.offsetTop - 160) {
      currentId = sec.id;
    }
  }
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });
}

window.addEventListener('scroll', onScroll, { passive: true });

/* ─── Initialize & Reveal Observer ─── */
renderFilterTabs();
renderProjects();
renderSkills();
syncUI();
onScroll();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* ─── Email Notifications via FormSubmit (Visit Alerts + Direct Messages) ─── */
const EMAIL_NOTIFY_CONFIG = {
  endpoint: 'https://formsubmit.co/ajax/aryanjnv1234@gmail.com',
  enableVisitAlerts: true,
  sessionKey: 'akr-visit-alert-sent',
  muteKey: 'akr-skip-visit-alert',
};

function getDeviceType() {
  const w = window.innerWidth;
  if (w < 640) return 'Mobile';
  if (w < 1024) return 'Tablet';
  return 'Desktop';
}

function isAutomatedVisitor() {
  if (navigator.webdriver) return true;
  return /bot|crawler|spider|preview|lighthouse|headless|slurp|mediapartners/i.test(
    navigator.userAgent || ''
  );
}

function formatISTTimestamp() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'medium',
      timeZone: 'Asia/Kolkata',
    }).format(new Date());
  } catch {
    return new Date().toISOString();
  }
}

/* Allow the owner to mute/unmute self-visit alerts via ?me=1 or ?me=0 */
try {
  const params = new URLSearchParams(window.location.search);
  if (params.get('me') === '1') {
    localStorage.setItem(EMAIL_NOTIFY_CONFIG.muteKey, '1');
    showToast('Self-visit email alerts muted on this browser');
  } else if (params.get('me') === '0') {
    localStorage.removeItem(EMAIL_NOTIFY_CONFIG.muteKey);
    showToast('Visit email alerts re-enabled on this browser');
  }
} catch {
  // Ignore URL parsing errors
}

async function sendPortfolioVisitAlert() {
  if (!EMAIL_NOTIFY_CONFIG.enableVisitAlerts) return;
  const host = window.location.hostname;
  if (
    window.location.protocol === 'file:' ||
    host === 'localhost' ||
    host === '127.0.0.1' ||
    !host
  ) {
    return;
  }
  if (isAutomatedVisitor()) return;

  try {
    if (localStorage.getItem(EMAIL_NOTIFY_CONFIG.muteKey) === '1') return;
    if (sessionStorage.getItem(EMAIL_NOTIFY_CONFIG.sessionKey) === '1') return;
    sessionStorage.setItem(EMAIL_NOTIFY_CONFIG.sessionKey, '1');
  } catch {
    // Continue gracefully if storage is restricted
  }

  let tz = 'Unknown';
  try {
    tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Unknown';
  } catch {
    // Ignore
  }

  const payload = {
    _subject: 'New Visit — Aryan Portfolio (aryanrajj07.github.io)',
    _template: 'table',
    _captcha: 'false',
    Event: 'Portfolio Page Visit',
    Page: window.location.href,
    Referrer: document.referrer || 'Direct / Bookmark',
    Device: getDeviceType(),
    Viewport: `${window.innerWidth} x ${window.innerHeight}`,
    Language: navigator.language || 'Unknown',
    Timezone: tz,
    'Visited At (IST)': formatISTTimestamp(),
  };

  try {
    await fetch(EMAIL_NOTIFY_CONFIG.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      keepalive: true,
    });
  } catch {
    // Fail silently if blocked by ad-blocker or offline
  }
}

window.addEventListener('load', () => {
  setTimeout(sendPortfolioVisitAlert, 1500);
});

/* ─── Contact Form Submission ─── */
const contactForm = document.getElementById('contactForm');
const contactSubmitBtn = document.getElementById('contactSubmitBtn');
const formStatus = document.getElementById('formStatus');

if (contactForm && contactSubmitBtn && formStatus) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const hp = contactForm.querySelector('input[name="_honey"]');
    if (hp && hp.value) return;

    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    if (!name || !email || !message) {
      formStatus.className = 'form-status error';
      formStatus.textContent = 'Please fill in your name, email, and message.';
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formStatus.className = 'form-status error';
      formStatus.textContent = 'Please enter a valid email address.';
      return;
    }

    contactSubmitBtn.disabled = true;
    contactSubmitBtn.textContent = 'Sending...';
    formStatus.className = 'form-status';
    formStatus.textContent = '';

    try {
      const response = await fetch(EMAIL_NOTIFY_CONFIG.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `Portfolio Message from ${name}`,
          _replyto: email,
          _template: 'table',
          _captcha: 'false',
          Name: name,
          Email: email,
          Message: message,
          'Sent At (IST)': formatISTTimestamp(),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok && data.success !== 'false') {
        contactForm.reset();
        formStatus.className = 'form-status success';
        formStatus.textContent = 'Message sent! I will get back to you soon.';
        showToast('Message delivered successfully');
      } else {
        throw new Error(data.message || 'Unable to send right now.');
      }
    } catch {
      formStatus.className = 'form-status error';
      formStatus.textContent =
        'Could not send automatically — please email aryanjnv1234@gmail.com directly.';
    } finally {
      contactSubmitBtn.disabled = false;
      contactSubmitBtn.textContent = 'Send Message';
    }
  });
}
