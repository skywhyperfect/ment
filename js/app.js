// ===== APP.JS — Common functions, navbar, theme, lang =====

// Toast system
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  const icons = { success: '✅', error: '❌', info: '💡' };
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span>${icons[type]}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(20px)'; toast.style.transition = '0.3s ease'; setTimeout(() => toast.remove(), 300); }, 3000);
}

// Theme toggle
function initTheme() {
  const btn = document.getElementById('theme-btn');
  if (!btn) return;
  const updateBtn = () => {
    btn.textContent = State.theme === 'dark' ? '☀️' : '🌙';
    document.documentElement.setAttribute('data-theme', State.theme);
  };
  updateBtn();
  btn.addEventListener('click', () => {
    State.theme = State.theme === 'dark' ? 'light' : 'dark';
    updateBtn();
  });
}

// Language selector
function initLang() {
  const sel = document.getElementById('lang-select');
  if (!sel) return;
  sel.value = State.lang;
  sel.addEventListener('change', () => {
    State.lang = sel.value;
    applyTranslations();
  });
  applyTranslations();
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = State.t(key);
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = val;
    } else {
      el.textContent = val;
    }
  });
}

// Navbar active link
function initNavActive() {
  const path = window.location.pathname;
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') && path.includes(a.getAttribute('href').replace('.html', ''))) {
      a.classList.add('active');
    }
  });
  // Handle index
  if (path === '/' || path.endsWith('index.html') || path === '/mentora/') {
    const homeLink = document.querySelector('.nav-links a[href="index.html"]') || document.querySelector('.nav-links a[href="/"]');
    if (homeLink) homeLink.classList.add('active');
  }
}

// Navbar auth state
function initNavAuth() {
  const user = State.user;
  const loginBtn = document.getElementById('nav-login-btn');
  const userMenu = document.getElementById('nav-user-menu');
  const adminLink = document.getElementById('nav-admin-link');
  const logoutBtn = document.getElementById('nav-logout-btn');
  const userAvatar = document.getElementById('nav-user-avatar');

  if (user) {
    if (loginBtn) loginBtn.classList.add('hidden');
    if (userMenu) userMenu.classList.remove('hidden');
    if (userAvatar) userAvatar.textContent = user.name ? user.name[0].toUpperCase() : '👤';
    if (adminLink) {
      if (user.isAdmin) adminLink.classList.remove('hidden');
      else adminLink.classList.add('hidden');
    }
  } else {
    if (loginBtn) loginBtn.classList.remove('hidden');
    if (userMenu) userMenu.classList.add('hidden');
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      State.user = null;
      showToast('Вы вышли из аккаунта', 'info');
      setTimeout(() => window.location.href = 'index.html', 500);
    });
  }
}

// Hamburger
function initHamburger() {
  const ham = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (!ham || !navLinks) return;
  ham.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  document.addEventListener('click', (e) => {
    if (!ham.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
    }
  });
}

// Format date
function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString(State.lang === 'ru' ? 'ru-RU' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' });
}

function isUrgent(dateStr) {
  if (!dateStr) return false;
  const diff = (new Date(dateStr) - new Date()) / (1000 * 60 * 60 * 24);
  return diff <= 14;
}

// Days until
function daysUntil(dateStr) {
  const diff = Math.ceil((new Date(dateStr) - new Date()) / (1000 * 60 * 60 * 24));
  return diff;
}

// Animate on scroll
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.card, .section-header').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
}

// Protect routes that require auth
function requireAuth(redirectTo = 'login.html') {
  if (!State.user) {
    window.location.href = redirectTo;
    return false;
  }
  return true;
}

// Require admin
function requireAdmin() {
  const user = State.user;
  if (!user || !user.isAdmin) {
    showToast('Нет доступа', 'error');
    setTimeout(() => window.location.href = 'index.html', 1000);
    return false;
  }
  return true;
}

// Init all
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initLang();
  initNavActive();
  initNavAuth();
  initHamburger();
  setTimeout(initScrollAnimations, 100);
});

// Shared UI Cards
function createOppCard(opp, isCatalog = false) {
  const saved = State.savedOpps.includes(opp.id);
  const urgent = isUrgent(opp.deadline);
  const title = State.lang === 'en' ? (opp.titleEn || opp.title) : State.lang === 'kz' ? (opp.titleKz || opp.title) : opp.title;
  const desc = State.lang === 'en' ? (opp.descriptionEn || opp.description) : opp.description;
  const detailsAction = isCatalog 
    ? `href="#" class="btn btn-primary btn-sm view-details-btn" data-id="${opp.id}" style="flex:1;"`
    : `href="opportunities.html?id=${opp.id}" class="btn btn-primary btn-sm" style="flex:1;"`;

  return `
    <div class="card opp-card animate-fade-up" data-category="${opp.category}">
      <div class="opp-card-header">
        <div class="opp-icon">${opp.image}</div>
        <div style="flex:1; min-width:0;">
          <div class="opp-title">${title}</div>
          <span class="opp-category cat-${opp.category}">${State.t('filter_' + opp.category) || opp.category}</span>
        </div>
      </div>
      <p class="opp-desc">${desc.substring(0, 110)}...</p>
      <div class="opp-tags">${(opp.tags || []).slice(0, 3).map(t => `<span class="tag">${t}</span>`).join('')}</div>
      <div class="opp-meta">
        <div class="opp-deadline ${urgent ? 'deadline-urgent' : ''}">
          📅 ${State.t('deadline')}: ${formatDate(opp.deadline)}
          ${urgent ? `<span class="badge badge-warning">⚡ ${daysUntil(opp.deadline)} дней</span>` : ''}
        </div>
        <div style="font-size:12px; color: var(--text-faint);">📍 ${opp.location}</div>
      </div>
      <div class="opp-actions">
        <a ${detailsAction}>
          ${State.t('learn_more')}
        </a>
        <button class="save-btn ${saved ? 'saved' : ''}" data-id="${opp.id}" title="${State.t('save')}">
          ${saved ? '⭐' : '☆'}
        </button>
      </div>
    </div>`;
}

function createCourseCard(course) {
  const prog = State.progress[course.id] || {};
  const completed = Object.values(prog).filter(Boolean).length;
  const total = course.lessons ? course.lessons.length : 0;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  const title = State.lang === 'en' ? (course.titleEn || course.title) : State.lang === 'kz' ? (course.titleKz || course.title) : course.title;
  return `
    <div class="card course-card animate-fade-up">
      <div class="course-icon" style="background: ${course.color}22;">${course.image}</div>
      <div class="course-body">
        <div class="course-title">${title}</div>
        <div class="course-desc">${course.description ? course.description.substring(0, 90) + '...' : ''}</div>
        <div class="course-meta">
          <div class="course-meta-item"><span class="rating-stars">⭐</span> ${course.rating}</div>
          <div class="course-meta-item">👥 ${course.students} ${State.t('students')}</div>
          <div class="course-meta-item">📖 ${total} ${State.t('lessons')}</div>
        </div>
        ${total > 0 && pct > 0 ? `
        <div class="course-progress">
          <div class="progress-label">
            <span>${pct === 100 ? '✅ ' + State.t('completed') : State.t('in_progress')}</span>
            <span>${pct}%</span>
          </div>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>` : ''}
      </div>
      <a href="course-detail.html?id=${course.id}" class="btn btn-primary btn-full">
        ${pct > 0 ? State.t('continue_course') : State.t('start_course')}
      </a>
    </div>`;
}

