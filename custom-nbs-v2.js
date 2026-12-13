/* Nebius Frontier 2027 – ticket cards + Bizzabo checkout modal (v2) */
(function () {
  var EVENT_ID = '1062774';
  var FLOW_ID = 'dd9cd0bc-7586-4c94-abea-581f153f00cf';
  var PARAMS = 'promo=NTERDEMO100';
  var BUTTONS = ['bzxDay1Apply', 'bzxDay2Buy'];
  var TARGET = '.section-tickets';
  var HIDE_OLD_WIDGET = true;
  var FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

  var G = '#bzxGrid';
  var CSS =
    /* reset theme styles inside the cards */
    G + ', ' + G + ' *{font-family:' + FONT + ' !important;font-style:normal !important;text-transform:none !important;text-shadow:none !important;letter-spacing:normal !important;box-sizing:border-box}' +

    G + '{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;padding:40px 12px}' +
    G + ' .bzx-card{flex:1 1 0;max-width:520px;min-width:260px;display:flex;flex-direction:column;align-items:flex-start;background:#fff;border:1px solid #d6d9e6;border-radius:12px;padding:24px 28px}' +

    G + ' .bzx-pass{font-size:12px !important;line-height:1.5 !important;font-weight:500 !important;padding:2px 10px;border-radius:20px;background:#e6e3fb;color:#4b4a6b !important}' +
    G + ' .bzx-name{margin:10px 0 !important;font-size:20px !important;line-height:1.3 !important;font-weight:700 !important;color:#1b1b3a !important}' +
    G + ' .bzx-price{margin:0 0 12px !important;padding:2px 10px;border-radius:4px;background:#e3ff5c;font-size:18px !important;line-height:1.4 !important;font-weight:700 !important;color:#1b1b3a !important}' +

    G + ' .bzx-list{flex:1;align-self:stretch;margin:0 0 24px !important;padding:0 0 0 20px !important;list-style:disc outside !important}' +
    G + ' .bzx-list li{margin:0 !important;padding:0 !important;list-style:disc outside !important;font-size:16px !important;line-height:1.7 !important;font-weight:400 !important;color:#1b1b3a !important}' +
    G + ' .bzx-list li::marker{color:#1b1b3a}' +

    G + ' .bzx-btn{margin:0;padding:12px 28px;border:0;border-radius:4px;background:#1b1b3a;color:#fff !important;font-size:15px !important;line-height:1.2 !important;font-weight:600 !important;cursor:pointer}' +
    G + ' .bzx-btn:hover{background:#e3ff5c;color:#1b1b3a !important}' +

    '.bzx-modal{position:fixed;inset:0;z-index:999999;display:none;background:rgba(0,0,0,.6)}' +
    '.bzx-modal.open{display:block}' +
    '.bzx-modal iframe{width:100%;height:100%;border:0;display:block;background:transparent}' +
    'body.bzx-lock{overflow:hidden}';

  var CARDS =
    '<div class="bzx-grid" id="bzxGrid">' +
      '<div class="bzx-card">' +
        '<span class="bzx-pass">Pass 1</span>' +
        '<div class="bzx-name">Day 1: Builder Fest</div>' +
        '<span class="bzx-price">Free</span>' +
        '<ul class="bzx-list">' +
          '<li>Tech talks</li>' +
          '<li>Startup pitch stage</li>' +
          '<li>Hands-on workshop</li>' +
          '<li>Build-a-thon</li>' +
          '<li>Certifications</li>' +
          '<li>Expo reception</li>' +
          '<li>Lunch</li>' +
        '</ul>' +
        '<button type="button" id="bzxDay1Apply" class="bzx-btn">Apply for Day 1</button>' +
      '</div>' +
      '<div class="bzx-card">' +
        '<span class="bzx-pass">Pass 2</span>' +
        '<div class="bzx-name">Day 2: Technical Leaders’ Summit</div>' +
        '<span class="bzx-price">$TBC</span>' +
        '<ul class="bzx-list">' +
          '<li>Live keynote (limited seating)</li>' +
          '<li>Luminary talks</li>' +
          '<li>Panel / fireside chats</li>' +
          '<li>Theatre presentations (workloads in production)</li>' +
          '<li>Expo hall</li>' +
          '<li>Certifications</li>' +
          '<li>Celebration</li>' +
          '<li>Breakfast / lunch / snacks</li>' +
        '</ul>' +
        '<button type="button" id="bzxDay2Buy" class="bzx-btn">Get your Day 2 pass</button>' +
      '</div>' +
    '</div>';

  var modal, frame;

  function addCss() {
    var s = document.getElementById('bzxCss');
    if (!s) {
      s = document.createElement('style');
      s.id = 'bzxCss';
    }
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function flowUrl() {
    var parent = encodeURIComponent(encodeURIComponent(location.href));
    return 'https://events.bizzabo.com/flows/events/' + EVENT_ID + '/flow/' + FLOW_ID +
      '/?isWidget&parentUrl=' + parent + (PARAMS ? '&' + PARAMS : '');
  }

  function closeModal() {
    if (!modal) return;
    modal.className = 'bzx-modal';
    frame.src = 'about:blank';
    document.body.className = document.body.className.replace(/\s?bzx-lock/g, '');
  }

  function hookInsideFrame() {
    var doc;
    try { doc = frame.contentDocument; } catch (e) { doc = null; }
    if (!doc || !doc.body) return;
    doc.addEventListener('click', function (e) {
      var el = e.target;
      if (el === doc.body || el.id === '__next' || (el.parentNode && el.parentNode.id === '__next') ||
          (typeof el.className === 'string' && el.className.indexOf('registration-page-container') > -1)) {
        closeModal(); return;
      }
      while (el && el !== doc) {
        if (el.getAttribute && el.getAttribute('aria-label') === 'Close') { closeModal(); return; }
        el = el.parentNode;
      }
    }, true);
    doc.addEventListener('keydown', function (e) { if (e.keyCode === 27) closeModal(); });
  }

  function openModal() {
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'bzx-modal';
      modal.innerHTML = '<iframe allow="payment" allowtransparency="true" title="Registration"></iframe>';
      document.body.appendChild(modal);
      frame = modal.firstChild;
      frame.addEventListener('load', hookInsideFrame);
      document.addEventListener('keydown', function (e) { if (e.keyCode === 27) closeModal(); });
      window.addEventListener('message', function (e) {
        if (e.origin !== 'https://events.bizzabo.com') return;
        var d = e.data;
        if (d && d.type === 'bzsdk.analytics.gtmData' && d.payload && d.payload.dataLayerObject) {
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push(d.payload.dataLayerObject);
        }
      });
    }
    frame.src = flowUrl();
    modal.className = 'bzx-modal open';
    if (document.body.className.indexOf('bzx-lock') === -1) document.body.className += ' bzx-lock';
  }

  document.addEventListener('click', function (e) {
    var el = e.target;
    while (el && el !== document) {
      if (el.id && BUTTONS.indexOf(el.id) > -1) { e.preventDefault(); openModal(); return; }
      el = el.parentNode;
    }
  }, true);

  function ensureCards() {
    var target = document.querySelector(TARGET);
    if (!target) return;
    if (HIDE_OLD_WIDGET) {
      var old = target.querySelector('.bz-widget-tickets-inline');
      if (old) old.style.display = 'none';
    }
    if (document.getElementById('bzxGrid')) return;
    var wrap = document.createElement('div');
    wrap.innerHTML = CARDS;
    target.appendChild(wrap.firstChild);
  }

  function init() {
    addCss();
    ensureCards();
    new MutationObserver(ensureCards).observe(document.body, { childList: true, subtree: true });
    setTimeout(addCss, 2000);
  }

  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
})();
