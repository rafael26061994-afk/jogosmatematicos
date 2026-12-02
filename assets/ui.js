(function () {
  const FONT_KEY = 'pipa6_font_pct';
  const THEME_KEY = 'pipa6_theme_mode';
  const AUTO_TTS_KEY = 'pipa6_auto_tts';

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
    if (btnW) btnW.classList.toggle('active', theme === 'white');
    if (btnC) btnC.classList.toggle('active', theme === 'contrast');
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

    const heroP = document.querySelector('.hero p');
    if (heroP) parts.push(heroP.innerText);

    const mathBox = document.querySelector('.math-box');
    if (mathBox) parts.push(mathBox.innerText);

    const howtoBox = document.getElementById('howToPlayInline');
    if (howtoBox) parts.push(howtoBox.innerText);

    const status = document.getElementById('statusBanner');
    if (status) parts.push('Status atual: ' + status.innerText);

    if (parts.length <= 1) {
      const main = document.querySelector('main');
      if (main) parts.push(main.innerText.slice(0, 1400));
    }
    window.speakText(parts.join('. '));
  };

  window.changeFontSize = function (delta) {
    fontPct += delta;
    applyFont();
  };

  window.toggleThemeMode = function (mode) {
    applyTheme(currentTheme === mode ? 'default' : mode);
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
      window.speakText('O tradutor de Libras está disponível no ícone azul na lateral direita da tela.');
    }
  };

  window.openRules = function () {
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