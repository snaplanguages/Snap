(() => {
  const STORAGE_KEY = 'snap_theme_v1';
  const CHANNEL_NAME = 'snap_theme_sync_channel';

  const ZODIAC_THEMES = [
    {
      id: 'snap-default',
      animal: 'Snap',
      label: 'Mặc định',
      primary: '#e65245',
      secondary: '#ff8e72',
      dark: '#c83729',
      soft: '#fff1ed',
      hover: '#fcdbd0',
      ring: '#ffd2c4',
      motto: 'Năng lượng gốc'
    },
    {
      id: 'ty',
      animal: 'Tý',
      label: 'Chuột',
      primary: '#2563eb',
      secondary: '#60a5fa',
      dark: '#1d4ed8',
      soft: '#eff6ff',
      hover: '#dbeafe',
      ring: '#bfdbfe',
      motto: 'Linh hoạt'
    },
    {
      id: 'suu',
      animal: 'Sửu',
      label: 'Trâu',
      primary: '#78553a',
      secondary: '#b08968',
      dark: '#543a26',
      soft: '#f7f2ed',
      hover: '#e6d8cb',
      ring: '#d7c3b0',
      motto: 'Bền bỉ'
    },
    {
      id: 'dan',
      animal: 'Dần',
      label: 'Hổ',
      primary: '#ea580c',
      secondary: '#fb923c',
      dark: '#c2410c',
      soft: '#fff7ed',
      hover: '#ffedd5',
      ring: '#fed7aa',
      motto: 'Bứt phá'
    },
    {
      id: 'mao',
      animal: 'Mão',
      label: 'Mèo',
      primary: '#0d9488',
      secondary: '#5eead4',
      dark: '#0f766e',
      soft: '#f0fdfa',
      hover: '#ccfbf1',
      ring: '#99f6e4',
      motto: 'Tinh tế'
    },
    {
      id: 'thin',
      animal: 'Thìn',
      label: 'Rồng',
      primary: '#d97706',
      secondary: '#fbbf24',
      dark: '#b45309',
      soft: '#fffbeb',
      hover: '#fef3c7',
      ring: '#fde68a',
      motto: 'Uy quyền'
    },
    {
      id: 'ty_snake',
      animal: 'Tỵ',
      label: 'Rắn',
      primary: '#059669',
      secondary: '#34d399',
      dark: '#047857',
      soft: '#ecfdf5',
      hover: '#d1fae5',
      ring: '#a7f3d0',
      motto: 'Sắc sảo'
    },
    {
      id: 'ngo',
      animal: 'Ngọ',
      label: 'Ngựa',
      primary: '#dc2626',
      secondary: '#f87171',
      dark: '#991b1b',
      soft: '#fef2f2',
      hover: '#fee2e2',
      ring: '#fecaca',
      motto: 'Tốc độ'
    },
    {
      id: 'mui',
      animal: 'Mùi',
      label: 'Dê',
      primary: '#65a30d',
      secondary: '#a3e635',
      dark: '#4d7c0f',
      soft: '#f7fee7',
      hover: '#ecfccb',
      ring: '#d9f99d',
      motto: 'An hòa'
    },
    {
      id: 'than',
      animal: 'Thân',
      label: 'Khỉ',
      primary: '#0284c7',
      secondary: '#38bdf8',
      dark: '#0369a1',
      soft: '#f0f9ff',
      hover: '#e0f2fe',
      ring: '#bae6fd',
      motto: 'Sáng tạo'
    },
    {
      id: 'dau',
      animal: 'Dậu',
      label: 'Gà',
      primary: '#e11d48',
      secondary: '#fb7185',
      dark: '#be123c',
      soft: '#fff1f2',
      hover: '#ffe4e6',
      ring: '#fecdd3',
      motto: 'Rạng rỡ'
    },
    {
      id: 'tuat',
      animal: 'Tuất',
      label: 'Chó',
      primary: '#4f46e5',
      secondary: '#818cf8',
      dark: '#3730a3',
      soft: '#eef2ff',
      hover: '#e0e7ff',
      ring: '#c7d2fe',
      motto: 'Trung thành'
    },
    {
      id: 'hoi',
      animal: 'Hợi',
      label: 'Lợn',
      primary: '#db2777',
      secondary: '#f472b6',
      dark: '#9d174d',
      soft: '#fdf2f8',
      hover: '#fce7f3',
      ring: '#fbcfe8',
      motto: 'Phúc lộc'
    }
  ];

  function hexToRgb(hex) {
    const clean = (hex || '#e65245').replace('#', '').trim();
    const full = clean.length === 3
      ? clean.split('').map(c => c + c).join('')
      : clean.padEnd(6, '0').slice(0, 6);
    const num = parseInt(full, 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255
    };
  }

  function rgbToHex(r, g, b) {
    const clamp = v => Math.max(0, Math.min(255, Math.round(v)));
    return '#' + [clamp(r), clamp(g), clamp(b)]
      .map(v => v.toString(16).padStart(2, '0'))
      .join('');
  }

  function mixHex(hexA, hexB, weightB) {
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    return rgbToHex(
      a.r + (b.r - a.r) * weightB,
      a.g + (b.g - a.g) * weightB,
      a.b + (b.b - a.b) * weightB
    );
  }

  function buildCustomTheme(hex) {
    const primary = /^#[0-9a-fA-F]{6}$/.test(hex) ? hex.toLowerCase() : '#e65245';
    return {
      id: 'custom',
      animal: 'Tùy chỉnh',
      label: primary.toUpperCase(),
      primary,
      secondary: mixHex(primary, '#ffffff', 0.35),
      dark: mixHex(primary, '#000000', 0.25),
      soft: mixHex(primary, '#ffffff', 0.92),
      hover: mixHex(primary, '#ffffff', 0.82),
      ring: mixHex(primary, '#ffffff', 0.72),
      motto: 'Màu của bạn'
    };
  }

  function getThemeByState(state) {
    if (!state) return ZODIAC_THEMES[0];
    if (state.id === 'custom' && state.customHex) {
      return buildCustomTheme(state.customHex);
    }
    return ZODIAC_THEMES.find(t => t.id === state.id) || ZODIAC_THEMES[0];
  }

  function renderEmblemSVG(theme, size = 28) {
    const gId = `grad_${theme.id}_${size}`;
    const shapes = {
      'snap-default': `<path d="M17 6L10 17h5l-2 9 8-12h-5l1-8z" fill="#fff"/>`,
      'ty': `<circle cx="10.5" cy="11" r="3.3" fill="#fff"/><circle cx="21.5" cy="11" r="3.3" fill="#fff"/><ellipse cx="16" cy="18.5" rx="6.5" ry="5.5" fill="#fff"/><circle cx="13.8" cy="17.5" r="1.1" fill="${theme.primary}"/><circle cx="18.2" cy="17.5" r="1.1" fill="${theme.primary}"/>`,
      'suu': `<path d="M9 11c-2-2-2-5 1-5 2 0 3 2 3 4M23 11c2-2 2-5-1-5-2 0-3 2-3 4" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/><rect x="10.5" y="11" width="11" height="12" rx="5" fill="#fff"/><circle cx="14" cy="16" r="1.1" fill="${theme.dark}"/><circle cx="18" cy="16" r="1.1" fill="${theme.dark}"/>`,
      'dan': `<circle cx="16" cy="16.5" r="7.5" fill="#fff"/><path d="M10.5 11l2-3 2 3M21.5 11l-2-3-2 3" stroke="#fff" stroke-width="2" fill="none"/><path d="M12.5 15h3M16.5 15h3M14 19.5h4" stroke="${theme.dark}" stroke-width="1.8" stroke-linecap="round"/>`,
      'mao': `<path d="M11.5 13L10 5.5l4.5 5M20.5 13L22 5.5l-4.5 5" fill="#fff"/><circle cx="16" cy="17.5" r="6.8" fill="#fff"/><circle cx="13.5" cy="17" r="1" fill="${theme.dark}"/><circle cx="18.5" cy="17" r="1" fill="${theme.dark}"/>`,
      'thin': `<path d="M8 21c3-8 8-13 15-13-2 4-1 7 2 9-5 1-8 4-11 7-3-2-6-3-6-3z" fill="#fff"/><circle cx="19" cy="12" r="1.6" fill="${theme.dark}"/>`,
      'ty_snake': `<path d="M11 22c0-4 9-3 9-8 0-3-3-5-6-5" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round"/><circle cx="14" cy="9" r="2.2" fill="#fff"/>`,
      'ngo': `<path d="M11 23l2-11 5-4 4 2-2 4 2 9" stroke="#fff" stroke-width="2.6" fill="none" stroke-linejoin="round"/><circle cx="18.5" cy="10.5" r="1.1" fill="${theme.dark}"/>`,
      'mui': `<path d="M10 13c-2.5 0-3.5 3-1.5 5M22 13c2.5 0 3.5 3 1.5 5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="16" cy="17.5" rx="6.2" ry="5.5" fill="#fff"/>`,
      'than': `<circle cx="16" cy="17" r="6.5" fill="#fff"/><circle cx="9.5" cy="17" r="2.4" fill="#fff"/><circle cx="22.5" cy="17" r="2.4" fill="#fff"/><circle cx="13.8" cy="16.5" r="1" fill="${theme.dark}"/><circle cx="18.2" cy="16.5" r="1" fill="${theme.dark}"/>`,
      'dau': `<path d="M13 9c0-2.2 2-3 3-1.5 1-1.5 3-.7 3 1.5" stroke="#fff" stroke-width="2.2" fill="none"/><path d="M10 21c2-5 6-9 12-9-1 5-4 9-12 9z" fill="#fff"/>`,
      'tuat': `<path d="M10 14l1.5-6 4 4h1l4-4L22 14v7.5H10V14z" fill="#fff"/><circle cx="13.5" cy="16.5" r="1.1" fill="${theme.dark}"/><circle cx="18.5" cy="16.5" r="1.1" fill="${theme.dark}"/>`,
      'hoi': `<ellipse cx="16" cy="17" rx="7.8" ry="6.2" fill="#fff"/><rect x="12.5" y="15.5" width="7" height="4.5" rx="2.2" fill="${theme.primary}"/><circle cx="14.5" cy="17.7" r="0.9" fill="#fff"/><circle cx="17.5" cy="17.7" r="0.9" fill="#fff"/>`,
      'custom': `<circle cx="16" cy="16" r="6.5" fill="none" stroke="#fff" stroke-width="2.8"/><circle cx="16" cy="16" r="2.5" fill="#fff"/>`
    };
    const inner = shapes[theme.id] || shapes['snap-default'];
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true" style="display:block;flex-shrink:0;">
        <defs>
          <linearGradient id="${gId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${theme.secondary}"/>
            <stop offset="55%" stop-color="${theme.primary}"/>
            <stop offset="100%" stop-color="${theme.dark}"/>
          </linearGradient>
        </defs>
        <circle cx="16" cy="16" r="15" fill="url(#${gId})" stroke="#ffffff" stroke-width="1.5"/>
        ${inner}
      </svg>
    `;
  }

  function applyThemeToDocument(theme) {
    const rgb = hexToRgb(theme.primary);
    const root = document.documentElement;
    const gradient = `linear-gradient(135deg, ${theme.secondary} 0%, ${theme.primary} 55%, ${theme.dark} 100%)`;

    root.style.setProperty('--brand-primary', theme.primary);
    root.style.setProperty('--brand-gradient', gradient);
    root.style.setProperty('--brand-peach', theme.secondary);
    root.style.setProperty('--brand-peach-soft', theme.soft);
    root.style.setProperty('--brand-peach-hover', theme.hover);
    root.style.setProperty('--shadow-sm', `0 4px 12px rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.08)`);
    root.style.setProperty('--shadow-md', `0 8px 20px rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.14)`);
    root.style.setProperty('--shadow-hover', `0 12px 28px rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.22)`);

    let styleEl = document.getElementById('snap-theme-override');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'snap-theme-override';
      document.head.appendChild(styleEl);
    }

    // Ghi đè ép màu cho các trang khác dù đang dùng màu cứng/gradient riêng
    styleEl.textContent = `
      :root {
        --brand-primary: ${theme.primary} !important;
        --brand-gradient: ${gradient} !important;
        --brand-peach: ${theme.secondary} !important;
        --brand-peach-soft: ${theme.soft} !important;
        --brand-peach-hover: ${theme.hover} !important;
      }
      .top-navbar { border-bottom-color: rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.18) !important; }
      .brand-badge, .hero-bolt-badge, .footer-brand .footer-bolt, .news-ticker, .btn-login-top, .btn-submit, .btn-ielts, .btn-toeic, .btn-general, .btn-others {
        background: ${gradient} !important;
        color: #ffffff !important;
      }
      .snap-logo, .category-title, .manifesto-highlight, .footer-brand, .snap-popup-title, .dropdown-toggle, .card-icon {
        color: ${theme.primary} !important;
      }
      .snap-logo {
        background: ${gradient} !important;
        -webkit-background-clip: text !important;
        -webkit-text-fill-color: transparent !important;
      }
      .card::before { background: ${gradient} !important; }
      .card-icon { background: ${theme.soft} !important; }
      .card:hover .card-icon { background: ${gradient} !important; color: #ffffff !important; }
      .dropdown-toggle.active, .dropdown-toggle:hover { background: ${gradient} !important; color: #ffffff !important; }
      .dropdown-menu li:hover { background: ${theme.soft} !important; color: ${theme.primary} !important; }
      .auth-box input:focus { border-color: ${theme.primary} !important; }
      .tab.active { color: ${theme.primary} !important; border-bottom-color: ${theme.primary} !important; }
      ::selection { background: ${theme.secondary} !important; color: #ffffff !important; }

      /* Widget góc dưới bên trái */
      #snap-theme-dock {
        position: fixed;
        left: 16px;
        bottom: 16px;
        z-index: 10020;
        font-family: 'Be Vietnam Pro', system-ui, sans-serif;
      }
      #snap-theme-trigger {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 7px 13px 7px 7px;
        border-radius: 999px;
        border: 1.5px solid ${theme.ring};
        background: rgba(255, 255, 255, 0.96);
        backdrop-filter: blur(12px);
        color: #2d1f1d;
        font-weight: 800;
        font-size: 12.5px;
        cursor: pointer;
        box-shadow: 0 8px 24px rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.22);
        transition: transform 0.2s ease, box-shadow 0.2s ease;
      }
      #snap-theme-trigger:hover {
        transform: translateY(-2px);
        box-shadow: 0 12px 28px rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.3);
      }
      #snap-theme-panel {
        display: none;
        position: absolute;
        left: 0;
        bottom: 54px;
        width: 316px;
        max-height: 72vh;
        overflow-y: auto;
        padding: 14px;
        border-radius: 20px;
        background: rgba(255, 255, 255, 0.98);
        backdrop-filter: blur(16px);
        border: 1.5px solid ${theme.ring};
        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.16);
      }
      #snap-theme-panel.open { display: block; }
      .snap-zodiac-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 7px;
        margin: 10px 0 12px;
      }
      .snap-zodiac-btn {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        padding: 8px 4px;
        border-radius: 13px;
        border: 1.5px solid #f1e6e2;
        background: #ffffff;
        cursor: pointer;
        font-family: inherit;
        transition: all 0.18s ease;
      }
      .snap-zodiac-btn:hover {
        background: ${theme.soft};
        border-color: ${theme.primary};
        transform: translateY(-1px);
      }
      .snap-zodiac-btn.active {
        background: ${theme.soft};
        border-color: ${theme.primary};
        box-shadow: 0 0 0 2px rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.18);
      }
      .snap-zodiac-name { font-size: 11.5px; font-weight: 800; color: #2d1f1d; line-height: 1.1; }
      .snap-zodiac-sub { font-size: 10px; font-weight: 600; color: #786a66; }
      .snap-theme-tools {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding-top: 10px;
        border-top: 1px solid #f1e6e2;
      }
      .snap-custom-picker {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        font-weight: 700;
        color: #2d1f1d;
        cursor: pointer;
      }
      .snap-reset-btn {
        border: none;
        border-radius: 999px;
        padding: 6px 12px;
        font-size: 11.5px;
        font-weight: 800;
        color: #ffffff;
        background: ${gradient};
        cursor: pointer;
      }
    `;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : { id: 'snap-default' };
    } catch (_) {
      return { id: 'snap-default' };
    }
  }

  function saveState(nextState, broadcast = true) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch (_) {}
    if (broadcast && 'BroadcastChannel' in window) {
      const bc = new BroadcastChannel(CHANNEL_NAME);
      bc.postMessage(nextState);
      bc.close();
    }
    if (typeof window.snapSyncThemeToCloud === 'function') {
      window.snapSyncThemeToCloud(nextState);
    }
  }

  function renderDock(state) {
    const activeTheme = getThemeByState(state);
    let dock = document.getElementById('snap-theme-dock');
    if (!dock) {
      dock = document.createElement('div');
      dock.id = 'snap-theme-dock';
      document.body.appendChild(dock);
    }

    const cardsHtml = ZODIAC_THEMES.map(t => {
      const isActive = state.id === t.id;
      return `
        <button type="button" class="snap-zodiac-btn ${isActive ? 'active' : ''}" data-theme-id="${t.id}" title="${t.animal} (${t.label}) - ${t.motto}">
          ${renderEmblemSVG(t, 26)}
          <span class="snap-zodiac-name">${t.animal}</span>
          <span class="snap-zodiac-sub">${t.label}</span>
        </button>
      `;
    }).join('');

    const customHex = state.customHex || activeTheme.primary;

    dock.innerHTML = `
      <div id="snap-theme-panel" role="dialog" aria-label="Chọn màu theo con giáp">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <div>
            <div style="font-size:13px;font-weight:900;color:#2d1f1d;">Màu 12 Con Giáp (Đồng bộ toàn repo)</div>
            <div style="font-size:11px;font-weight:600;color:#786a66;">Mọi trang HTML cùng thư mục tự đổi theo</div>
          </div>
          <button type="button" id="snap-theme-close" style="border:none;background:none;font-size:18px;cursor:pointer;color:#786a66;">&times;</button>
        </div>
        <div class="snap-zodiac-grid">${cardsHtml}</div>
        <div class="snap-theme-tools">
          <label class="snap-custom-picker">
            <input type="color" id="snap-custom-color" value="${customHex}" style="width:26px;height:26px;border:none;background:none;cursor:pointer;">
            <span>Màu tự chọn</span>
          </label>
          <button type="button" class="snap-reset-btn" id="snap-reset-default">Về 1 màu gốc</button>
        </div>
      </div>
      <button type="button" id="snap-theme-trigger" title="Đổi màu giao diện & 12 con giáp">
        ${renderEmblemSVG(activeTheme, 28)}
        <span>${activeTheme.animal === 'Snap' ? 'Màu Snap' : `Giáp ${activeTheme.animal}`}</span>
      </button>
    `;

    const panel = document.getElementById('snap-theme-panel');
    const trigger = document.getElementById('snap-theme-trigger');
    const closeBtn = document.getElementById('snap-theme-close');
    const colorInput = document.getElementById('snap-custom-color');
    const resetBtn = document.getElementById('snap-reset-default');

    trigger.onclick = () => panel.classList.toggle('open');
    closeBtn.onclick = () => panel.classList.remove('open');

    dock.querySelectorAll('.snap-zodiac-btn').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-theme-id');
        const next = { id, customHex: state.customHex || '#e65245' };
        saveState(next);
        applyThemeToDocument(getThemeByState(next));
        renderDock(next);
      };
    });

    colorInput.oninput = (e) => {
      const next = { id: 'custom', customHex: e.target.value };
      saveState(next);
      applyThemeToDocument(getThemeByState(next));
      const badgeSpan = trigger.querySelector('span');
      if (badgeSpan) badgeSpan.textContent = next.customHex.toUpperCase();
    };

    resetBtn.onclick = () => {
      const next = { id: 'snap-default', customHex: '#e65245' };
      saveState(next);
      applyThemeToDocument(getThemeByState(next));
      renderDock(next);
    };
  }

  // Áp dụng sớm nhất có thể để tránh nháy màu
  const initialState = loadState();
  applyThemeToDocument(getThemeByState(initialState));

  document.addEventListener('DOMContentLoaded', () => {
    const current = loadState();
    applyThemeToDocument(getThemeByState(current));
    renderDock(current);

    // Giữ override không bị script khác ghi đè trễ
    const observer = new MutationObserver(() => {
      const override = document.getElementById('snap-theme-override');
      if (override && document.head.lastElementChild !== override) {
        document.head.appendChild(override);
      }
    });
    observer.observe(document.head, { childList: true });
  });

  // Đồng bộ giữa các tab cùng origin (GitHub Pages)
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY && e.newValue) {
      const next = JSON.parse(e.newValue);
      applyThemeToDocument(getThemeByState(next));
      renderDock(next);
    }
  });

  if ('BroadcastChannel' in window) {
    const bc = new BroadcastChannel(CHANNEL_NAME);
    bc.onmessage = (e) => {
      if (e.data) {
        applyThemeToDocument(getThemeByState(e.data));
        renderDock(e.data);
      }
    };
  }

  // API hỗ trợ đồng bộ Firebase Firestore nếu muốn
  window.SnapTheme = {
    applyState(nextState) {
      saveState(nextState, false);
      applyThemeToDocument(getThemeByState(nextState));
      if (document.body) renderDock(nextState);
    },
    getState: loadState
  };
})();
