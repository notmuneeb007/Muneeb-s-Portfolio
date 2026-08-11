/* =========================================================
   Abdul Muneeb — Portfolio (vanilla JS, no framework, no backend)
   ========================================================= */
(function () {
  'use strict';

  /* ---------------- content data ---------------- */
  const skillCategories = [
    { id: 'frontend', label: 'Frontend', skills: [
      { name: 'React', level: 88 }, { name: 'JavaScript (ES6+)', level: 90 },
      { name: 'Tailwind CSS', level: 92 }, { name: 'HTML5 & CSS3', level: 95 },
      { name: 'Framer Motion', level: 75 },
    ]},
    { id: 'backend', label: 'Backend', skills: [
      { name: 'Node.js', level: 80 }, { name: 'Express', level: 78 },
      { name: 'REST APIs', level: 82 }, { name: 'PHP', level: 65 },
    ]},
    { id: 'database', label: 'Database', skills: [
      { name: 'MongoDB', level: 78 }, { name: 'MySQL', level: 72 }, { name: 'Firebase', level: 70 },
    ]},
    { id: 'tools', label: 'Tools', skills: [
      { name: 'Git & GitHub', level: 85 }, { name: 'VS Code', level: 96 },
      { name: 'Figma', level: 68 }, { name: 'Postman', level: 80 },
    ]},
    { id: 'languages', label: 'Languages', skills: [
      { name: 'JavaScript', level: 90 }, { name: 'Python', level: 62 },
      { name: 'C++', level: 55 }, { name: 'SQL', level: 70 },
    ]},
    { id: 'cloud', label: 'Cloud & DevOps', skills: [
      { name: 'Vercel', level: 85 }, { name: 'Netlify', level: 82 },
      { name: 'GitHub Actions', level: 55 }, { name: 'Linux Basics', level: 60 },
    ]},
    { id: 'soft', label: 'Soft Skills', skills: [
      { name: 'Discipline', level: 95 }, { name: 'Problem Solving', level: 88 },
      { name: 'Self-Learning', level: 96 }, { name: 'Communication', level: 78 },
    ]},
  ];

  const circularSkills = [
    { name: 'React', level: 88 }, { name: 'Node.js', level: 80 }, { name: 'Tailwind', level: 92 },
    { name: 'MongoDB', level: 78 }, { name: 'Git', level: 85 }, { name: 'APIs', level: 82 },
  ];

  const codeIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 17l-5-5 5-5M16 7l5 5-5 5"/></svg>';

  const projects = [
    { id: 'school-management-system', title: 'School Management System', category: 'Full Stack',
      description: 'A role-based platform for admins, teachers and students to manage attendance, grades, timetables and fee records.',
      stack: ['React','Node.js','Express','MongoDB','Tailwind CSS'],
      features: ['Role-based access control','Attendance & grade tracking','Fee management'] },
    { id: 'ai-chat-application', title: 'AI Chat Application', category: 'AI / Full Stack',
      description: 'A streaming chat interface with conversation history, markdown rendering and prompt templates.',
      stack: ['React','Node.js','OpenAI API','WebSockets'],
      features: ['Streaming responses','Conversation history','Markdown & code blocks'] },
    { id: 'modern-ecommerce', title: 'Modern E-Commerce', category: 'Full Stack',
      description: 'A storefront with cart, checkout and an admin panel for inventory — built for speed.',
      stack: ['React','Redux','Node.js','MongoDB','Stripe-ready'],
      features: ['Cart & checkout flow','Admin inventory panel','Optimistic UI'] },
    { id: 'portfolio-website', title: 'Portfolio Website', category: 'Frontend',
      description: 'A personal portfolio system with theme switching, animated sections and a component library.',
      stack: ['React','Vite','Framer Motion','Tailwind CSS'],
      features: ['Dark / light themes','Reusable UI kit','Reveal animations'] },
    { id: 'admin-dashboard', title: 'Admin Dashboard', category: 'Frontend',
      description: 'A data-dense dashboard with charts, tables and filters, focused on legibility at scale.',
      stack: ['React','Recharts','Tailwind CSS','React Query'],
      features: ['Live data charts','Sortable data tables','Saved filters'] },
    { id: 'weather-app', title: 'Weather App', category: 'Frontend',
      description: 'A minimal weather lookup app with geolocation, 5-day forecasts and animated icons.',
      stack: ['React','OpenWeather API','CSS Animations'],
      features: ['Geolocation lookup','5-day forecast','Unit switching'] },
    { id: 'task-manager', title: 'Task Manager', category: 'Full Stack',
      description: 'A kanban-style task manager with drag-and-drop columns and per-board collaboration.',
      stack: ['React','Node.js','MongoDB','DnD Kit'],
      features: ['Drag & drop boards','Due date reminders','Activity log'] },
    { id: 'expense-tracker', title: 'Expense Tracker', category: 'Full Stack',
      description: 'A personal finance tracker with category budgets, summaries and exportable reports.',
      stack: ['React','Node.js','MySQL','Chart.js'],
      features: ['Category budgets','Monthly summaries','CSV export'] },
  ];
  const projectCategories = ['All', 'Full Stack', 'Frontend', 'AI / Full Stack'];

  const services = [
    { title: 'Website Development', description: 'End-to-end builds — from a blank page to a fully deployed, production-ready site.', points: ['Requirements & planning','Design to code','Deployment & handover'] },
    { title: 'Frontend Development', description: 'Interfaces that feel fast and precise, built with modern component patterns.', points: ['Component systems','Responsive layouts','Animation & micro-interactions'] },
    { title: 'Backend Development', description: 'Reliable server-side logic and data models that scale with your product.', points: ['Node.js & Express APIs','Database schema design','Auth & access control'] },
    { title: 'API Development', description: 'Clean, documented REST APIs built for other teams and apps to build on top of.', points: ['RESTful endpoint design','Third-party integrations','API documentation'] },
    { title: 'Responsive Design', description: 'Layouts tested and tuned across phones, tablets, laptops and ultra-wide displays.', points: ['Mobile-first builds','Cross-device QA','Fluid typography & spacing'] },
    { title: 'Performance Optimization', description: 'Auditing and fixing what makes a site feel slow — bundle size, images, render cost.', points: ['Lighthouse audits','Code splitting & lazy loading','Image optimization'] },
  ];

  const faqs = [
    { q: 'What is your typical process?', a: 'We start with a short discovery call to define scope, then I share a plan and rough timeline before writing any code. You get updates at each milestone.' },
    { q: 'Do you work with fixed budgets?', a: 'Yes — for clearly scoped projects I can quote a fixed price. For ongoing work, an hourly or milestone-based rate works better for both of us.' },
    { q: 'Can you work with an existing codebase?', a: 'Yes, I am comfortable reading and extending existing React or Node.js projects, given a short onboarding to the codebase first.' },
    { q: 'How do we communicate during a project?', a: 'Email or WhatsApp for day-to-day updates, with a shared doc or board tracking progress so you always know where things stand.' },
  ];

  const experience = [
    { period: '2025 — Present', title: 'Independent Full Stack Developer', org: 'Self-directed practice', description: 'Designing and building full stack applications end to end — from data models to polished interfaces — while documenting the process publicly.', tags: ['React','Node.js','MongoDB'] },
    { period: '2024 — 2025', title: 'Frontend Focus & UI Systems', org: 'Self-directed practice', description: 'Went deep on component architecture, responsive layout systems and animation, shipping several complete interface projects.', tags: ['React','Tailwind CSS','Framer Motion'] },
    { period: '2023 — 2024', title: 'First Steps in Web Development', org: 'Self-taught, age 10 onward', description: 'Started with HTML, CSS and JavaScript fundamentals, then moved into small interactive projects to build core problem-solving habits.', tags: ['HTML','CSS','JavaScript'] },
  ];

  const education = [
    { period: '2025 — Present', title: 'First Year (Intermediate)', org: 'College, Lahore', description: 'Currently studying First Year alongside independent software development work.' },
    { period: '2024 — 2025', title: 'Matriculation — 1155 Marks', org: 'Samanabad, Lahore', description: 'Completed Matric with a strong academic record while actively building coding projects on the side.' },
    { period: 'Ongoing', title: 'Self-Directed Engineering Study', org: 'Documentation, courses & practice', description: 'Continuous, structured self-study in full stack development — the primary source of everything above.' },
  ];

  const futureGoals = [
    'Take on freelance client projects and deliver production-grade results.',
    'Deepen backend and system design skills alongside formal education.',
    'Contribute to open-source projects and build a public engineering track record.',
    'Become one of the world\u2019s best full stack developers.',
  ];

  const certificates = [
    { title: 'JavaScript Algorithms & Data Structures', issuer: 'freeCodeCamp', year: '2025' },
    { title: 'Responsive Web Design', issuer: 'freeCodeCamp', year: '2024' },
    { title: 'React — The Complete Guide', issuer: 'Online Course', year: '2025' },
    { title: 'Node.js API Development', issuer: 'Online Course', year: '2025' },
    { title: 'Git & GitHub Essentials', issuer: 'Online Course', year: '2024' },
    { title: 'UI/UX Design Fundamentals', issuer: 'Online Course', year: '2025' },
  ];

  const testimonials = [
    { name: 'Sara Ahmed', role: 'Startup Founder', quote: 'Abdul delivered a clean, fast admin dashboard well ahead of schedule and explained every decision clearly along the way.', rating: 5 },
    { name: 'Bilal Raza', role: 'Product Manager', quote: 'The attention to detail in the UI was way beyond what I expected. Every state — loading, empty, error — was handled properly.', rating: 5 },
    { name: 'Hina Malik', role: 'Small Business Owner', quote: 'My site finally feels premium. Abdul was patient with my feedback and made changes fast without breaking anything.', rating: 5 },
    { name: 'Usman Tariq', role: 'Fellow Developer', quote: 'Solid code structure and genuinely thoughtful component design — impressive discipline for someone this early in their career.', rating: 4 },
  ];

  const svgIcons = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>',
    cap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.5 7 1-5 5 1.3 7L12 18l-6.3 3.5L7 14.5l-5-5 7-1z"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>',
  };

  /* ---------------- helpers ---------------- */
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };

  /* ---------------- theme ---------------- */
  function initTheme() {
    const root = document.documentElement;
    const toggle = $('#theme-toggle');
    const sync = () => toggle.setAttribute('aria-pressed', root.classList.contains('dark'));
    sync();
    toggle.addEventListener('click', () => {
      root.classList.toggle('dark');
      localStorage.setItem('am-theme', root.classList.contains('dark') ? 'dark' : 'light');
      localStorage.setItem('am-theme-manual', '1');
      sync();
    });
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('am-theme-manual')) {
        root.classList.toggle('dark', e.matches);
        sync();
      }
    });
  }

  /* ---------------- navbar / mobile menu / scroll spy ---------------- */
  function initNav() {
    const navbar = $('#navbar');
    const navLinks = $$('.nav-link');
    const sections = $$('main section[id]');

    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
      let current = sections[0] && sections[0].id;
      const y = window.scrollY + 120;
      sections.forEach((s) => { if (s.offsetTop <= y) current = s.id; });
      navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + current));

      const doc = document.documentElement;
      const scrollTop = doc.scrollTop || document.body.scrollTop;
      const height = doc.scrollHeight - doc.clientHeight;
      $('#scroll-progress').style.width = (height > 0 ? (scrollTop / height) * 100 : 0) + '%';

      $('#back-to-top').classList.toggle('visible', window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    $('#back-to-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------------- typed subtitle ---------------- */
  function initTyped() {
    const words = ['React & Node.js applications', 'Clean, maintainable code', 'Interfaces people enjoy using', 'Projects that actually ship'];
    const target = $('#typed-text');
    if (!target) return;
    let wordIndex = 0, sub = '', deleting = false;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) { target.textContent = words[0]; return; }

    function tick() {
      const current = words[wordIndex % words.length];
      const speed = deleting ? 35 : 65;
      if (!deleting) {
        if (sub.length < current.length) { sub = current.slice(0, sub.length + 1); }
        else { setTimeout(() => { deleting = true; tick(); }, 1400); return; }
      } else {
        if (sub.length > 0) { sub = current.slice(0, sub.length - 1); }
        else { deleting = false; wordIndex++; }
      }
      target.textContent = sub;
      setTimeout(tick, speed);
    }
    tick();
  }

  /* ---------------- editor tilt + contour drift ---------------- */
  function initHeroInteractions() {
    const wrap = $('#editor-wrap');
    const editor = $('#editor');
    if (wrap && editor) {
      wrap.addEventListener('mousemove', (e) => {
        const rect = wrap.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        editor.style.transform = `perspective(1200px) rotateX(${(0.5 - py) * 12}deg) rotateY(${(px - 0.5) * 12}deg)`;
      });
      wrap.addEventListener('mouseleave', () => { editor.style.transform = 'perspective(1200px) rotateX(0) rotateY(0)'; });
    }

    const group = $('#contour-group');
    if (group) {
      let tx = 0, ty = 0, cx = 0, cy = 0;
      window.addEventListener('mousemove', (e) => {
        const px = e.clientX / window.innerWidth - 0.5;
        const py = e.clientY / window.innerHeight - 0.5;
        tx = px * 24; ty = py * 16;
      });
      (function raf() {
        cx += (tx - cx) * 0.04; cy += (ty - cy) * 0.04;
        group.setAttribute('transform', `translate(${cx.toFixed(2)}, ${cy.toFixed(2)})`);
        requestAnimationFrame(raf);
      })();
    }
  }

  /* ---------------- counters ---------------- */
  function animateCounter(node) {
    const target = parseFloat(node.dataset.target);
    const decimals = parseInt(node.dataset.decimals || '0', 10);
    const duration = 1600;
    const start = performance.now();
    function frame(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target * eased;
      node.textContent = decimals ? val.toFixed(decimals) : Math.round(val);
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---------------- render: skills ---------------- */
  function renderSkills() {
    const tabs = $('#skill-tabs');
    const grid = $('#skills-grid');

    function showCategory(id) {
      const cat = skillCategories.find((c) => c.id === id);
      grid.innerHTML = '';
      cat.skills.forEach((s) => {
        const row = el(`
          <div class="skill-row reveal in">
            <div class="top"><span>${s.name}</span><span class="pct">${s.level}%</span></div>
            <div class="bar-track"><div class="bar-fill" data-level="${s.level}"></div></div>
          </div>`);
        grid.appendChild(row);
      });
      requestAnimationFrame(() => {
        $$('.bar-fill', grid).forEach((b) => { b.style.width = b.dataset.level + '%'; });
      });
      $$('.tab-btn', tabs).forEach((b) => b.classList.toggle('active', b.dataset.id === id));
    }

    skillCategories.forEach((cat, i) => {
      const btn = el(`<button class="tab-btn${i === 0 ? ' active' : ''}" data-id="${cat.id}" role="tab">${cat.label}</button>`);
      btn.addEventListener('click', () => showCategory(cat.id));
      tabs.appendChild(btn);
    });
    showCategory(skillCategories[0].id);

    const circGrid = $('#circular-grid');
    circularSkills.forEach((s) => {
      const circ = el(`
        <div class="circular reveal">
          <svg viewBox="0 0 80 80"><circle class="track" cx="40" cy="40" r="34"/><circle class="fill" cx="40" cy="40" r="34" data-level="${s.level}"/></svg>
          <div class="circular-inner">${s.level}%</div>
          <span class="label">${s.name}</span>
        </div>`);
      circGrid.appendChild(circ);
    });
  }

  /* ---------------- render: projects ---------------- */
  function renderProjects() {
    const filters = $('#project-filters');
    const grid = $('#projects-grid');
    const search = $('#project-search');
    const noResults = $('#no-projects');
    let activeCategory = 'All';

    projectCategories.forEach((cat, i) => {
      const btn = el(`<button class="tab-btn${i === 0 ? ' active' : ''}" data-cat="${cat}">${cat}</button>`);
      btn.addEventListener('click', () => { activeCategory = cat; $$('.tab-btn', filters).forEach((b) => b.classList.toggle('active', b === btn)); applyFilter(); });
      filters.appendChild(btn);
    });

    projects.forEach((p) => {
      const card = el(`
        <article class="project-card card reveal" data-cat="${p.category}" data-search="${(p.title + ' ' + p.stack.join(' ')).toLowerCase()}">
          <div class="project-thumb">${codeIcon}<span class="chip cat-chip">${p.category}</span></div>
          <div class="project-body">
            <h3>${p.title}</h3>
            <p class="desc">${p.description}</p>
            <div class="project-stack">${p.stack.map((s) => `<span class="chip">${s}</span>`).join('')}</div>
            <ul class="project-features">${p.features.map((f) => `<li>${f}</li>`).join('')}</ul>
            <div class="project-actions">
              <a href="#" class="btn btn-outline" onclick="return false">GitHub</a>
              <a href="#" class="btn btn-primary" onclick="return false">Live Demo</a>
            </div>
          </div>
        </article>`);
      grid.appendChild(card);
    });

    function applyFilter() {
      const q = search.value.trim().toLowerCase();
      let visible = 0;
      $$('.project-card', grid).forEach((card) => {
        const matchesCat = activeCategory === 'All' || card.dataset.cat === activeCategory;
        const matchesQuery = !q || card.dataset.search.includes(q);
        const show = matchesCat && matchesQuery;
        card.classList.toggle('hidden', !show);
        if (show) visible++;
      });
      noResults.style.display = visible === 0 ? 'block' : 'none';
    }
    search.addEventListener('input', applyFilter);
  }

  /* ---------------- render: timelines ---------------- */
  function renderTimeline(containerId, items) {
    const container = document.getElementById(containerId);
    items.forEach((item) => {
      const node = el(`
        <div class="timeline-item reveal">
          <span class="eyebrow">${item.period}</span>
          <h3>${item.title}</h3>
          <p class="org">${item.org}</p>
          <p>${item.description}</p>
          ${item.tags ? `<div class="tags">${item.tags.map((t) => `<span class="chip">${t}</span>`).join('')}</div>` : ''}
        </div>`);
      container.appendChild(node);
    });
  }

  /* ---------------- render: future goals ---------------- */
  function renderFutureGoals() {
    const list = $('#future-goals');
    futureGoals.forEach((g, i) => {
      const li = el(`<li style="display:flex; gap:.6rem; align-items:flex-start; font-size:.88rem; color:var(--text-soft); line-height:1.6"><span style="font-family:var(--font-mono); font-size:.8rem; color:var(--primary)">${String(i + 1).padStart(2, '0')}</span>${g}</li>`);
      list.appendChild(li);
    });
  }

  /* ---------------- render: services + faq ---------------- */
  function renderServices() {
    const grid = $('#services-grid');
    services.forEach((s, i) => {
      const card = el(`
        <div class="service-card card reveal">
          <span class="idx">${String(i + 1).padStart(2, '0')}</span>
          <h3>${s.title}</h3>
          <p>${s.description}</p>
          <ul>${s.points.map((p) => `<li>${svgIcons.check}${p}</li>`).join('')}</ul>
        </div>`);
      grid.appendChild(card);
    });

    const acc = $('#faq-accordion');
    faqs.forEach((f, i) => {
      const item = el(`
        <div class="acc-item${i === 0 ? ' open' : ''}">
          <button aria-expanded="${i === 0}">${f.q}${svgIcons.chevron}</button>
          <div class="acc-body"><p>${f.a}</p></div>
        </div>`);
      item.querySelector('button').addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        $$('.acc-item', acc).forEach((it) => { it.classList.remove('open'); it.querySelector('button').setAttribute('aria-expanded', 'false'); });
        if (!isOpen) { item.classList.add('open'); item.querySelector('button').setAttribute('aria-expanded', 'true'); }
      });
      acc.appendChild(item);
    });
  }

  /* ---------------- render: certificates ---------------- */
  function renderCertificates() {
    const grid = $('#cert-grid');
    certificates.forEach((c) => {
      const card = el(`
        <div class="cert-card card reveal">
          <div class="cert-icon">${svgIcons.cap}</div>
          <div><h3>${c.title}</h3><div class="meta">${c.issuer} • ${c.year}</div></div>
        </div>`);
      grid.appendChild(card);
    });
  }

  /* ---------------- render: testimonials ---------------- */
  function renderTestimonials() {
    const grid = $('#testi-grid');
    testimonials.forEach((t) => {
      const initials = t.name.split(' ').map((n) => n[0]).join('');
      let stars = '';
      for (let i = 0; i < 5; i++) stars += `<span class="${i < t.rating ? 'filled' : ''}">${svgIcons.star}</span>`;
      const card = el(`
        <div class="testi-card card reveal">
          <div class="testi-stars">${stars}</div>
          <p class="quote">&ldquo;${t.quote}&rdquo;</p>
          <div class="testi-person">
            <div class="testi-avatar">${initials}</div>
            <div><div class="name">${t.name}</div><div class="role">${t.role}</div></div>
          </div>
        </div>`);
      grid.appendChild(card);
    });
  }

  /* ---------------- toasts ---------------- */
  function showToast(message, type) {
    const stack = $('#toast-stack');
    const icon = type === 'error'
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v5M12 16h.01"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 12l3 3 5-6"/></svg>';
    const toast = el(`
      <div class="toast${type === 'error' ? ' error' : ''}" role="status">
        <span class="icon">${icon}</span>
        <p>${message}</p>
        <button class="close" aria-label="Dismiss">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
      </div>`);
    const remove = () => { toast.classList.add('out'); setTimeout(() => toast.remove(), 280); };
    toast.querySelector('.close').addEventListener('click', remove);
    stack.appendChild(toast);
    setTimeout(remove, 4500);
  }

  /* ---------------- contact form (frontend-only: opens mail client) ---------------- */
  function initContactForm() {
    const form = $('#contact-form');
    const success = $('#form-success');
    const submitBtn = $('#submit-btn');
    const submitLabel = $('#submit-label');

    function setError(field, msg) {
      const span = form.querySelector(`[data-error-for="${field}"]`);
      if (span) span.textContent = msg || '';
    }

    function validate(data) {
      let ok = true;
      setError('name', ''); setError('email', ''); setError('phone', ''); setError('subject', ''); setError('message', '');

      if (!data.name.trim()) { setError('name', 'Please enter your name.'); ok = false; }
      if (!data.email.trim()) { setError('email', 'Please enter your email.'); ok = false; }
      else if (!/^\S+@\S+\.\S+$/.test(data.email)) { setError('email', 'Enter a valid email address.'); ok = false; }
      if (data.phone && !/^[0-9+\-\s()]{7,}$/.test(data.phone)) { setError('phone', 'Enter a valid phone number.'); ok = false; }
      if (!data.subject.trim()) { setError('subject', 'Please add a subject.'); ok = false; }
      if (!data.message.trim()) { setError('message', 'Please write a short message.'); ok = false; }
      else if (data.message.trim().length < 20) { setError('message', 'Message should be at least 20 characters.'); ok = false; }

      return ok;
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = {
        name: form.name.value, email: form.email.value, phone: form.phone.value,
        subject: form.subject.value, message: form.message.value,
      };
      if (!validate(data)) return;

      submitBtn.disabled = true;
      submitLabel.textContent = 'Sending…';
      submitBtn.insertBefore(el('<span class="spinner"></span>'), submitBtn.firstChild);

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        const result = await res.json();

        if (result.success) {
          success.querySelector('h3').textContent = 'Message Sent!';
          success.querySelector('p').textContent = result.message;
          success.classList.add('visible');
          showToast(result.message, 'success');
          form.reset();
        } else {
          showToast(result.message || 'Something went wrong. Please try again.', 'error');
        }
      } catch (err) {
        showToast('Network error. Please check your connection or email me directly.', 'error');
      }

      submitBtn.disabled = false;
      submitLabel.textContent = 'Send Message';
      const spinner = submitBtn.querySelector('.spinner');
      if (spinner) spinner.remove();
      setTimeout(() => success.classList.remove('visible'), 5000);
    });
  }

  function initNewsletterForm() {
    const form = $('#newsletter-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = $('#nl-email');
      if (!/^\S+@\S+\.\S+$/.test(input.value)) { showToast('Enter a valid email address.', 'error'); return; }
      showToast('Subscribed — thanks for following along.', 'success');
      form.reset();
    });
  }

  /* ---------------- reveal on scroll + counters + bars trigger ---------------- */
  function initObservers() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');

        const counter = entry.target.matches('.counter') ? entry.target : entry.target.querySelector('.counter');
        if (counter && !counter.dataset.done) { counter.dataset.done = '1'; animateCounter(counter); }

        const fill = entry.target.matches('.circular .fill') ? entry.target : entry.target.querySelector('.circular .fill');
        if (fill && !fill.dataset.done) {
          fill.dataset.done = '1';
          const level = parseFloat(fill.dataset.level);
          const circumference = 2 * Math.PI * 34;
          requestAnimationFrame(() => { fill.style.strokeDashoffset = circumference - (level / 100) * circumference; });
        }

        io.unobserve(entry.target);
      });
    }, { threshold: 0.2 });

    $$('.reveal').forEach((node) => io.observe(node));
    $$('.counter').forEach((node) => io.observe(node));
    $$('.circular').forEach((node) => io.observe(node));
  }

  /* ---------------- init ---------------- */
  document.addEventListener('DOMContentLoaded', () => {
    $('#year').textContent = new Date().getFullYear();

    initTheme();
    initNav();
    initTyped();
    initHeroInteractions();

    renderSkills();
    renderProjects();
    renderTimeline('experience-timeline', experience);
    renderTimeline('education-timeline', education);
    renderFutureGoals();
    renderServices();
    renderCertificates();
    renderTestimonials();

    initContactForm();
    initNewsletterForm();

    initObservers();
  });
})();
