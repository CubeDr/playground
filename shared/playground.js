(function () {
  const LANG_KEY = 'playground-lang';

  const SHARED_DICT = {
    ko: {
      brandName: 'Playground',
      langSwitchAriaLabel: '언어 선택',
      footerPrivacy: '개인정보처리방침',
      footerContact: '문의',
      footerAriaLabel: '사이트 푸터',
    },
    en: {
      brandName: 'Playground',
      langSwitchAriaLabel: 'Language selector',
      footerPrivacy: 'Privacy Policy',
      footerContact: 'Contact',
      footerAriaLabel: 'Site footer',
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

    if (scope === document && langDict.pageDescription) {
      const descMeta = document.querySelector('meta[name="description"]');
      if (descMeta) {
        descMeta.setAttribute('content', langDict.pageDescription);
      }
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

    const langSwitch = mount.querySelector('.pg-lang-switch');
    if (langSwitch) langSwitch.setAttribute('aria-label', t('langSwitchAriaLabel'));

    mount.querySelectorAll('.pg-lang-btn[data-lang]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === currentLang));
    });
  }

  function mountHeader() {
    const mount = document.getElementById('pg-header');
    if (!mount) return;

    const root = mount.getAttribute('data-root') || '';
    const homeHref = root ? root : './';

    const header = document.createElement('header');
    header.className = 'pg-header';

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

        <a href="https://hyuni.dev" class="pg-domain-link" target="_blank" rel="noopener noreferrer">
          <span class="pg-domain-name">hyuni</span><span class="pg-domain-tld">.dev</span>
        </a>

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

  function updateFooterState() {
    const mount = document.getElementById('pg-footer');
    if (!mount) return;
    const footer = mount.querySelector('.pg-footer');
    if (footer) footer.setAttribute('aria-label', t('footerAriaLabel'));
    const privacyLink = mount.querySelector('[data-footer-link="privacy"]');
    if (privacyLink) privacyLink.textContent = t('footerPrivacy');
    const contactLink = mount.querySelector('[data-footer-link="contact"]');
    if (contactLink) contactLink.textContent = t('footerContact');
  }

  function getRootPrefix() {
    const footerMount = document.getElementById('pg-footer');
    if (footerMount && footerMount.hasAttribute('data-root')) {
      return footerMount.getAttribute('data-root') || '';
    }
    const headerMount = document.getElementById('pg-header');
    if (headerMount && headerMount.hasAttribute('data-root')) {
      return headerMount.getAttribute('data-root') || '';
    }
    return '';
  }

  function mountFooter() {
    if (!document.body) return;
    let mount = document.getElementById('pg-footer');
    if (!mount) {
      mount = document.createElement('div');
      mount.id = 'pg-footer';
      document.body.appendChild(mount);
    }

    const root = getRootPrefix();
    const footer = document.createElement('footer');
    footer.className = 'pg-footer';
    footer.setAttribute('aria-label', t('footerAriaLabel'));
    footer.innerHTML = `
      <div class="pg-footer-inner">
        <span class="pg-footer-copy">© 2026 Playground · hyuni.dev</span>
        <nav class="pg-footer-links" aria-label="${t('footerAriaLabel')}">
          <a href="${root}privacy/" class="pg-footer-link" data-footer-link="privacy">${t('footerPrivacy')}</a>
          <a href="${root}privacy/#contact" class="pg-footer-link" data-footer-link="contact">${t('footerContact')}</a>
        </nav>
      </div>
    `;

    mount.innerHTML = '';
    mount.appendChild(footer);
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
    updateFooterState();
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
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      if (document.getElementById('pg-header') && !document.querySelector('#pg-header .pg-header')) {
        mountHeader();
      }
      mountFooter();
      applyTranslations(document);
    });
  } else {
    mountFooter();
  }

  // Sync language across tabs
  window.addEventListener('storage', (e) => {
    if (e.key === LANG_KEY && isValidLang(e.newValue) && e.newValue !== currentLang) {
      setLang(e.newValue, { persist: false });
    }
  });

  window.Playground = {
    LANG_KEY,
    getLang: () => currentLang,
    setLang: (lang) => setLang(lang, { persist: true }),
    registerI18n,
    t,
    applyTranslations,
    mountHeader,
    mountFooter,
  };
})();
