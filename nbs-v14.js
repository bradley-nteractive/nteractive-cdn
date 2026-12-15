/* Nebius Frontier 2027 – ticket cards + Bizzabo checkout modal (v14) */
(function () {
  var EVENT_ID = '1062774';
  var TARGET = '.section-tickets';
  var HIDE_OLD_WIDGET = true;
  var PRICE_WAS = '$899';
  var PRICE_NOW = '$499';
  var FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

  /* button id -> Bizzabo flow + url params */
  var FLOWS = {
    bzxBuildOnly: { flow: '3b67622b-ed50-4f10-aa0b-7ff29f7e9284', params: '' },                  /* BC: Build only */
    bzxConfOnly:  { flow: 'dd9cd0bc-7586-4c94-abea-581f153f00cf', params: 'promo=NTERDEMO100' }, /* BC: Conference EB only */
    bzxConfBuild: { flow: 'f673ea64-8aa9-4ebb-9b34-0c3c0b6a6b2b', params: 'promo=NTERDEMO100' }  /* BC: Conference EB + Build */
  };

  var G = '#bzxGrid';
  var CSS =
    G + ', ' + G + ' *{font-family:' + FONT + ' !important;font-style:normal !important;text-transform:none !important;text-shadow:none !important;letter-spacing:normal !important;box-sizing:border-box}' +

    G + '{display:flex;gap:16px;justify-content:center;align-items:stretch;flex-wrap:wrap;padding:40px 12px}' +
    G + ' .bzx-card{flex:1 1 0;max-width:400px;min-width:260px;display:flex;flex-direction:column;align-items:flex-start;background:#fff;border:1px solid #d6d9e6;border-radius:12px;padding:24px 28px}' +

    G + ' .bzx-pass{font-size:12px !important;line-height:1.5 !important;font-weight:500 !important;padding:2px 10px;border-radius:20px;background:#e6e3fb;color:#4b4a6b !important}' +
    G + ' .bzx-name{margin:0 0 10px !important;font-size:20px !important;line-height:1.3 !important;font-weight:700 !important;color:#1b1b3a !important}' +
    G + ' .bzx-pricing{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:0 0 12px}' +
    G + ' .bzx-price{padding:2px 10px;border-radius:4px;background:#e3ff5c;font-size:18px !important;line-height:1.4 !important;font-weight:700 !important;color:#1b1b3a !important}' +
    G + ' .bzx-was{font-size:16px !important;line-height:1.4 !important;font-weight:500 !important;color:#8a8ca3 !important;text-decoration:line-through !important}' +
    G + ' .bzx-eb{font-size:12px !important;line-height:1.5 !important;font-weight:600 !important;padding:2px 8px;border-radius:20px;background:#1b1b3a;color:#e3ff5c !important}' +
    G + ' .bzx-sub{margin:8px 0 4px !important;font-size:13px !important;line-height:1.4 !important;font-weight:700 !important;color:#4b4a6b !important}' +

    G + ' .bzx-note{align-self:stretch;margin:4px 0 8px !important;padding:8px 10px;border-radius:6px;background:#f7ffd1;font-size:12px !important;line-height:1.4 !important;color:#1b1b3a !important}' +
    G + ' .bzx-note strong{font-weight:700 !important}' +
    G + ' .bzx-list{align-self:stretch;margin:0 0 16px !important;padding:0 0 0 20px !important;list-style:disc outside !important}' +
    G + ' .bzx-list li{margin:0 !important;padding:0 !important;list-style:disc outside !important;font-size:16px !important;line-height:1.7 !important;font-weight:400 !important;color:#1b1b3a !important}' +
    G + ' .bzx-list strong{font-weight:700 !important}' +
    G + ' .bzx-list li::marker{color:#1b1b3a}' +
    G + ' .bzx-spacer{flex:1}' +

    G + ' .bzx-btn{margin:8px 0 0;padding:12px 28px;border:0;border-radius:4px;background:#1b1b3a;color:#fff !important;font-size:15px !important;line-height:1.2 !important;font-weight:600 !important;cursor:pointer}' +
    G + ' .bzx-btn:hover{background:#e3ff5c;color:#1b1b3a !important}' +

    '@media(max-width:900px){' + G + '{flex-direction:column;align-items:center;padding:24px 12px}' + G + ' .bzx-card{flex:none;width:100%;max-width:520px;min-width:0}' + G + ' .bzx-btn{align-self:stretch;text-align:center}}' +
    '.bzx-modal{position:fixed;inset:0;z-index:999999;display:none;background:rgba(0,0,0,.6)}' +
    '.bzx-modal.open{display:block}' +
    '.bzx-modal iframe{width:100%;height:100%;border:0;display:block;background:transparent}' +
    'body.bzx-lock{overflow:hidden}';

  var DAY1 =
    '<li>Tech talks</li>' +
    '<li>Startup pitch stage</li>' +
    '<li>Hands-on workshop</li>' +
    '<li>Build-a-thon</li>' +
    '<li>Certifications</li>' +
    '<li>Expo reception</li>' +
    '<li>Lunch</li>';

  var DAY2 =
    '<li>Live keynote (limited seating)</li>' +
    '<li>Luminary talks</li>' +
    '<li>Panel / fireside chats</li>' +
    '<li>Theatre presentations (workloads in production)</li>' +
    '<li>Expo hall</li>' +
    '<li>Certifications</li>' +
    '<li>Celebration</li>' +
    '<li>Breakfast / lunch / snacks</li>';

  var PRICING =
    '<div class="bzx-pricing">' +
      '<span class="bzx-was">' + PRICE_WAS + '</span>' +
      '<span class="bzx-price">' + PRICE_NOW + '</span>' +
      '<span class="bzx-eb">Early bird</span>' +
    '</div>';

  var CARDS =
    '<div class="bzx-grid" id="bzxGrid">' +

      /* 1. Builder Fest only */
      '<div class="bzx-card">' +
        '<div class="bzx-name">Builder Fest Pass</div>' +
        '<div class="bzx-pricing"><span class="bzx-price">Free</span></div>' +
        '<div class="bzx-sub">Day 1: Builder Fest</div>' +
        '<ul class="bzx-list">' + DAY1 + '</ul>' +
        '<div class="bzx-spacer"></div>' +
        '<div class="bzx-note"><strong>Builder Fest places are by application.</strong> Once approved, you’ll receive your pass for event access.</div>' +
        '<button type="button" id="bzxBuildOnly" class="bzx-btn">Apply for Builder Fest</button>' +
      '</div>' +

      /* 2. Conference only */
      '<div class="bzx-card">' +
        '<div class="bzx-name">Early Bird Conference Pass</div>' +
        PRICING +
        '<div class="bzx-sub">Day 2: Technical Leaders’ Summit</div>' +
        '<ul class="bzx-list">' + DAY2 + '</ul>' +
        '<div class="bzx-spacer"></div>' +
        '<button type="button" id="bzxConfOnly" class="bzx-btn">Get your conference pass</button>' +
      '</div>' +

      /* 3. Conference + Builder Fest */
      '<div class="bzx-card">' +
        '<div class="bzx-name">Early Bird Conference Pass + Build Fest</div>' +
        PRICING +
        '<div class="bzx-sub">Technical Leaders’ Summit + Builder Fest</div>' +
        '<ul class="bzx-list"><li><strong>Full access to the Technical Leaders’ Summit</strong></li>' + DAY1 + '</ul>' +
        '<div class="bzx-spacer"></div>' +
        '<div class="bzx-note"><strong>Builder Fest places are by application.</strong> Once approved, you’ll receive an additional pass for event access.</div>' +
        '<button type="button" id="bzxConfBuild" class="bzx-btn">Get conference + Build Fest</button>' +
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

  function flowUrl(cfg) {
    var parent = encodeURIComponent(encodeURIComponent(location.href));
    return 'https://events.bizzabo.com/flows/events/' + EVENT_ID + '/flow/' + cfg.flow +
      '/?isWidget&parentUrl=' + parent + (cfg.params ? '&' + cfg.params : '');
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

  function openModal(cfg) {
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
    frame.src = flowUrl(cfg);
    modal.className = 'bzx-modal open';
    if (document.body.className.indexOf('bzx-lock') === -1) document.body.className += ' bzx-lock';
  }

  document.addEventListener('click', function (e) {
    var el = e.target;
    while (el && el !== document) {
      if (el.id && FLOWS[el.id]) { e.preventDefault(); openModal(FLOWS[el.id]); return; }
      el = el.parentNode;
    }
  }, true);

  function ensureCards() {
    var target = document.querySelector(TARGET);
    if (!target) return;
    if (HIDE_OLD_WIDGET) {
      var olds = target.querySelectorAll('.bz-widget-tickets-inline');
      for (var i = 0; i < olds.length; i++) olds[i].style.display = 'none';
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
