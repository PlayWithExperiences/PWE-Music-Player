/* PWE-Branding 公开子品牌共享制品矩阵浮层（真源 · 零依赖）
 * - 内置完整静态快照：首屏零延迟，离线 PWA / 单文件 HTML 均可用
 * - 在线静默拉取 https://playwithexperiences.github.io/matrix.json 保持同步
 * - 自动跟随站点语言（<html lang> / data-lang / ?lang=）与明暗主题（data-theme / 背景亮度）
 * - 支持声明式自动绑定：[data-pwe-matrix-trigger="<site-id>"]
 */
(function (global) {
  'use strict';

  var REMOTE_MATRIX_URL = 'https://playwithexperiences.github.io/matrix.json';

  var DEFAULT_SNAPSHOT = {
    schema_version: 1,
    updated_at: '2026-12-27',
    hub: {
      url: 'https://playwithexperiences.github.io/',
      label: 'PWE 制品',
      labelEn: 'PWE Artifacts',
      brand: 'Play With Experiences',
      author: '無涘',
      github: 'https://github.com/PlayWithExperiences',
      vision: 'Create opportunities for myself and people like me to know ourselves better through games.',
      visionZh: '为了自己和类似的人，通过游戏创造认识自己的机会。',
      motto: 'Know Thyself Through Games'
    },
    groups: [
      { id: 'game-design-research', zh: '游戏设计与研究', en: 'Game Design & Research' },
      { id: 'book-visual', zh: '书本可视化探索', en: 'Book Visualization' },
      { id: 'personal-tools', zh: '日常自用小工具', en: 'Personal Utilities' },
      { id: 'writing', zh: '写作', en: 'Writing' }
    ],
    artifacts: [
      {
        id: 'learn-about-games',
        group: 'game-design-research',
        name: 'Learn About Games',
        nameEn: 'Learn About Games',
        url: 'https://playwithexperiences.github.io/Learn-About-Games/',
        urlEn: 'https://playwithexperiences.github.io/Learn-About-Games/en/',
        summary: '游戏知识能力地图、创新史网络与公开学习资料，帮你找到下一步该练什么。',
        summaryEn: 'Game design capability map, innovation history network, and curated study materials.',
        shortSummary: '游戏知识地图与学习路径',
        shortSummaryEn: 'Game design map & study paths',
        langs: ['中', 'EN'],
        icon: 'compass'
      },
      {
        id: 'egds',
        group: 'game-design-research',
        name: 'EGDS',
        nameEn: 'EGDS',
        url: 'https://playwithexperiences.github.io/PWE-EGDS-site/',
        urlEn: 'https://playwithexperiences.github.io/PWE-EGDS-site/?lang=en',
        summary: '体验型游戏设计系统：通过感受、理解、归因与重构，拆解并试验游戏体验。',
        summaryEn: 'Experiential Game Design System: analyze and prototype player experience through feeling, attribution, and levers.',
        shortSummary: '体验型游戏设计方法与案例',
        shortSummaryEn: 'Experiential design system & cases',
        langs: ['中', 'EN'],
        icon: 'layers'
      },
      {
        id: 'gpa',
        group: 'game-design-research',
        name: 'Game Program Atlas',
        nameEn: 'Game Program Atlas',
        url: 'https://playwithexperiences.github.io/Game-Program-Atlas/',
        urlEn: 'https://playwithexperiences.github.io/Game-Program-Atlas/?lang=en',
        summary: '全球游戏相关硕博项目地图、研究组织目录与申请日历，全部条目可核对官网。',
        summaryEn: 'Global map of game-related graduate programs, research groups, and deadlines linked to official pages.',
        shortSummary: '全球游戏硕博项目与申请日历',
        shortSummaryEn: 'Global game graduate programs',
        langs: ['中', 'EN'],
        icon: 'globe'
      },
      {
        id: 'unveil',
        group: 'game-design-research',
        name: 'Unveil',
        nameEn: 'Unveil',
        url: 'https://pwe-unveil.pages.dev/',
        urlEn: 'https://pwe-unveil.pages.dev/',
        summary: '游戏研究史地图与阅读室：从一个问题出发，沿年代追索玩家经历、分歧与原文出处。',
        summaryEn: 'Game studies history map and reading room: trace questions across timelines, debates, and primary sources.',
        shortSummary: '游戏研究史可视化与原文阅读',
        shortSummaryEn: 'Game studies map & reader',
        langs: ['中', 'EN'],
        icon: 'threads'
      },
      {
        id: 'pattern-language',
        group: 'book-visual',
        name: '模式语言实验室',
        nameEn: 'Pattern Language Lab',
        url: 'https://playwithexperiences.github.io/PWE-Visualize-The-Pattern-Language/',
        urlEn: 'https://playwithexperiences.github.io/PWE-Visualize-The-Pattern-Language/?lang=en',
        summary: '把 Christopher Alexander《建筑模式语言》的 253 个模式做成十种尺度的 2D 图解与三维空间漫游。',
        summaryEn: 'Interactive 2D diagrams and 3D scenes exploring all 253 patterns from A Pattern Language across ten scales.',
        shortSummary: '《建筑模式语言》253 模式 2D/3D 可视化',
        shortSummaryEn: '253 architectural patterns in 2D & 3D',
        langs: ['中', 'EN'],
        icon: 'grid'
      },
      {
        id: 'music',
        group: 'personal-tools',
        name: 'PWE Classical Music',
        nameEn: 'PWE Classical Music',
        url: 'https://playwithexperiences.github.io/PWE-Music-Player/',
        urlEn: 'https://playwithexperiences.github.io/PWE-Music-Player/',
        summary: '不重复播放的公版古典音乐播放器，支持按乐器筛选与定时播放，聆听记录仅留在本地。',
        summaryEn: 'Non-repeating public-domain classical music player with instrument filters, timer, and local history.',
        shortSummary: '不重复播放的古典音乐播放器',
        shortSummaryEn: 'Non-repeating classical music player',
        langs: ['中', 'EN'],
        icon: 'wave'
      },
      {
        id: 'anime-rank',
        group: 'personal-tools',
        name: 'AnimeRank',
        nameEn: 'AnimeRank',
        url: 'https://ai-anim-rank.play-with-experiences.workers.dev/',
        urlEn: 'https://ai-anim-rank.play-with-experiences.workers.dev/?lang=en',
        summary: '结合三站评分的可复核动画评分榜，直达原作品条目，个人观看进度保存在本地。',
        summaryEn: 'Auditable anime rankings combining three databases with direct source links and local watch progress.',
        shortSummary: '自用三站综合动画评分榜',
        shortSummaryEn: 'Three-source anime rankings',
        langs: ['中', 'EN'],
        icon: 'rank'
      },
      {
        id: 'blog',
        group: 'writing',
        name: '無涘 · Blog',
        nameEn: '無涘 · Blog',
        url: 'https://medill-east.github.io/',
        urlEn: 'https://medill-east.github.io/en/',
        summary: '游戏设计反思、体验拆解与长期学习笔记，也是不少工具与案例的源头文字。',
        summaryEn: 'Essays on game design, experiential breakdowns, and long-term study notes behind the tools.',
        shortSummary: '游戏设计文章与反思笔记',
        shortSummaryEn: 'Game design essays & notes',
        langs: ['中', 'EN'],
        icon: 'feather'
      }
    ]
  };

  var ICONS = {
    compass: '<circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5"/>',
    layers: '<polygon points="12 4 20 8.5 12 13 4 8.5"/><polyline points="4 13 12 17.5 20 13"/><polyline points="4 17 12 21.5 20 17"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><ellipse cx="12" cy="12" rx="4" ry="9"/>',
    threads: '<circle cx="6" cy="18" r="2"/><circle cx="12" cy="11" r="2"/><circle cx="18" cy="6" r="2"/><path d="M7.5 16.5l3-4M13.6 9.6l2.8-2.3"/>',
    grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1"/>',
    wave: '<path d="M4 12h2.5l2-5 3 10 2.5-7 2 2H20"/>',
    rank: '<path d="M5 18V12M12 18V6M19 18V9"/>',
    feather: '<path d="M19.5 4.5c-4.5 0-9.5 3.2-12 8.5L5 19l6-2.5c5.3-2.5 8.5-7.5 8.5-12z"/><path d="M5 19l7-7"/>'
  };

  function iconSvg(name, cls) {
    var path = ICONS[name] || ICONS.compass;
    return '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>';
  }

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function detectLang() {
    var root = document.documentElement;
    var attr = (root.getAttribute('data-lang') || root.lang || '').toLowerCase();
    if (attr.indexOf('en') === 0) return 'en';
    if (attr.indexOf('zh') === 0) return 'zh';
    try {
      var q = new URLSearchParams(global.location.search).get('lang');
      if (q && q.toLowerCase().indexOf('en') === 0) return 'en';
    } catch (_) {}
    return 'zh';
  }

  function detectTheme() {
    var root = document.documentElement;
    var body = document.body;
    var explicit = (root.getAttribute('data-theme') || (body && body.getAttribute('data-theme')) || '').toLowerCase();
    if (explicit === 'light' || explicit === 'dark') return explicit;
    try {
      var bg = global.getComputedStyle(body || root).backgroundColor || '';
      var m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (m) {
        var lum = (0.299 * Number(m[1]) + 0.587 * Number(m[2]) + 0.114 * Number(m[3])) / 255;
        return lum > 0.52 ? 'light' : 'dark';
      }
    } catch (_) {}
    if (global.matchMedia && global.matchMedia('(prefers-color-scheme: light)').matches) return 'light';
    return 'dark';
  }

  var sharedInstance = null;

  function createMatrixController(options) {
    var opts = options || {};
    var state = {
      data: opts.data || DEFAULT_SNAPSHOT,
      lang: opts.lang || 'auto',
      currentId: opts.currentId || '',
      hubHref: opts.hubHref || DEFAULT_SNAPSHOT.hub.url,
      remoteUrl: opts.remoteUrl !== undefined ? opts.remoteUrl : REMOTE_MATRIX_URL,
      fetchedRemote: false,
      activeTrigger: null,
      open: false
    };

    var backdrop = document.createElement('div');
    backdrop.className = 'pwe-matrix-backdrop';
    backdrop.hidden = true;

    var panel = document.createElement('div');
    panel.className = 'pwe-matrix-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'false');
    panel.id = opts.id || ('pwe-matrix-panel-' + Math.random().toString(36).slice(2, 7));
    panel.hidden = true;

    function ensureMounted() {
      if (!backdrop.parentNode && document.body) document.body.appendChild(backdrop);
      if (!panel.parentNode && document.body) document.body.appendChild(panel);
    }

    function resolvedLang() {
      return state.lang === 'en' || state.lang === 'zh' ? state.lang : detectLang();
    }

    function renderPanel() {
      var en = resolvedLang() === 'en';
      var hub = state.data && state.data.hub ? state.data.hub : DEFAULT_SNAPSHOT.hub;
      var title = en ? (hub.labelEn || 'PWE Artifacts') : (hub.label || 'PWE 制品');
      var currentBadge = en ? 'Current' : '当前';
      var footCta = en ? ('All ' + title + ' ↗') : ('全部 ' + title + ' ↗');

      panel.setAttribute('data-theme', detectTheme());
      panel.setAttribute('aria-label', title);

      var groupsHtml = state.data.groups.map(function (group) {
        var items = state.data.artifacts.filter(function (a) { return a.group === group.id; });
        if (!items.length) return '';
        var rows = items.map(function (item) {
          var isCur = item.id === state.currentId;
          var href = en ? (item.urlEn || item.url) : item.url;
          var name = en ? (item.nameEn || item.name) : item.name;
          var desc = en ? (item.shortSummaryEn || item.shortSummary) : item.shortSummary;
          return (
            '<li>' +
              '<a class="pwe-matrix-item" href="' + esc(href) + '"' +
                (isCur ? ' aria-current="page"' : ' target="_blank" rel="noopener noreferrer"') + '>' +
                iconSvg(item.icon, 'pwe-matrix-item-icon') +
                '<span class="pwe-matrix-item-main">' +
                  '<span class="pwe-matrix-item-row">' +
                    '<span class="pwe-matrix-item-name">' + esc(name) + '</span>' +
                    '<span class="pwe-matrix-item-meta">' + (isCur ? esc(currentBadge) : '↗') + '</span>' +
                  '</span>' +
                  '<span class="pwe-matrix-item-desc">' + esc(desc) + '</span>' +
                '</span>' +
              '</a>' +
            '</li>'
          );
        }).join('');

        return (
          '<section class="pwe-matrix-group">' +
            '<p class="pwe-matrix-group-label">' + esc(en ? group.en : group.zh) + '</p>' +
            '<ul class="pwe-matrix-list">' + rows + '</ul>' +
          '</section>'
        );
      }).join('');

      var hubLink = en ? (state.hubHref + (state.hubHref.indexOf('?') === -1 ? '?lang=en' : '')) : state.hubHref;

      panel.innerHTML =
        '<div class="pwe-matrix-grabber" aria-hidden="true"></div>' +
        '<div class="pwe-matrix-head">' +
          '<h2 class="pwe-matrix-title">' + esc(title) + '</h2>' +
          '<button class="pwe-matrix-close" type="button" aria-label="' + (en ? 'Close' : '关闭') + '">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="pwe-matrix-body">' + groupsHtml + '</div>' +
        '<div class="pwe-matrix-foot">' +
          '<a class="pwe-matrix-foot-link" href="' + esc(hubLink) + '" target="_blank" rel="noopener noreferrer">' + esc(footCta) + '</a>' +
        '</div>';

      var closeBtn = panel.querySelector('.pwe-matrix-close');
      if (closeBtn) closeBtn.addEventListener('click', close);
    }

    function positionPanel(trigger) {
      if (!trigger || global.innerWidth <= 640) {
        panel.style.top = '';
        panel.style.bottom = '';
        panel.style.left = '';
        panel.style.right = '';
        panel.style.maxHeight = '';
        return;
      }
      var rect = trigger.getBoundingClientRect();
      var panelW = Math.min(560, global.innerWidth - 24);
      var left = rect.left;
      if (left + panelW > global.innerWidth - 12) {
        left = Math.max(12, rect.right - panelW);
      }
      var spaceBelow = global.innerHeight - rect.bottom - 16;
      var spaceAbove = rect.top - 16;
      panel.style.left = Math.round(left) + 'px';
      panel.style.right = 'auto';
      if (spaceBelow >= 280 || spaceBelow >= spaceAbove) {
        panel.style.top = Math.round(rect.bottom + 8) + 'px';
        panel.style.bottom = 'auto';
        panel.style.maxHeight = Math.max(220, Math.floor(spaceBelow)) + 'px';
      } else {
        panel.style.top = 'auto';
        panel.style.bottom = Math.round(global.innerHeight - rect.top + 8) + 'px';
        panel.style.maxHeight = Math.max(220, Math.floor(spaceAbove)) + 'px';
      }
    }

    function maybeRefreshRemote() {
      if (!state.remoteUrl || state.fetchedRemote || typeof global.fetch !== 'function') return;
      if (global.location && global.location.protocol === 'file:') return;
      state.fetchedRemote = true;
      global.fetch(state.remoteUrl, { mode: 'cors' })
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (json) {
          if (json && Array.isArray(json.artifacts) && json.artifacts.length) {
            state.data = json;
            if (state.open) renderPanel();
          }
        })
        .catch(function () {});
    }

    function openFor(trigger, currentId) {
      ensureMounted();
      if (state.open && state.activeTrigger === trigger) {
        close();
        return;
      }
      if (state.activeTrigger && state.activeTrigger !== trigger) {
        state.activeTrigger.setAttribute('aria-expanded', 'false');
      }
      if (typeof currentId === 'string') state.currentId = currentId;
      state.activeTrigger = trigger;
      state.open = true;
      renderPanel();
      backdrop.hidden = false;
      panel.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      trigger.setAttribute('aria-controls', panel.id);
      positionPanel(trigger);
      maybeRefreshRemote();
    }

    function close() {
      if (!state.open) return;
      state.open = false;
      backdrop.hidden = true;
      panel.hidden = true;
      if (state.activeTrigger) {
        state.activeTrigger.setAttribute('aria-expanded', 'false');
        state.activeTrigger.focus();
      }
    }

    backdrop.addEventListener('click', close);
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && state.open) {
        ev.preventDefault();
        close();
      }
    });
    global.addEventListener('resize', function () {
      if (state.open && state.activeTrigger) positionPanel(state.activeTrigger);
    });

    function bindTrigger(el, currentId) {
      if (!el || el.dataset.pweMatrixBound === '1') return;
      el.dataset.pweMatrixBound = '1';
      el.setAttribute('aria-haspopup', 'dialog');
      el.setAttribute('aria-expanded', 'false');
      el.setAttribute('aria-controls', panel.id);
      el.addEventListener('click', function (ev) {
        if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || ev.button === 1) return;
        ev.preventDefault();
        openFor(el, currentId);
      });
    }

    return {
      bindTrigger: bindTrigger,
      openFor: openFor,
      close: close,
      setLang: function (lang) {
        state.lang = lang;
        if (state.open) renderPanel();
      },
      setHubHref: function (href) {
        state.hubHref = href;
        if (state.open) renderPanel();
      }
    };
  }

  function init(root) {
    if (!sharedInstance) sharedInstance = createMatrixController();
    var scope = root || document;
    var triggers = scope.querySelectorAll('[data-pwe-matrix-trigger]');
    for (var i = 0; i < triggers.length; i++) {
      sharedInstance.bindTrigger(triggers[i], triggers[i].getAttribute('data-pwe-matrix-trigger') || '');
    }
    return sharedInstance;
  }

  global.PWEMatrix = {
    SNAPSHOT: DEFAULT_SNAPSHOT,
    ICONS: ICONS,
    iconSvg: iconSvg,
    create: createMatrixController,
    init: init
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { init(); });
  } else {
    init();
  }
})(window);
