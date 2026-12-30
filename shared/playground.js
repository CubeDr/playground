(function () {
  const LANG_KEY = 'playground-lang';

  const PROJECTS = [
    { id: 'home', path: '', icon: '🏠', label: { ko: '홈', en: 'Home' } },
    { id: 'minesweeper', path: 'minesweeper/', icon: '💣', label: { ko: '지뢰 찾기', en: 'Minesweeper' } },
    { id: 'reverse', path: 'reverse/', icon: '⏪', label: { ko: '역재생 스튜디오', en: 'Reverse' } },
  ];

  const SHARED_DICT = {
    ko: {
      brandName: 'Playground',
      navAriaLabel: '프로젝트 탐색',
      langSwitchAriaLabel: '언어 선택',
    },
    en: {
      brandName: 'Playground',
      navAriaLabel: 'Project navigation',
      langSwitchAriaLabel: 'Language selector',
    },
  };

  function isValidLang(value) {
    return value === 'ko' || value === 'en';
  }

  function getInitialLang() {
    try {
      const saved = window.localStorage.getItem(LANG_KEY);
      if (isValidLang(saved)) return saved;
    } catch {
      // Ignore storage access errors
    }
    const navLang = (navigator.language || '').toLowerCase();
    return navLang.startsWith('ko') ? 'ko' : 'en';
  }

  let currentLang = getInitialLang();
  const pageDict = { ko: {}, en: {} };

  function formatTemplate(str, vars) {
    if (!vars || typeof str !== 'string') return str;
    return str.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : `{${k}}`));
  }

  function t(key, vars) {
    const langDict = pageDict[currentLang] || {};
    const enDict = pageDict.en || {};
    const sharedLang = SHARED_DICT[currentLang] || {};
    const sharedEn = SHARED_DICT.en || {};
    const raw =
      langDict[key] ??
      enDict[key] ??
      sharedLang[key] ??
      sharedEn[key] ??
      key;
    return formatTemplate(raw, vars);
  }

  function applyTranslations(root) {
    const scope = root || document;
    const langDict = pageDict[currentLang] || {};

    if (scope === document && langDict.pageTitle) {
      document.title = langDict.pageTitle;
    }

    scope.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    scope.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (key) el.innerHTML = t(key);
    });

    scope.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (key) el.setAttribute('title', t(key));
    });

    scope.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria-label');
      if (key) el.setAttribute('aria-label', t(key));
    });
  }

  function updateHeaderState() {
    const mount = document.getElementById('pg-header');
    if (!mount) return;

    const nav = mount.querySelector('.pg-nav');
    if (nav) nav.setAttribute('aria-label', t('navAriaLabel'));

    const langSwitch = mount.querySelector('.pg-lang-switch');
    if (langSwitch) langSwitch.setAttribute('aria-label', t('langSwitchAriaLabel'));

    mount.querySelectorAll('.pg-nav-link[data-project-id]').forEach((link) => {
      const id = link.getAttribute('data-project-id');
      const project = PROJECTS.find((p) => p.id === id);
      const labelEl = link.querySelector('.pg-nav-label');
      if (project && labelEl) {
        labelEl.textContent = project.label[currentLang] || project.label.en;
      }
    });

    mount.querySelectorAll('.pg-lang-btn[data-lang]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === currentLang));
    });
  }

  function mountHeader() {
    const mount = document.getElementById('pg-header');
    if (!mount) return;

    const activeProject = mount.getAttribute('data-project') || 'home';
    const root = mount.getAttribute('data-root') || '';
    const homeHref = root ? root : './';

    const header = document.createElement('header');
    header.className = 'pg-header';

    const navLinksHtml = PROJECTS.map((p) => {
      const href = p.path ? `${root}${p.path}` : homeHref;
      const isActive = p.id === activeProject;
      const label = p.label[currentLang] || p.label.en;
      return `
        <a href="${href}" class="pg-nav-link${isActive ? ' active' : ''}" data-project-id="${p.id}"${isActive ? ' aria-current="page"' : ''}>
          <span class="pg-nav-icon" aria-hidden="true">${p.icon}</span>
          <span class="pg-nav-label">${label}</span>
        </a>`;
    }).join('');

    header.innerHTML = `
      <div class="pg-header-inner">
        <a href="${homeHref}" class="pg-brand">
          <span class="pg-brand-icon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <rect x="14" y="14" width="7" height="7" rx="1.5" />
            </svg>
          </span>
          <span class="pg-brand-name">Playground</span>
        </a>

        <nav class="pg-nav" aria-label="${t('navAriaLabel')}">
          ${navLinksHtml}
        </nav>

        <div class="pg-header-right">
          <div class="pg-lang-switch" role="group" aria-label="${t('langSwitchAriaLabel')}">
            <span class="pg-lang-globe" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </span>
            <button type="button" class="pg-lang-btn" data-lang="ko" aria-pressed="${currentLang === 'ko'}">KO</button>
            <button type="button" class="pg-lang-btn" data-lang="en" aria-pressed="${currentLang === 'en'}">EN</button>
          </div>
        </div>
      </div>
    `;

    header.querySelectorAll('.pg-lang-btn[data-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setLang(btn.getAttribute('data-lang'));
      });
    });

    mount.innerHTML = '';
    mount.appendChild(header);
  }

  function setLang(lang, { persist = true } = {}) {
    if (!isValidLang(lang)) return;
    currentLang = lang;
    if (persist) {
      try {
        window.localStorage.setItem(LANG_KEY, lang);
      } catch {
        // Ignore storage access errors
      }
    }
    document.documentElement.lang = lang;
    updateHeaderState();
    applyTranslations(document);
    window.dispatchEvent(new CustomEvent('playground:langchange', { detail: { lang } }));
  }

  function registerI18n(dict) {
    if (!dict || typeof dict !== 'object') return;
    if (dict.ko && typeof dict.ko === 'object') {
      Object.assign(pageDict.ko, dict.ko);
    }
    if (dict.en && typeof dict.en === 'object') {
      Object.assign(pageDict.en, dict.en);
    }
    applyTranslations(document);
  }

  // Initialize immediately
  document.documentElement.lang = currentLang;
  if (document.getElementById('pg-header')) {
    mountHeader();
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      if (document.getElementById('pg-header')) mountHeader();
      applyTranslations(document);
    });
  }

  // Sync language across tabs
  window.addEventListener('storage', (e) => {
    if (e.key === LANG_KEY && isValidLang(e.newValue) && e.newValue !== currentLang) {
      setLang(e.newValue, { persist: false });
    }
  });

  window.Playground = {
    PROJECTS,
    LANG_KEY,
    getLang: () => currentLang,
    setLang: (lang) => setLang(lang, { persist: true }),
    registerI18n,
    t,
    applyTranslations,
    mountHeader,
  };
})();
