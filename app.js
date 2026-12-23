/* My Kit Style Manual — small docs shell: hash router, sidebar, search, TOC, toasts. */
(function () {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const CATS = window.CATS || [];
  const COMPONENTS = window.COMPONENTS || [];
  const PREVIEWS = window.PREVIEWS || {};
  const DATA_EN = window.DATA_EN || { cats: {}, comps: {} };
  const UI_EN = window.UI_EN || {};
  if (window.UI_EN) Object.assign(UI_EN, {
    '未落 app': 'Not in app',
    '扩展组件提案': 'Component proposal',
    '扩展提案 · v1.0': 'Proposal · v1.0',
    'API 提案': 'API draft',
    '交互预览': 'Interactive preview',
    'Button · 按钮': 'Button',
    'Switch · 开关': 'Switch',
    'Switch · Switch': 'Switch',
    'Calendar · 日历': 'Calendar',
    'Calendar · Calendar': 'Calendar',
    '变体示例': 'Variant examples'
  });
  const bySlug = Object.fromEntries(COMPONENTS.map((c) => [c.slug, c]));
  const catById = Object.fromEntries(CATS.map((c) => [c.id, c]));
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const inline = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');

  /* ── icon sprite ───────────────────────────────────────── */
  const ICONS = {
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    'check-circle': '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    'x-circle': '<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>',
    alert: '<path d="m10.3 3.9-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3.1l-8-14a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    progress: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'chevron-up': '<path d="m18 15-6-6-6 6"/>',
    'arrow-left': '<path d="M19 12H5m7 7-7-7 7-7"/>',
    'arrow-right': '<path d="M5 12h14m-7-7 7 7-7 7"/>',
    'arrow-up-right': '<path d="M7 17 17 7M7 7h10v10"/>',
    'arrow-up': '<path d="m5 12 7-7 7 7M12 19V5"/>',
    'arrow-down': '<path d="m19 12-7 7-7-7M12 5v14"/>',
    'arrow-up-right-small': '<path d="M7 17 17 7M7 7h10v10"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
    home: '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15 9-6 2-2 6 6-2z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    layers: '<path d="m12 2 9 5-9 5-9-5zM3 12l9 5 9-5M3 17l9 5 9-5"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
    'bar-chart': '<path d="M3 3v18h18"/><path d="M8 17v-5M13 17V8M18 17V5"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.1-.1l-2 2A5 5 0 0 0 12 20l1.1-1.1"/>',
    bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5"/>',
    more: '<path d="M5 12h.01M12 12h.01M19 12h.01"/>',
    play: '<path d="m6 3 14 9-14 9z"/>',
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 21v-2"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    wand: '<path d="m15 4 5 5M3 21 14 10M14 4l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    waves: '<path d="M2 6c3 0 3 3 6 3s3-3 6-3 3 3 6 3M2 12c3 0 3 3 6 3s3-3 6-3 3 3 6 3M2 18c3 0 3 3 6 3s3-3 6-3 3 3 6 3"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2-3 4M12 17h.01"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    clipboard: '<rect x="8" y="3" width="8" height="4" rx="1"/><path d="M16 5h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2M8 12h8M8 16h5"/>',
    ticket: '<path d="M2 9a3 3 0 0 0 3-3V5h14v1a3 3 0 0 0 3 3v2a3 3 0 0 0-3 3v1H5v-1a3 3 0 0 0-3-3z"/><path d="M13 5v2M13 11v2M13 17v2"/>',
    cloud: '<path d="M18 17H7a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a3.5 3.5 0 0 1-1 7z"/>',
    refresh: '<path d="M21 12a9 9 0 0 0-15-6L3 9M3 4v5h5M3 12a9 9 0 0 0 15 6l3-3M21 20v-5h-5"/>',
    qrcode: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM17 17h4v4M20 14h2v3M14 20h3"/>',
    sidebar: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z"/>',
    crosshair: '<circle cx="12" cy="12" r="8"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
    sparkles: '<path d="m12 3 1.7 4.8L19 9l-5.3 1.2L12 15l-1.7-4.8L5 9l5.3-1.2zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8zM5 14l.6 1.4L7 16l-1.4.6L5 18l-.6-1.4L3 16l1.4-.6z"/>',
    hash: '<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    command: '<path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3v-1a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v1a3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3v1a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3z"/>'
  };
  const icon = (name, size = 16, cls = '') =>
    `<svg class="ic ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><use href="#i-${name}"></use></svg>`;

  /* ── live preferences: theme (light/dark) + UI language ───────── */
  const rootEl = document.documentElement;
  const store = {
    get(key) { try { return localStorage.getItem(key); } catch (_) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (_) {} }
  };
  let LANG = store.get('myksm-lang') === 'en' ? 'en' : 'zh';
  let THEME = store.get('myksm-theme') === 'dark' ? 'dark' : 'light';
  rootEl.dataset.lang = LANG;
  rootEl.dataset.theme = THEME;
  rootEl.lang = LANG === 'en' ? 'en' : 'zh-CN';
  const localized = (s) => (LANG === 'en' ? (UI_EN[s] || s) : s);
  function catView(cat) {
    if (LANG !== 'en') return cat;
    const e = DATA_EN.cats && DATA_EN.cats[cat.id];
    return e ? Object.assign({}, cat, e) : cat;
  }
  function compView(c) {
    if (LANG !== 'en') return c;
    const e = DATA_EN.comps && DATA_EN.comps[c.slug];
    return e ? Object.assign({}, c, e) : c;
  }
  const translatedText = [], translatedAttrs = [];
  function restoreTranslatedDom() {
    for (const t of translatedText) if (t.node.isConnected) t.node.nodeValue = t.zh;
    for (const a of translatedAttrs) if (a.el.isConnected) a.el.setAttribute(a.attr, a.zh);
    translatedText.length = 0; translatedAttrs.length = 0;
  }
  function translateDom(root = document.body) {
    if (LANG !== 'en') return;
    for (let i = translatedText.length - 1; i >= 0; i--) if (!translatedText[i].node.isConnected) translatedText.splice(i, 1);
    for (let i = translatedAttrs.length - 1; i >= 0; i--) if (!translatedAttrs[i].el.isConnected) translatedAttrs.splice(i, 1);
    const skip = new Set(['SCRIPT', 'STYLE', 'PRE', 'CODE', 'TEXTAREA']);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const p = node.parentElement;
        if (!p || skip.has(p.tagName) || p.closest('.example-canvas')) return NodeFilter.FILTER_REJECT;
        return /[\u4e00-\u9fff]/.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) nodes.push(n);
    for (const node of nodes) {
      const raw = node.nodeValue;
      const key = raw.trim();
      let en = UI_EN[key];
      if (!en) {
        let m = key.match(/^(\d+) 个组件$/); if (m) en = `${m[1]} components`;
        else if ((m = key.match(/^(\d+) 个族$/))) en = `${m[1]} families`;
        else if ((m = key.match(/^打开第一个：(.+)$/))) en = `Open first: ${m[1]}`;
        else if ((m = key.match(/^找到 (\d+) 个组件$/))) en = `${m[1]} components found`;
        else if ((m = key.match(/^第 (\d+) \/ (\d+) 页$/))) en = `Page ${m[1]} of ${m[2]}`;
      }
      if (en) { node.nodeValue = raw.replace(key, en); translatedText.push({ node, zh: raw }); }
    }
    for (const el of root.querySelectorAll('[aria-label],[title],[placeholder]')) {
      for (const attr of ['aria-label', 'title', 'placeholder']) {
        const raw = el.getAttribute(attr);
        if (!raw) continue;
        const key = raw.trim();
        if (UI_EN[key]) { translatedAttrs.push({ el, attr, zh: raw }); el.setAttribute(attr, raw.replace(key, UI_EN[key])); }
      }
    }
  }
  function syncTopControls() {
    const themeBtn = $('#themeToggle'), langBtn = $('#langToggle');
    if (!themeBtn || !langBtn) return;
    const zh = LANG !== 'en';
    themeBtn.setAttribute('aria-pressed', String(THEME === 'dark'));
    themeBtn.setAttribute('aria-label', zh ? (THEME === 'dark' ? '切换为浅色主题' : '切换为深色主题') : (THEME === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'));
    themeBtn.title = themeBtn.getAttribute('aria-label');
    const ti = $('#themeIcon'); if (ti) ti.innerHTML = icon(THEME === 'dark' ? 'moon' : 'sun', 15);
    const tl = $('#themeLabel'); if (tl) tl.textContent = zh ? (THEME === 'dark' ? '深色' : '浅色') : (THEME === 'dark' ? 'Dark' : 'Light');
    langBtn.setAttribute('aria-label', zh ? 'Switch to English' : '切换到中文');
    langBtn.title = zh ? 'Switch to English' : '切换到中文';
    const ll = $('#langLabel'); if (ll) ll.textContent = zh ? 'EN' : '中文';
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', THEME === 'dark' ? '#17140F' : '#F6F0E3');
  }
  function applyTheme(theme, persist = true) {
    THEME = theme === 'dark' ? 'dark' : 'light';
    rootEl.dataset.theme = THEME;
    if (persist) store.set('myksm-theme', THEME);
    syncTopControls();
  }
  function setLanguage(lang) {
    LANG = lang === 'en' ? 'en' : 'zh';
    store.set('myksm-lang', LANG);
    rootEl.dataset.lang = LANG;
    rootEl.lang = LANG === 'en' ? 'en' : 'zh-CN';
    syncTopControls();
    renderRoute(false);
  }
  function mountSprite() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('aria-hidden', 'true'); svg.style.position = 'absolute'; svg.style.width = '0'; svg.style.height = '0'; svg.style.overflow = 'hidden';
    svg.innerHTML = Object.entries(ICONS).map(([name, d]) => `<symbol id="i-${name}" viewBox="0 0 24 24">${d}</symbol>`).join('');
    document.body.prepend(svg);
  }
  function hydrateIcons(root = document) {
    $$('[data-ic]', root).forEach((el) => { el.innerHTML = icon(el.dataset.ic, 17); el.removeAttribute('data-ic'); });
  }

  /* ── toast ─────────────────────────────────────────────── */
  let toastSeq = 0;
  window.showToast = function (message, tone = 'info', action = '') {
    const region = $('#toastRegion');
    if (!region) return;
    const el = document.createElement('div');
    el.className = 'toast toast--' + (tone === 'danger' ? 'danger' : tone === 'success' ? 'success' : 'info');
    el.setAttribute('role', tone === 'danger' ? 'alert' : 'status');
    el.dataset.toastId = String(++toastSeq);
    const ico = tone === 'danger' ? 'x-circle' : tone === 'success' ? 'check-circle' : 'info';
    el.innerHTML = `<span class="toast-ico">${icon(ico, 17)}</span><span class="toast-msg">${esc(message)}</span>${action ? `<button type="button" class="toast-action">${esc(action)}</button>` : ''}<button type="button" class="toast-close" aria-label="关闭提示">${icon('x', 14)}</button>`;
    region.appendChild(el);
    while (region.children.length > 3) region.removeChild(region.firstElementChild);
    const remove = () => { if (!el.isConnected) return; el.classList.remove('is-in'); setTimeout(() => el.remove(), 180); };
    el.querySelector('.toast-close').addEventListener('click', remove);
    const act = el.querySelector('.toast-action');
    if (act) act.addEventListener('click', () => { window.showToast('已执行：' + action, 'success'); remove(); });
    requestAnimationFrame(() => el.classList.add('is-in'));
    setTimeout(remove, 4200);
  };

  /* ── SVG icons for static chrome ───────────────────────── */
  mountSprite();
  hydrateIcons();

  /* ── navigation helpers ───────────────────────────────── */
  const sidebar = $('#sidebar');
  const scrim = $('#scrim');
  const mobileMenu = $('#mobileMenu');
  function setNavOpen(open) {
    document.body.classList.toggle('nav-open', open);
    scrim.hidden = !open;
    mobileMenu.setAttribute('aria-expanded', String(open));
  }
  mobileMenu.addEventListener('click', () => setNavOpen(!document.body.classList.contains('nav-open')));
  scrim.addEventListener('click', () => setNavOpen(false));

  /* ── search modal ─────────────────────────────────────── */
  const searchModal = $('#searchModal');
  const searchInput = $('#searchInput');
  const searchResults = $('#searchResults');
  const searchCount = $('#searchCount');
  let prevFocus = null, searchHi = 0, searchList = [];
  const hay = (c) => `${c.en} ${c.zh} ${c.slug} ${c.api} ${catById[c.cat].en} ${catById[c.cat].zh} ${c.desc}`.toLowerCase();
  function runSearch(q) {
    const tokens = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    searchList = COMPONENTS.filter((c) => tokens.every((t) => hay(c).includes(t)));
    searchHi = 0;
    searchCount.textContent = tokens.length
      ? (LANG === 'en' ? `${searchList.length} components found` : `找到 ${searchList.length} 个组件`)
      : (LANG === 'en' ? '57 components · 8 families' : '57 个组件 · 8 个族');
    if (!searchList.length) {
      searchResults.innerHTML = LANG === 'en'
        ? `<div class="search-empty"><span class="ic">${icon('search', 22)}</span><b>Nothing found for “${esc(q)}”.</b><p>Try “button”, “dialog” or another component name.</p></div>`
        : `<div class="search-empty"><span class="ic">${icon('search', 22)}</span><b>没有找到「${esc(q)}」</b><p>试试 button、轮播、dialog 或中文名，例如「开关」。</p></div>`;
      return;
    }
    searchResults.innerHTML = searchList.map((c, i) => `<button type="button" class="search-result${i === 0 ? ' is-hi' : ''}" role="option" aria-selected="${i === 0}" data-slug="${c.slug}"><span class="sr-icon">${icon(catIcon(c.cat), 17)}</span><span class="sr-copy"><strong>${esc(c.en)}${LANG === 'en' ? '' : ` <em>${esc(c.zh)}</em>`}</strong><small>${catById[c.cat].no} ${esc(catById[c.cat].en)} · ${esc(c.api)}</small></span><span class="sr-go">${icon('arrow-right', 15)}</span></button>`).join('');
  }
  function catIcon(id) { return { layout: 'layout', form: 'edit', data: 'layers', tile: 'grid', navigation: 'compass', feedback: 'progress', overlay: 'layers', foundation: 'sparkles' }[id] || 'grid'; }
  function setSearchHi(n) {
    if (!searchList.length) return;
    searchHi = (n + searchList.length) % searchList.length;
    $$('.search-result', searchResults).forEach((el, i) => { el.classList.toggle('is-hi', i === searchHi); el.setAttribute('aria-selected', String(i === searchHi)); if (i === searchHi) el.scrollIntoView({ block: 'nearest' }); });
  }
  function openSearch() {
    if (!searchModal.hidden) return;
    prevFocus = document.activeElement;
    searchModal.hidden = false; document.body.classList.add('search-open');
    searchInput.value = ''; runSearch(''); searchInput.focus();
  }
  function closeSearch() {
    if (searchModal.hidden) return;
    searchModal.hidden = true; document.body.classList.remove('search-open');
    if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
  }
  function openSlug(slug) {
    closeSearch(); setNavOpen(false);
    if (location.hash === '#/components/' + slug) { renderRoute(false); }
    else location.hash = '#/components/' + slug;
  }
  $('#searchOpen').addEventListener('click', openSearch);
  searchResults.addEventListener('click', (e) => { const b = e.target.closest('.search-result'); if (b) openSlug(b.dataset.slug); });
  searchResults.addEventListener('pointermove', (e) => { const b = e.target.closest('.search-result'); const i = $$('.search-result', searchResults).indexOf(b); if (i >= 0 && i !== searchHi) setSearchHi(i); });
  searchInput.addEventListener('input', (e) => runSearch(e.target.value));
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSearchHi(searchHi + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSearchHi(searchHi - 1); }
    else if (e.key === 'Enter') { e.preventDefault(); if (searchList[searchHi]) openSlug(searchList[searchHi].slug); }
    else if (e.key === 'Escape') { e.preventDefault(); closeSearch(); }
  });
  searchModal.addEventListener('click', (e) => { if (e.target === searchModal) closeSearch(); });
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); searchModal.hidden ? openSearch() : closeSearch(); }
    if (e.key === 'Escape') { if (!searchModal.hidden) closeSearch(); else if (document.body.classList.contains('nav-open')) setNavOpen(false); }
    if (!searchModal.hidden && e.key === 'Tab') {
      const f = $$('button, input, [href], [tabindex]:not([tabindex="-1"])', searchModal).filter((x) => !x.disabled && x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ── static routes ────────────────────────────────────── */
  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, '');
    const parts = raw.split('/').filter(Boolean).map(decodeURIComponent);
    if (parts[0] === 'components' && parts[1] && bySlug[parts[1]]) return { name: 'component', slug: parts[1] };
    if (parts[0] === 'category' && parts[1] && catById[parts[1]]) return { name: 'category', cat: parts[1] };
    if (parts[0] === 'variants') return { name: 'variants' };
    return { name: 'overview' };
  }
  function paintSidebar(route) {
    const sc = $('#sideScroller');
    const st = sc.scrollTop;
    const activeCat = route.name === 'component' ? bySlug[route.slug].cat : route.name === 'category' ? route.cat : null;
    const activeSlug = route.name === 'component' ? route.slug : null;
    let html = `<a class="side-home${route.name === 'overview' ? ' is-active' : ''}" href="#/overview">${icon('grid', 15)}<span>${localized('总览')}</span><span class="sh-count">57</span></a><a class="side-home side-home--variants${route.name === 'variants' ? ' is-active' : ''}" href="#/variants">${icon('layers', 15)}<span>${localized('变体示例')}</span><span class="sh-count">3</span></a>`;
    CATS.forEach((cat) => {
      const list = COMPONENTS.filter((c) => c.cat === cat.id);
      html += `<div class="side-cat" data-cat="${cat.id}"><a class="side-cat-head${activeCat === cat.id ? ' is-active' : ''}" href="#/category/${cat.id}"><span class="sc-no">${cat.no}</span><span class="sc-en">${cat.en}</span><span class="sc-zh">${cat.zh}</span><span class="sc-n">${list.length}</span></a><div class="side-items">`;
      list.forEach((c) => html += `<a class="side-link${activeSlug === c.slug ? ' is-active' : ''}" href="#/components/${c.slug}"${activeSlug === c.slug ? ' aria-current="page"' : ''}><span>${esc(c.en)}</span><small>${esc(c.zh)}</small></a>`);
      html += '</div></div>';
    });
    sc.innerHTML = html;
    sc.scrollTop = st;
  }
  function paintCrumbs(route) {
    let cat = localized('总览'), name = localized('开始');
    if (route.name === 'component') { const cc = catById[bySlug[route.slug].cat]; cat = LANG === 'en' ? cc.en : cc.en + ' · ' + cc.zh; name = bySlug[route.slug].en; }
    else if (route.name === 'category') { cat = localized('分类'); name = catById[route.cat].en; }
    else if (route.name === 'variants') { cat = localized('文档'); name = localized('变体示例'); }
    $('#crumbCat').textContent = cat; $('#crumbName').textContent = name;
  }

  /* ── overview ─────────────────────────────────────────── */
  function renderOverview() {
    const cards = CATS.map((cat) => {
      cat = catView(cat);
      const list = COMPONENTS.filter((c) => c.cat === cat.id);
      return `<a class="cat-card" href="#/category/${cat.id}" data-cat="${cat.id}"><div class="cat-top"><span class="cat-no">${cat.no}</span><span class="cat-arrow">${icon('arrow-up-right', 17)}</span></div><h3>${cat.en} <span>${cat.zh}</span></h3><p>${cat.desc}</p><div class="cat-chiprow">${list.slice(0, 2).map((c) => `<span>${LANG === 'en' ? c.en : c.zh}</span>`).join('')}<em>+${Math.max(0, list.length - 2)}</em></div></a>`;
    }).join('');
    return `<div class="overview">
      <section class="ov-hero">
        <div class="ov-hero-copy">
          <span class="eyebrow"><i class="live-dot"></i> MYKSM / STYLE MANUAL</span>
          <h1>所有组件，<br><em>一页读懂。</em></h1>
          <p class="ov-lede">把 57 个交互部件整理成 My Kit Style Manual 的组件提案。每一页都有可玩的预览、状态、API 草稿和一份无障碍说明。</p>
          <div class="ov-hero-actions"><a class="c-btn primary lg" href="#/components/button">从 Button 开始 ${icon('arrow-right', 17)}</a><button class="c-btn outline lg" type="button" data-open-search>${icon('search', 17)} 搜索组件 <kbd>⌘K</kbd></button></div>
          <div class="ov-hero-stats"><div><strong>57</strong><span>组件</span></div><div><strong>8</strong><span>个族</span></div><div><strong>01</strong><span>共享语言</span></div><div><strong>0</strong><span>生产代码改动</span></div></div>
        </div>
        <div class="hero-art" aria-hidden="true">
          <div class="collage-chip">${icon('sparkles', 14)} proposal · v1.0</div>
          <div class="collage-card cc-a"><span class="collage-k">Button · 按钮</span><span class="collage-btn is-primary">开始创作</span><span class="collage-btn is-ghost">稍后再说</span></div>
          <div class="collage-card cc-b"><span class="collage-k">Switch · 开关</span><div class="collage-line"><span>允许评论</span><span class="mini-switch is-on"><i></i></span></div><div class="collage-line"><span>仅 Wi-Fi 自动播放</span><span class="mini-switch"><i></i></span></div><span class="collage-note">切换后即时生效</span></div>
          <div class="collage-card cc-c"><span class="collage-k">Calendar · 日历</span><div class="collage-week"><span>日</span><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span></div><div class="collage-days"><span>20</span><span>21</span><span>22</span><span class="is-picked">23</span><span>24</span><span>25</span><span>26</span></div></div>
          <div class="collage-toast">${icon('check-circle', 16)}<span><b>已保存到草稿箱</b><small>刚刚 · 可查看</small></span></div>
          <span class="collage-orbit"></span>
        </div>
      </section>

      <section id="ov-categories" class="ov-section" data-toc-title="八个族">
        <div class="section-heading"><span class="eyebrow">THE FAMILIES</span><h2>八个族，五十七个部件</h2><p>按组件的职责分成八个族。由结构到表单、由展示到浮层，沿着一条从静态到动态的路径阅读。</p></div>
        <div class="cat-grid">${cards}</div>
      </section>

      <section id="ov-how" class="ov-section" data-toc-title="如何阅读">
        <div class="section-heading"><span class="eyebrow">HOW TO READ</span><h2>每一页，都按同一套顺序展开</h2></div>
        <div class="how-grid">
          <div class="how-card"><span class="how-no">01</span><h3>先看预览</h3><p>每个组件都有 Live Preview。按钮、开关、日历等可以直接操作；右侧切到 Code 可以看同一场景的 API 写法。</p></div>
          <div class="how-card"><span class="how-no">02</span><h3>再读约定</h3><p>「使用与状态」说明何时用、变体有哪些；「无障碍」把键盘、读屏与焦点要求写进同一页。</p></div>
          <div class="how-card"><span class="how-no">03</span><h3>最后看边界</h3><p>这些是 My Kit Style Manual 的扩展提案，不是现有 app 的实机清单。原有界面的源码校准，请回到 UI System v2.1。</p></div>
        </div>
      </section>

      <section id="ov-boundary" class="ov-section" data-toc-title="范围与来源">
        <div class="boundary-card">
          <div class="boundary-main"><span class="eyebrow">A PROPOSAL, NOT A RELEASE</span><h2>这是组件提案文档，<br>不是一次界面上线。</h2><p>文档有意把每个部件都标成「扩展提案 · 未落 app」。它帮助设计与开发在同一个页面上讨论状态、无障碍和 API，而不是假装这些功能已经进入生产包。</p></div>
          <div class="boundary-side"><div><span>${LANG === 'en' ? 'In this kit' : '配套内容'}</span><a href="#/variants">${localized('变体示例')} ${icon('arrow-right', 13)}</a></div><div><span>${LANG === 'en' ? 'Scope' : '文档定位'}</span><p>${LANG === 'en' ? '8 families · 57 component slots · only the six included demos are complete.' : '8 个族 · 57 个组件槽位 · 只有其中六个示例有完整演示。'}</p></div></div>
        </div>
      </section>
    </div>`;
  }

  /* ── variant examples: the same kit, three voices ─────── */
  function renderVariants() {
    const en = LANG === 'en';
    const l = (zh, english) => (en ? english : zh);
    return `<div class="variants-page">
      <header class="variants-head"><span class="eyebrow">MYKSM / VARIANTS</span><h1>${l('同一个系统，三种语气。','One system, three voices.')}</h1><p class="variants-lede">${l('这不是另外三个组件库，而是用同一套 MyKSM 令牌做的三个应用示例：标准、紧凑、杂志。它们都没有跳出卡其主题，只改变了密度、语气和留白。','Three applications of the same MyKSM tokens — Standard, Compact and Editorial. Same khaki theme, different density, rhythm and voice.')}</p><div class="cat-meta"><span class="tag tag--orange">${l('3 个变体','3 variants')}</span><span class="tag">${l('同一套令牌','Same tokens')}</span><span class="tag">${l('可交互预览','Interactive docs')}</span></div></header>
      <section id="variant-patterns" class="variant-section" data-toc-title="${l('三种语气','Three voices')}">
        <div class="variant-grid">
          <article class="variant-card" data-variant="standard">
            <div class="variant-meta"><span class="variant-no">V01</span><span class="variant-name">STANDARD <em>${l('标准','Standard')}</em></span><span class="variant-dot"></span></div>
            <div class="v-demo v-demo--standard">
              <span class="demo-kicker">${l('午夜电台 · 新作品','MIDNIGHT RADIO · NEW')}</span>
              <h4>${l('把冬天装进十二张明信片','Twelve postcards for winter')}</h4>
              <p>${l('像现在这份文档：纸色底、白卡、圆润的边和足够的呼吸。适合内容详情、说明与一般工作页面。','Like this document: paper wash, white cards, soft corners and room to breathe. For detail pages and everyday work.')}</p>
              <div class="v-actions"><span class="c-btn primary sm">${l('发布作品','Publish')}</span><span class="c-btn outline sm">${l('存草稿','Save draft')}</span></div>
              <div class="v-tags"><span class="tag tag--orange">${l('图集','Gallery')}</span><span class="tag">${l('免费','Free')}</span><span class="tag">${l('已同步','Synced')}</span></div>
            </div>
            <p class="variant-caption">${l('默认语气 —— 22px 卡片圆角、胶囊按钮、16px 正文。','The default voice — 22px rounded cards, pill actions, 16px body.')}</p>
            <div class="variant-spec"><span>radius 22</span><span>pill</span><span>16 / 1.7</span></div>
          </article>

          <article class="variant-card" data-variant="compact">
            <div class="variant-meta"><span class="variant-no">V02</span><span class="variant-name">COMPACT <em>${l('紧凑','Compact')}</em></span><span class="variant-dot"></span></div>
            <div class="v-demo v-demo--compact">
              <div class="vc-head"><span>${l('群组内容池','Club content pool')}</span><span class="tag tag--orange">${l('管理中','Managing')}</span></div>
              <div class="vc-line"><span class="vc-check is-on"></span><span><b>${l('把 AI 拉进同一张画布','AI on the same canvas')}</b><small>${l('笔记 · 免费','Note · Free')}</small></span><em>${l('选择','Select')}</em></div>
              <div class="vc-line"><span class="vc-check"></span><span><b>${l('把冬天装进十二张明信片','Twelve winter postcards')}</b><small>${l('图集 · 付费','Gallery · Paid')}</small></span><em>${l('选择','Select')}</em></div>
              <div class="vc-line"><span class="vc-check"></span><span><b>${l('雨天的人声采样','Rainfield field recording')}</b><small>${l('音频 · 免费','Audio · Free')}</small></span><em>${l('选择','Select')}</em></div>
              <div class="vc-actions"><span class="c-btn primary sm">${l('删除所选','Delete selected')}</span><span class="c-btn ghost sm">${l('全选','Select all')}</span></div>
            </div>
            <p class="variant-caption">${l('高密度工作台 —— 更小的圆角与行距，把更多操作留在同屏。','Dense workbench — tighter radius and rows so more actions fit on one screen.')}</p>
            <div class="variant-spec"><span>radius 10</span><span>32px controls</span><span>12.5 body</span></div>
          </article>

          <article class="variant-card" data-variant="editorial">
            <div class="variant-meta"><span class="variant-no">V03</span><span class="variant-name">EDITORIAL <em>${l('杂志','Editorial')}</em></span><span class="variant-dot"></span></div>
            <div class="v-demo v-demo--editorial">
              <span class="demo-kicker">${l('设计手记 · 第 03 期','DESIGN NOTES · ISSUE 03')}</span>
              <h4><span class="v-drop">${l('冬','W')}</span>${l('把冬天装进十二张明信片。','inter, kept in twelve postcards.')}</h4>
              <p>${l('十二月的光落在窗台。我们没有把故事讲完，只留下十二个可以让读者继续写下去的瞬间。','December light on the windowsill. We left twelve moments open for the reader to continue.')}</p>
              <span class="v-link">${l('阅读本期目录','Read this issue')} ↗</span>
            </div>
            <p class="variant-caption">${l('杂志语气 —— 大字号、大留白，让内容获得一个舞台。','Editorial voice — display type and open space, giving content a stage.')}</p>
            <div class="variant-spec"><span>display 34</span><span>flat paper</span><span>less chrome</span></div>
          </article>
        </div>
      </section>
      <section id="variant-rules" class="variant-section" data-toc-title="${l('如何取舍','Choosing a voice')}">
        <div class="variant-rule"><p>${l('变体不是新主题：默认用标准语气；当屏幕需要同时展示、比较更多条目时用紧凑变体；当内容本身值得被停下来读时用杂志变体。三个语气共享同一组语义色、圆角尺度和无障碍要求。','Variants are not new themes: start with Standard; switch to Compact when a screen needs to show and compare more items; use Editorial when content deserves a pause. All three share the same semantic colour set, radius scale and accessibility rules.')}</p><a class="c-btn outline sm" href="#/overview">${l('回到总览','Back to overview')} ${icon('arrow-right', 14)}</a></div>
      </section>
    </div>`;
  }

  /* ── category ─────────────────────────────────────────── */
  function renderCategory(catId) {
    const cat = catView(catById[catId]);
    const list = COMPONENTS.filter((c) => c.cat === catId);
    const cards = list.map((c) => {
      const idx = COMPONENTS.indexOf(c) + 1;
      const v = compView(c);
      const desc = v.desc || (LANG === 'en' ? 'Empty slot — add your own component notes.' : '空槽位 —— 换成你自己的组件说明。');
      return `<a class="comp-card" href="#/components/${c.slug}" data-cat="${c.cat}"><div class="comp-card-top"><span class="cc-index">${String(idx).padStart(2, '0')}</span><span class="cc-arrow">${icon('arrow-up-right', 16)}</span></div><h2>${v.en}<span>${v.zh}</span></h2><p>${desc}</p><div class="comp-card-foot"><code>${v.api}</code><span>打开示例 ${icon('arrow-right', 14)}</span></div></a>`;
    }).join('');
    return `<div class="cat-page"><a class="back-link" href="#/overview">${icon('arrow-left', 15)} 全部组件</a>
      <header class="cat-head"><span class="eyebrow">${cat.no} / 08 · ${cat.en.toUpperCase()}</span><div class="cat-title-row"><h1>${cat.en}</h1><span>${cat.zh}</span></div><p class="cat-lead">${cat.desc}</p><p class="cat-sub">${cat.lead}</p><div class="cat-meta"><span class="tag tag--orange">${list.length} 个组件</span><span class="tag">交互预览</span><span class="tag">扩展提案</span></div></header>
      <section id="cat-members" data-toc-title="组件列表"><div class="section-heading"><span class="eyebrow">IN THIS FAMILY</span><h2>从一个组件开始</h2><p>每一张卡片打开一个完整页面：预览、代码、状态、无障碍与 API。</p></div><div class="comp-grid">${cards}</div></section>
      <div class="cat-footnav"><a href="#/overview" class="c-btn outline">${icon('arrow-left', 15)} 总览</a><a href="#/components/${list[0].slug}" class="c-btn primary">打开第一个：${list[0].en} ${icon('arrow-right', 15)}</a></div>
    </div>`;
  }

  /* ── component page ───────────────────────────────────── */
  function renderPlaceholder(c, no, cat) {
    const en = LANG === 'en';
    return `<div class="component-page component-page--empty" data-slug="${c.slug}" data-cat="${c.cat}">
      <header class="comp-head"><span class="eyebrow">${no} / 57 · ${cat.no} ${cat.en}</span><div class="comp-title-row"><h1>${c.en}</h1><span class="comp-zh">${c.zh}</span></div></header>
      <section id="pv-empty-slot" class="comp-section empty-slot" data-toc-title="${en ? 'Empty slot' : '空槽位'}">
        <div class="empty-slot-inner">
          <span class="empty-glyph">${icon('layers', 28)}</span>
          <span class="eyebrow">EMPTY SLOT</span>
          <h2>${en ? 'This one is yours to fill.' : '这个位置留给你自己。'}</h2>
          <p>${en ? 'The public edition keeps all 57 slots, but only includes a small set of fully built component pages. Add your preview, guidelines, accessibility notes and API draft for this slot in your own fork.' : '公开版保留了全部 57 个槽位，但只完整展示了少数组件页。请在 fork 里为这里补上预览、使用说明、无障碍和 API 草稿。'}</p>
          <div class="empty-actions"><a class="c-btn outline" href="#/variants">${en ? 'See variant examples' : '看变体示例'}</a><a class="c-btn primary" href="#/components/button">${en ? 'Open a demo' : '打开一个示例'}</a></div>
        </div>
      </section>
    </div>`;
  }

  function renderComponent(c) {
    const idx = COMPONENTS.indexOf(c);
    c = compView(c);
    const no = String(idx + 1).padStart(2, '0');
    const cat = catById[c.cat];
    const prev = COMPONENTS[idx - 1], next = COMPONENTS[idx + 1];
    const pv = PREVIEWS[c.slug];
    if (!pv) return renderPlaceholder(c, no, cat);
    const preview = pv ? pv.html : `<div class="demo-panel">该组件预览正在准备中。</div>`;
    const a11y = c.a11y.map((t, i) => `<li><span class="a11y-index">${String(i + 1).padStart(2, '0')}</span><p>${inline(t)}</p></li>`).join('');
    const props = c.props.map(([k, v]) => `<div class="prop-row"><code>${esc(k)}</code><span>${inline(v)}</span></div>`).join('');
    const related = (c.related || []).filter((s) => bySlug[s]).map((s) => { const rc = bySlug[s]; return `<a class="related-card" href="#/components/${rc.slug}"><span class="rc-name">${rc.en}</span><span class="rc-zh">${rc.zh}</span><span class="rc-arrow">${icon('arrow-right', 15)}</span></a>`; }).join('');
    const variants = c.variants.split(' · ').filter(Boolean).map((v) => `<span>${esc(v)}</span>`).join('');
    const states = c.states.split(' · ').filter(Boolean).map((v) => `<span>${esc(v)}</span>`).join('');
    return `<div class="component-page" data-slug="${c.slug}" data-cat="${c.cat}">
      <header class="comp-head"><span class="eyebrow">${no} / 57 · ${cat.no} ${cat.en}</span><div class="comp-title-row"><h1>${c.en}</h1><span class="comp-zh">${c.zh}</span></div><p class="comp-lead">${c.desc}</p><div class="badge-row"><span class="tag tag--orange">扩展组件提案</span><span class="tag">未落 app</span><span class="tag tag--live"><i class="live-dot"></i> 可交互</span></div></header>
      <div class="comp-meta"><div class="cm-cell"><span class="cm-label">组件编号</span><span>${no} / 57</span></div><div class="cm-cell"><span class="cm-label">接口草稿</span><code>${c.api}</code></div><div class="cm-cell"><span class="cm-label">所在族</span><span>${LANG === 'en' ? cat.en : cat.en + ' · ' + cat.zh}</span></div><div class="cm-cell"><span class="cm-label">文档状态</span><span>扩展提案 · v1.0</span></div></div>

      <section id="pv-example" class="comp-section" data-toc-title="交互预览"><div class="section-heading section-heading--compact"><div><span class="eyebrow">01 · LIVE PREVIEW</span><h2>交互预览</h2></div><span class="live-badge"><i class="live-dot"></i> INTERACTIVE</span></div>
        <div class="example-card"><div class="example-bar"><span class="example-name"><span class="example-dot"></span>${c.en} playground</span><div class="example-tabs" role="group" aria-label="预览或代码"><button type="button" class="ex-tab is-active" data-example-mode="preview">Preview</button><button type="button" class="ex-tab" data-example-mode="code">Code</button></div></div>
          <div class="example-canvas" data-preview-canvas>${preview}</div>
          <div class="example-code code-wrap" hidden><div class="code-head"><span>usage.dart</span><button type="button" class="copy-btn" data-copy-code>${icon('clipboard', 14)} 复制</button></div><pre><code>${esc(c.code)}</code></pre></div>
          <div class="example-foot"><span>${icon('sparkles', 14)} 可自由点击、输入、切换 — 所有状态都是文档里的演示。</span><span>未发布 API</span></div>
        </div>
      </section>

      <section id="pv-usage" class="comp-section" data-toc-title="使用与状态"><div class="section-heading section-heading--compact"><div><span class="eyebrow">02 · GUIDELINES</span><h2>使用与状态</h2></div></div>
        <div class="usage-grid"><div class="usage-copy"><span class="mini-label">WHEN TO USE</span><p>${c.usage}</p></div><div class="facet-card"><div class="facet"><span class="mini-label">变体 · VARIANTS</span><div class="facet-chips">${variants}</div></div><div class="facet"><span class="mini-label">状态 · STATES</span><div class="facet-chips facet-chips--states">${states}</div></div></div></div>
      </section>

      <section id="pv-a11y" class="comp-section" data-toc-title="无障碍"><div class="section-heading section-heading--compact"><div><span class="eyebrow">03 · ACCESSIBILITY</span><h2>无障碍</h2></div></div><ul class="a11y-list">${a11y}</ul></section>

      <section id="pv-api" class="comp-section" data-toc-title="API 提案"><div class="section-heading section-heading--compact"><div><span class="eyebrow">04 · API DRAFT</span><h2>API 提案</h2></div></div><div class="api-grid"><div class="api-code code-wrap"><div class="code-head"><span>${esc(c.api)} · 写法草稿</span><button type="button" class="copy-btn" data-copy-code>${icon('clipboard', 14)} 复制</button></div><pre><code>${esc(c.code)}</code></pre></div><div class="api-props"><span class="mini-label">主要参数</span>${props}</div></div><p class="api-note">${icon('info', 14)} ${LANG === 'en' ? "The interface below is an API draft — naming and usage proposal only, not a published Dart API. When implementing it, use ComiCafe's <code>Cafe*</code> naming consistently." : "这里的接口是命名与写法层面的提案，不是已经发布的 Dart API。落地时统一使用 ComiCafe 的 <code>Cafe*</code> 命名。"}</p></section>

      <section id="pv-related" class="comp-section" data-toc-title="相关组件"><div class="section-heading section-heading--compact"><div><span class="eyebrow">05 · KEEP EXPLORING</span><h2>相关组件</h2></div></div><div class="related-grid">${related || '<span class="demo-caption">暂无相关条目。</span>'}</div></section>

      <nav class="pager" aria-label="相邻组件">${prev ? `<a class="pager-link pager-prev" href="#/components/${prev.slug}"><span>${icon('arrow-left', 16)} 上一件</span><b>${prev.en} <em>${prev.zh}</em></b></a>` : '<span></span>'}${next ? `<a class="pager-link pager-next" href="#/components/${next.slug}"><span>下一件 ${icon('arrow-right', 16)}</span><b>${next.en} <em>${next.zh}</em></b></a>` : '<span></span>'}</nav>
    </div>`;
  }

  /* ── TOC ─────────────────────────────────────────────── */
  let tocTargets = [];
  function renderTOC() {
    const page = $('#page');
    tocTargets = $$('[data-toc-title]', page).map((el) => ({ el, id: el.id, title: el.dataset.tocTitle }));
    const toc = $('#toc');
    if (!tocTargets.length) { toc.innerHTML = ''; return; }
    toc.innerHTML = `<div class="toc-title">ON THIS PAGE</div><div class="toc-links">${tocTargets.map((t, i) => `<a href="#${t.id}" data-scroll="${t.id}" class="toc-link${i === 0 ? ' is-current' : ''}">${esc(t.title)}</a>`).join('')}</div><div class="toc-foot"><span>My Kit Style Manual</span><span>v1.0 · proposal</span></div>`;
  }
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking || !tocTargets.length) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      let cur = 0;
      tocTargets.forEach((t, i) => { if (t.el.getBoundingClientRect().top <= 140) cur = i; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) cur = tocTargets.length - 1;
      $$('.toc-link').forEach((a, i) => a.classList.toggle('is-current', i === cur));
    });
  }, { passive: true });

  /* ── page init + route ───────────────────────────────── */
  function initPage(route) {
    hydrateIcons($('#page'));
    if (route.name === 'component') {
      const root = $('[data-preview-canvas]');
      if (root && PREVIEWS[route.slug]) PREVIEWS[route.slug].bind(root);
    }
  }
  function renderRoute(scrollToTop = true) {
    const route = parseHash();
    if (LANG !== 'en') restoreTranslatedDom();
    const page = $('#page');
    if (route.name === 'component') {
      const c = bySlug[route.slug];
      page.innerHTML = renderComponent(c);
      document.title = LANG === 'en' ? `${c.en} · My Kit Style Manual` : `${c.en} ${c.zh} · My Kit Style Manual`;
      document.body.dataset.view = 'component';
    } else if (route.name === 'category') {
      const cat = catById[route.cat];
      page.innerHTML = renderCategory(route.cat);
      document.title = LANG === 'en' ? `${cat.en} · My Kit Style Manual` : `${cat.en} ${cat.zh} · My Kit Style Manual`;
      document.body.dataset.view = 'category';
    } else if (route.name === 'variants') {
      page.innerHTML = renderVariants();
      document.title = LANG === 'en' ? 'Variant examples · My Kit Style Manual' : '变体示例 · My Kit Style Manual';
      document.body.dataset.view = 'variants';
    } else {
      page.innerHTML = renderOverview();
      document.title = LANG === 'en' ? 'My Kit Style Manual · 57 components, one manual.' : 'My Kit Style Manual · 57 个组件，一页读懂';
      document.body.dataset.view = 'overview';
    }
    paintSidebar(route); paintCrumbs(route); hydrateIcons(document);
    const foot = $('#pageFoot');
    if (foot) foot.innerHTML = '<span>My Kit Style Manual · v1.0-proposal · 57 个组件提案</span><span><a href="#/overview">回到总览</a></span>';
    renderTOC(); initPage(route); translateDom(); syncTopControls();
    if (scrollToTop) window.scrollTo(0, 0);
    if (!searchModal.hidden) closeSearch();
    setNavOpen(false);
  }

  /* ── global delegated interactions ────────────────────── */
  document.addEventListener('click', (e) => {
    const scroll = e.target.closest('[data-scroll]');
    if (scroll) {
      e.preventDefault();
      const t = document.getElementById(scroll.dataset.scroll);
      if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(() => { if (t.isConnected) t.focus({ preventScroll: true }); }, 350); }
      return;
    }
    if (e.target.closest('[data-open-search]')) { e.preventDefault(); openSearch(); return; }
    if (e.target.closest('[data-random]')) { e.preventDefault(); const c = COMPONENTS[Math.floor(Math.random() * COMPONENTS.length)]; openSlug(c.slug); return; }
    const mode = e.target.closest('[data-example-mode]');
    if (mode) {
      const card = mode.closest('.example-card');
      const which = mode.dataset.exampleMode;
      $$('[data-example-mode]', card).forEach((b) => b.classList.toggle('is-active', b === mode));
      card.querySelector('.example-canvas').hidden = which !== 'preview';
      card.querySelector('.example-code').hidden = which !== 'code';
      return;
    }
    const copy = e.target.closest('[data-copy-code]');
    if (copy) {
      const wrap = copy.closest('.code-wrap');
      const text = wrap ? wrap.querySelector('code').textContent : '';
      importCopy(text, copy);
      return;
    }
    if (e.target.closest('a[href^="#/"]')) setNavOpen(false);
  });
  function importCopy(text, btn) {
    const done = () => { const old = btn.innerHTML; btn.innerHTML = icon('check', 14) + ' 已复制'; setTimeout(() => { if (btn.isConnected) btn.innerHTML = old; }, 1600); };
    const fallback = () => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.left = '-1000px';
        document.body.appendChild(ta); ta.select();
        const ok = document.execCommand('copy'); ta.remove();
        if (ok) done(); else window.showToast('浏览器不允许写入剪贴板，请手动选择代码', 'danger');
      } catch (_) { window.showToast('浏览器不允许写入剪贴板，请手动选择代码', 'danger'); }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done).catch(fallback);
    else fallback();
  }

  window.addEventListener('hashchange', () => renderRoute(true));
  // Internal anchor to the main element (and any legacy #anchor) should not break routing.
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && searchModal.hidden && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '')) { e.preventDefault(); openSearch(); }
  });

  const themeToggle = $('#themeToggle');
  const langToggle = $('#langToggle');
  if (themeToggle) themeToggle.addEventListener('click', () => applyTheme(THEME === 'dark' ? 'light' : 'dark'));
  if (langToggle) langToggle.addEventListener('click', () => setLanguage(LANG === 'en' ? 'zh' : 'en'));
  syncTopControls();
  renderRoute(false);
  window.addEventListener('load', () => renderRoute(false), { once: true });
})();
