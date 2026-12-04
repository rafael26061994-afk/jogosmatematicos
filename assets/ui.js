(function () {
  const FONT_KEY = 'pipa_a11y_font_pct';
  const THEME_KEY = 'pipa_a11y_theme';
  const AUTO_TTS_KEY = 'pipa_a11y_auto_tts';

  let fontPct = parseInt(localStorage.getItem(FONT_KEY) || '100', 10);
  let currentTheme = localStorage.getItem(THEME_KEY) || 'default';
  let autoSpeak = localStorage.getItem(AUTO_TTS_KEY) === 'true';
  let lastSpokenStatus = '';

  function applyFont() {
    fontPct = Math.max(85, Math.min(135, fontPct));
    document.documentElement.style.fontSize = fontPct + '%';
    localStorage.setItem(FONT_KEY, String(fontPct));
  }

  function applyTheme(theme) {
    currentTheme = theme;
    document.body.classList.remove('theme-white', 'theme-contrast');
    if (theme === 'white') document.body.classList.add('theme-white');
    if (theme === 'contrast') document.body.classList.add('theme-contrast');
    localStorage.setItem(THEME_KEY, theme);

    const btnW = document.getElementById('btnThemeWhite');
    const btnC = document.getElementById('btnThemeContrast');
    const btnD = document.getElementById('btnThemeDefault');
    if (btnW) btnW.classList.toggle('active', theme === 'white');
    if (btnC) btnC.classList.toggle('active', theme === 'contrast');
    if (btnD) btnD.classList.toggle('active', theme === 'default');
  }

  function cleanTextForSpeech(raw) {
    if (!raw) return '';
    return raw
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ' ')
      .replace(/→/g, ' para ')
      .replace(/←/g, ' voltar ')
      .replace(/×/g, ' vezes ')
      .replace(/÷/g, ' dividido por ')
      .replace(/−/g, ' menos ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getBestPortugueseVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return (
      voices.find(v => v.lang && v.lang.toLowerCase().includes('pt-br')) ||
      voices.find(v => v.lang && v.lang.toLowerCase().startsWith('pt')) ||
      null
    );
  }

  window.speakText = function (text) {
    if (!('speechSynthesis' in window)) {
      alert('Seu navegador não suporta leitura em voz alta.');
      return;
    }
    const cleaned = cleanTextForSpeech(text);
    if (!cleaned) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(cleaned);
    utter.lang = 'pt-BR';
    utter.rate = 0.98;
    utter.pitch = 1.0;
    const voice = getBestPortugueseVoice();
    if (voice) utter.voice = voice;
    window.speechSynthesis.speak(utter);
  };

  window.stopSpeaking = function () {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  window.speakElement = function (selectorOrId) {
    const el = document.getElementById(selectorOrId) || document.querySelector(selectorOrId);
    if (el) {
      window.speakText(el.innerText || el.textContent);
    }
  };

  window.speakWholePage = function () {
    const parts = [];
    const h1 = document.querySelector('h1');
    if (h1) parts.push(h1.innerText);

    const obj = document.getElementById('objectiveSection');
    if (obj) parts.push(obj.innerText);

    const rules = document.getElementById('rulesSection');
    if (rules) parts.push(rules.innerText);

    const heroDesc = document.querySelector('.hero p');
    if (heroDesc && !obj) parts.push(heroDesc.innerText);

    const status = document.getElementById('statusBanner');
    if (status) parts.push('Situação atual: ' + status.innerText);

    if (parts.length === 0) {
      const main = document.querySelector('main');
      if (main) parts.push(main.innerText.slice(0, 1200));
    }
    window.speakText(parts.join('. '));
  };

  window.changeFontSize = function (delta) {
    fontPct += delta;
    applyFont();
  };

  window.setPageTheme = function (theme) {
    applyTheme(theme);
  };

  window.toggleAutoSpeak = function () {
    autoSpeak = !autoSpeak;
    localStorage.setItem(AUTO_TTS_KEY, String(autoSpeak));
    updateAutoSpeakBtn();
    if (autoSpeak) {
      window.speakText('Narração automática das jogadas ativada.');
    } else {
      window.stopSpeaking();
    }
  };

  function updateAutoSpeakBtn() {
    const btn = document.getElementById('btnAutoSpeak');
    if (btn) {
      btn.classList.toggle('active', autoSpeak);
      btn.textContent = autoSpeak ? '🗣️ Voz Auto: ON' : '🗣️ Voz Auto: OFF';
    }
  }

  window.openVLibras = function () {
    const vwBtn = document.querySelector('[vw-access-button]');
    if (vwBtn) {
      vwBtn.click();
    } else {
      window.speakText('O tradutor de Libras está carregando na lateral direita da tela.');
    }
  };

  window.openRules = function () {
    const rulesSec = document.getElementById('rulesSection');
    if (rulesSec) {
      rulesSec.scrollIntoView({ behavior: 'smooth', block: 'center' });
      rulesSec.style.outline = '3px solid #f59e0b';
      setTimeout(() => { rulesSec.style.outline = ''; }, 1800);
      window.speakElement('rulesSection');
      return;
    }
    const modal = document.getElementById('rulesModal');
    if (modal) modal.classList.add('open');
  };

  window.closeRules = function () {
    const modal = document.getElementById('rulesModal');
    if (modal) modal.classList.remove('open');
  };

  window.addEventListener('click', (e) => {
    const modal = document.getElementById('rulesModal');
    if (e.target === modal) window.closeRules();
  });

  function injectA11yBar() {
    if (document.getElementById('pipaA11yBtn')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'pipaA11yBtn';
    btn.className = 'a11y-toggle';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'pipaA11yBar');
    btn.title = 'Acessibilidade: fonte, contraste, leitura em voz alta e Libras';
    btn.innerHTML = '♿<span class="sr-only"> Acessibilidade</span>';
    btn.addEventListener('click', () => window.toggleA11yPanel());

    const bar = document.createElement('nav');
    bar.id = 'pipaA11yBar';
    bar.className = 'a11y-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Acessibilidade');
    bar.innerHTML = `
      <div class="a11y-head">
        <strong>♿ Acessibilidade</strong>
        <button type="button" class="a11y-btn" id="btnCloseA11y" aria-label="Fechar painel de acessibilidade">✕</button>
      </div>
      <div class="a11y-grid">
        <button type="button" class="a11y-btn" onclick="changeFontSize(-10)" title="Diminuir fonte">A−</button>
        <button type="button" class="a11y-btn" onclick="changeFontSize(10)" title="Aumentar fonte">A+</button>
        <button type="button" class="a11y-btn" id="btnThemeDefault" onclick="setPageTheme('default')">🎨 Padrão</button>
        <button type="button" class="a11y-btn" id="btnThemeWhite" onclick="setPageTheme('white')">⚪ Fundo branco</button>
        <button type="button" class="a11y-btn" id="btnThemeContrast" onclick="setPageTheme('contrast')">🌓 Alto contraste</button>
        <button type="button" class="a11y-btn" id="btnAutoSpeak" onclick="toggleAutoSpeak()">🗣️ Voz Auto: OFF</button>
        <button type="button" class="a11y-btn tts-btn" onclick="speakWholePage()">🔊 Ouvir página</button>
        <button type="button" class="a11y-btn tts-stop" onclick="stopSpeaking()">⏹ Parar voz</button>
        <button type="button" class="a11y-btn libras-btn" onclick="openVLibras()">🤟 Libras</button>
      </div>`;

    const actions = document.querySelector('.game-topbar .topbar-actions');
    if (actions) {
      actions.insertBefore(btn, actions.firstChild);
    } else {
      btn.classList.add('a11y-toggle-floating');
      document.body.appendChild(btn);
    }
    document.body.appendChild(bar);
    document.getElementById('btnCloseA11y').addEventListener('click', () => window.toggleA11yPanel(false));
    updateAutoSpeakBtn();
    applyTheme(currentTheme);
  }

  window.toggleA11yPanel = function (force) {
    const bar = document.getElementById('pipaA11yBar');
    const btn = document.getElementById('pipaA11yBtn');
    if (!bar) return;
    const open = typeof force === 'boolean' ? force : !bar.classList.contains('open');
    bar.classList.toggle('open', open);
    if (btn) btn.setAttribute('aria-expanded', String(open));
  };

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') window.toggleA11yPanel(false);
  });

  function observeStatusBanner() {
    const banner = document.getElementById('statusBanner');
    if (!banner) return;
    lastSpokenStatus = banner.textContent.trim();
    const obs = new MutationObserver(() => {
      const current = banner.textContent.trim();
      if (autoSpeak && current && current !== lastSpokenStatus) {
        lastSpokenStatus = current;
        window.speakText(current);
      }
    });
    obs.observe(banner, { childList: true, characterData: true, subtree: true });
  }

  document.addEventListener('DOMContentLoaded', () => {
    injectA11yBar();
    applyFont();
    applyTheme(currentTheme);
    updateAutoSpeakBtn();
    observeStatusBanner();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
    }
  });
})();