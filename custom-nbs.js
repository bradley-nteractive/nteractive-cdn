/* Nebius Frontier 2027 – ticket cards + Bizzabo checkout modal */
(function () {
  var EVENT_ID = '1062774';
  var FLOW_ID = 'dd9cd0bc-7586-4c94-abea-581f153f00cf';
  var PARAMS = 'promo=NTERDEMO100';
  var BUTTONS = ['bzxDay1Apply', 'bzxDay2Buy'];
  var TARGET = '.section-tickets';
  var HIDE_OLD_WIDGET = true;

  var CSS =
    '.bzx-grid{display:flex;gap:32px;justify-content:center;flex-wrap:wrap;padding:56px 16px;background:#e3e6fc}' +
    '.bzx-card{flex:1 1 0;max-width:560px;min-width:280px;display:flex;flex-direction:column;background:#fff;border-radius:32px;color:#13293d}' +
    '.bzx-top{border-radius:32px;padding:40px 36px;min-height:260px;display:flex;flex-direction:column;justify-content:flex-end;gap:14px}' +
    '.bzx-d1 .bzx-top{background:#c9c7fb}' +
    '.bzx-d2 .bzx-top{background:#05080a;color:#fff}' +
    '.bzx-pass{align-self:flex-start;font-size:14px;font-weight:700;letter-spacing:.04em;padding:4px 10px;border-radius:6px;background:#e6fc6b;color:#13293d}' +
    '.bzx-name{margin:0;font-size:34px;font-weight:700;line-height:1.1;letter-spacing:-.02em}' +
    '.bzx-d1 .bzx-name span{background:#e6fc6b;padding:0 6px;-webkit-box-decoration-break:clone;box-decoration-break:clone}' +
    '.bzx-body{flex:1;display:flex;flex-direction:column;padding:32px 40px 40px}' +
    '.bzx-price{margin:0 0 20px;font-size:56px;font-weight:700;line-height:1;letter-spacing:-.03em}' +
    '.bzx-body ul{flex:1;margin:0 0 32px;padding-left:20px;font-size:18px;line-height:1.7}' +
    '.bzx-btn{align-self:flex-start;padding:16px 32px;border:0;border-radius:999px;background:#13293d;color:#fff;font:inherit;font-size:16px;font-weight:600;cursor:pointer}' +
    '.bzx-btn:hover{background:#e6fc6b;color:#13293d}' +
    '.bzx-modal{position:fixed;inset:0;z-index:999999;display:none;background:rgba(0,0,0,.6)}' +
    '.bzx-modal.open{display:block}' +
    '.bzx-modal iframe{width:100%;height:100%;border:0;display:block;background:transparent}' +
    'body.bzx-lock{overflow:hidden}';

  var CARDS =
    '<div class="bzx-grid" id="bzxGrid">' +
      '<div class="bzx-card bzx-d1">' +
        '<div class="bzx-top">' +
          '<span class="bzx-pass">PASS 1</span>' +
          '<h3 class="bzx-name"><span>Day 1: Builder Fest</span></h3>' +
        '</div>' +
        '<div class="bzx-body">' +
          '<p class="bzx-price">Free</p>' +
          '<ul>' +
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
      '</div>' +
      '<div class="bzx-card bzx-d2">' +
        '<div class="bzx-top">' +
          '<span class="bzx-pass">PASS 2</span>' +
          '<h3 class="bzx-name">Day 2: Technical Leaders\' Summit</h3>' +
        '</div>' +
        '<div class="bzx-body">' +
          '<p class="bzx-price">$TBC</p>' +
          '<ul>' +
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
      '</div>' +
    '</div>';

  var modal, frame;

  function addCss() {
    if (document.getElementById('bzxCss')) return;
    var s = document.createElement('style');
    s.id = 'bzxCss';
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
  }

  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
})();
