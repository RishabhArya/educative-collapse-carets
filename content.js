function clickCaretsOnce() {
    console.log('[Educative Caret Collapser] content.js loaded');
    const sidebar =
      document.querySelector('[class*="lesson"], [class*="sidebar"], [class*="curriculum"]') ||
      document.body;
  
    const candidates = Array.from(sidebar.querySelectorAll('*')).filter((el) => {
      if (typeof el.click !== 'function') return false;
  
      const tag = el.tagName.toLowerCase();
      const cls = (el.className || '').toString().toLowerCase();
      const rect = el.getBoundingClientRect();
  
      const small = rect.width <= 32 && rect.height <= 32;
      const looksLikeCaret =
        cls.includes('chevron') ||
        cls.includes('caret') ||
        cls.includes('toggle') ||
        cls.includes('collapse') ||
        cls.includes('expand');
  
      return small && (looksLikeCaret || tag === 'button' || tag === 'span' || tag === 'svg');
    });
  
    candidates.forEach((el) => el.click());
    console.log('[Educative Caret Collapser] clicked carets:', candidates.length);
  }
  
  // Optional: auto-run once after load
  window.addEventListener('load', () => {
    setTimeout(clickCaretsOnce, 1000);
  });
  
  // Respond to toolbar icon click
  chrome.runtime.onMessage.addListener((msg) => {
    if (msg && msg.type === 'collapse-carets') {
      clickCaretsOnce();
    }
  });
  