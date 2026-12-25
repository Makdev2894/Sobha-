/*
 * Scripted lead chat for real-estate landing pages. Optional add-on; see references/chatbot.md.
 * No dependencies, no AI, no server of its own. Buttons only: topic -> (answer) -> buying timeline
 * -> name + mobile -> lead -> thank you. Posts to the page's existing lead endpoint.
 *
 * Use: set window.LPCHAT = {...} then load this file (end of <body>). Nothing here needs editing.
 */
(function () {
  'use strict';
  var C = window.LPCHAT;
  if (!C || !C.project || !C.topics || !C.topics.length) { console.warn('[chat] window.LPCHAT needs project and topics'); return; }
  if (!C.endpoint && !C.submit) { console.warn('[chat] no endpoint or submit(): chat not started, it would lose leads'); return; }
  if (document.getElementById('lpc-root')) return;

  var loadedAt = Date.now();
  var AUTO_MS = C.autoOpenMs === undefined ? 15000 : C.autoOpenMs;
  var CONSENT = C.consent || 'By submitting, you agree to be contacted by our team.';
  var CONSENT_VERSION = C.consentVersion || 'notice-v2';
  var TIMELINES = C.timelines || ['Within 30 days', '1 to 3 months', '3 to 6 months', 'Just exploring'];
  var UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
  var t = C.theme || {};

  // ---------- storage, tracking, attribution ----------
  function get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* unavailable */ } }
  function track(name, params) {
    try {
      var p = Object.assign({ project: C.project }, params || {});
      (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: name }, p));
      if (typeof window.gtag === 'function') window.gtag('event', name, p);
    } catch (e) { /* measurement must never break the page */ }
  }
  function clean(v) { return String(v || '').trim().replace(/[^A-Za-z0-9._-]/g, '').slice(0, 200); }
  function attribution() {
    if (C.attribution) return C.attribution();
    var q = new URLSearchParams(location.search), out = {}, saved = {};
    try { saved = JSON.parse(get('lpc_attr') || '{}'); } catch (e) { /* ignore */ }
    UTM.forEach(function (k) { out[k] = q.get(k) || saved[k] || ''; });
    var cookie = '';
    try { var m = document.cookie.match(/(?:^|;\s*)gclid=([^;]*)/); if (m) cookie = decodeURIComponent(m[1]); } catch (e) { /* ignore */ }
    out.gclid = clean(q.get('gclid') || cookie || saved.gclid);
    return out;
  }
  if (!C.attribution) set('lpc_attr', JSON.stringify(attribution()));   // survive in-site navigation

  // ---------- delivery ----------
  // Default delivery matches the skill's page template: a no-cors POST to Apps Script. The reply is
  // unreadable, so "sent" means the request left the browser (gotchas.md section 8).
  function send(lead) {
    if (C.submit) return Promise.resolve(C.submit(lead));
    return fetch(C.endpoint, { method: 'POST', mode: 'no-cors', body: JSON.stringify(lead) })
      .then(function () { return true; }, function () { return false; });
  }
  // Same sessionStorage keys as the page template, so a visit counts once and its popup does not re-ask.
  function converted(lead) {
    set('lead_captured', '1');
    if (C.submit && !C.trackConversions) return;   // a custom submit() usually fires its own
    track('generate_lead', { intent: lead.intent, form: 'chat' });
    if (C.adsSendTo && typeof window.gtag === 'function' && get('lead_ads_conversion_sent') !== '1') {
      window.gtag('event', 'conversion', { send_to: C.adsSendTo });
      set('lead_ads_conversion_sent', '1');
    }
  }

  // ---------- markup ----------
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var wa = C.whatsapp ? 'https://wa.me/' + String(C.whatsapp).replace(/\D/g, '') + '?text=' + encodeURIComponent('Hi, I would like details about ' + C.project + '.') : '';
  var waHtml = function (label) { return wa ? '<a data-wa href="' + esc(wa) + '" target="_blank" rel="noopener">' + label + '</a>' : ''; };

  var D = t.dark || '#17211d', A = t.accent || '#c6a35b', OA = t.onAccent || '#17211d';
  var css =
    '#lpc-root{--lpc-b:' + (C.bottom || '1.25rem') + ';--lpc-bm:' + (C.bottomMobile || '1rem') + ';font-family:' + (t.font || 'inherit') + ';line-height:1.5;text-align:left}' +
    '#lpc-root *{box-sizing:border-box;margin:0;padding:0;font-family:inherit;letter-spacing:normal;text-transform:none}' +
    '#lpc-root [hidden]{display:none!important}' +
    '#lpc-root button,#lpc-root a{cursor:pointer;text-decoration:none;font:inherit;width:auto;height:auto;min-width:0;line-height:1.3}' +
    '#lpc-root .lpc-launch{position:fixed;z-index:2000;right:1.25rem;bottom:var(--lpc-b);width:3.5rem;height:3.5rem;border:0;border-radius:50%;background:' + A + ';color:' + OA + ';display:grid;place-items:center;box-shadow:0 12px 30px #0006}' +
    '#lpc-root .lpc-launch svg{width:1.6rem;height:1.6rem;fill:currentColor}' +
    '#lpc-root .lpc-panel{position:fixed;z-index:2000;right:1.25rem;bottom:var(--lpc-b);width:22rem;max-height:min(34rem,calc(100dvh - 6rem));display:flex;flex-direction:column;overflow:hidden;background:#fff;color:#17211d;border:1px solid #0000001f;border-radius:1rem;box-shadow:0 24px 60px -15px #0009;font-size:15px}' +
    '#lpc-root .lpc-head{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.55rem .6rem .55rem 1rem;background:' + D + ';color:#fff}' +
    '#lpc-root .lpc-head strong{display:block;font-weight:600;color:#fff}#lpc-root .lpc-head span{display:block;font-size:12px;opacity:.7}' +
    '#lpc-root .lpc-x{flex:none;width:2.75rem;height:2.75rem;border:0;background:none;color:#fff;font-size:26px;line-height:1}' +
    '#lpc-root .lpc-body{overflow-y:auto;overscroll-behavior:contain;padding:.85rem 1rem 1rem;display:grid;gap:.75rem;align-content:start}' +
    '#lpc-root .lpc-log{display:grid;gap:.45rem;justify-items:start}' +
    '#lpc-root .lpc-bot,#lpc-root .lpc-user{max-width:88%;padding:.5rem .75rem;border-radius:.85rem;overflow-wrap:anywhere}' +
    '#lpc-root .lpc-bot{background:#f0f0ec;border-bottom-left-radius:.2rem}#lpc-root .lpc-user{justify-self:end;background:' + D + ';color:#fff;border-bottom-right-radius:.2rem}' +
    '#lpc-root .lpc-small{font-size:13px;color:#555}' +
    '#lpc-root .lpc-opts{display:flex;flex-wrap:wrap;gap:.45rem}' +
    '#lpc-root .lpc-opts button,#lpc-root .lpc-opts a{display:inline-flex;align-items:center;min-height:2.6rem;padding:0 .95rem;font-size:14px;font-weight:600;background:#fff;color:#17211d;border:1px solid #00000040;border-radius:999px}' +
    '#lpc-root .lpc-opts .lpc-primary,#lpc-root .lpc-submit{background:' + D + ';border-color:' + D + ';color:#fff}' +
    '#lpc-root form{display:grid;gap:.55rem}' +
    '#lpc-root input{width:100%;height:2.9rem;min-height:2.9rem;padding:.6rem .85rem;font-size:16px;color:#17211d;background:#fff;border:1px solid #00000055;border-radius:.55rem}' +
    '#lpc-root .lpc-tel{display:flex}#lpc-root .lpc-tel b{display:grid;place-items:center;padding:0 .75rem;font-weight:500;background:#f0f0ec;border:1px solid #00000055;border-right:0;border-radius:.55rem 0 0 .55rem}#lpc-root .lpc-tel input{border-radius:0 .55rem .55rem 0}' +
    '#lpc-root .lpc-err{font-size:13px;color:#b3261e}#lpc-root .lpc-err:empty{display:none}' +
    // visibility:hidden, not just off-screen: autofill must never fill the honeypot.
    '#lpc-root .lpc-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden;visibility:hidden}' +
    '#lpc-root .lpc-submit{min-height:3rem;border:0;border-radius:999px;font-weight:600}#lpc-root .lpc-submit:disabled{opacity:.55}' +
    '#lpc-root .lpc-note{font-size:12px;color:#555}#lpc-root .lpc-note a{text-decoration:underline;color:inherit}' +
    '#lpc-root .lpc-restart{justify-self:start;background:none;border:0;font-size:13px;color:#555;text-decoration:underline}' +
    '@media (max-width:767px){' +
      '#lpc-root.lpc-clear .lpc-launch{display:none}' +
      '#lpc-root .lpc-launch{right:.75rem;bottom:calc(var(--lpc-bm) + env(safe-area-inset-bottom));width:3.1rem;height:3.1rem}' +
      '#lpc-root .lpc-panel{left:.5rem;right:.5rem;width:auto;bottom:calc(var(--lpc-bm) + env(safe-area-inset-bottom));max-height:60dvh}}';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var root = document.createElement('div');
  root.id = 'lpc-root';
  root.innerHTML =
    '<button type="button" class="lpc-launch" aria-label="Open chat" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg></button>' +
    '<section class="lpc-panel" role="dialog" aria-labelledby="lpc-title" hidden>' +
      '<div class="lpc-head"><p><strong id="lpc-title">' + esc(C.project) + ' assistant</strong><span>Automated</span></p><button type="button" class="lpc-x" aria-label="Close chat">&times;</button></div>' +
      '<div class="lpc-body"><div class="lpc-log" aria-live="polite"></div>' +
        '<div class="lpc-opts" data-step="topic">' + C.topics.map(function (x, i) { return '<button type="button" data-topic="' + i + '">' + esc(x.label) + '</button>'; }).join('') + waHtml('Ask on WhatsApp') + '</div>' +
        '<div class="lpc-opts" data-step="offer"><button type="button" class="lpc-primary" data-yes>Yes, send me the details</button><button type="button" data-restart>Ask something else</button></div>' +
        '<div class="lpc-opts" data-step="timeline">' + TIMELINES.map(function (x) { return '<button type="button" data-time="' + esc(x) + '">' + esc(x) + '</button>'; }).join('') + '</div>' +
        '<form data-step="contact" novalidate>' +
          '<input name="name" type="text" autocomplete="name" maxlength="60" placeholder="Full name" aria-label="Full name">' +
          '<div class="lpc-tel"><b>+91</b><input name="mobile" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="10" placeholder="Mobile number" aria-label="Mobile number"></div>' +
          '<div class="lpc-hp" aria-hidden="true"><label>Leave this empty<input name="hp_x" type="text" tabindex="-1" autocomplete="off"></label></div>' +
          '<p class="lpc-err" role="alert"></p>' +
          '<button type="submit" class="lpc-submit">Send</button>' +
          '<p class="lpc-note">' + esc(CONSENT) + (C.privacyUrl ? ' <a href="' + esc(C.privacyUrl) + '" target="_blank" rel="noopener">Privacy policy</a>' : '') + '</p>' +
          (C.disclosure ? '<p class="lpc-note">' + esc(C.disclosure) + '</p>' : '') +
        '</form>' +
        '<div class="lpc-opts" data-step="done"><a class="lpc-primary" data-file href="#">Download</a>' + waHtml('Chat on WhatsApp') + '<button type="button" data-restart>Ask something else</button></div>' +
        '<button type="button" class="lpc-restart" data-restart>Start over</button>' +
      '</div></section>';
  document.body.appendChild(root);

  function q(s) { return root.querySelector(s); }
  function all(s) { return root.querySelectorAll(s); }
  var panel = q('.lpc-panel'), launch = q('.lpc-launch'), body = q('.lpc-body'), log = q('.lpc-log');
  var form = q('form'), err = q('.lpc-err'), submit = q('.lpc-submit'), file = q('[data-file]'), restart = q('.lpc-restart');
  var topic = null, timeline = '', delivered = {};
  var LABELS = { pricing: 'Send me the price sheet', floorplan: 'Unlock floor plans', brochure: 'Get the brochure', 'site-visit': 'Request a site visit', enquiry: 'Request a call back' };

  function say(who, text, small) {
    var p = document.createElement('p');
    p.className = 'lpc-' + who + (small ? ' lpc-small' : '');
    p.textContent = text;
    log.appendChild(p);
  }
  function show(step) {
    all('[data-step]').forEach(function (el) { el.hidden = el.getAttribute('data-step') !== step; });
    restart.hidden = step !== 'timeline' && step !== 'contact';
    // Newest exchange from its start; at the contact step the prompt goes to the top.
    requestAnimationFrame(function () {
      var marks = log.querySelectorAll(step === 'contact' ? '.lpc-bot' : '.lpc-user');
      var m = marks[marks.length - 1];
      body.scrollTop = m ? m.getBoundingClientRect().top - body.getBoundingClientRect().top + body.scrollTop - 8 : 0;
    });
  }
  function reset() {
    log.innerHTML = ''; timeline = ''; topic = null;
    say('bot', C.greeting || 'Hi, what would you like to know about ' + C.project + '?');
    show('topic');
  }
  function done(message) {
    say('bot', message);
    file.hidden = !(topic && topic.file);
    if (topic && topic.file) { file.href = topic.file; file.setAttribute('download', ''); file.textContent = topic.fileLabel || 'Download'; }
    show('done');
  }
  function askContact() {
    say('bot', 'Please share your name and mobile number.');
    submit.textContent = topic.button || LABELS[topic.intent] || 'Send';
    err.textContent = ''; form.reset(); show('contact');
  }
  function askTimeline() {
    if (!TIMELINES.length) return askContact();
    say('bot', 'When are you planning to buy?');
    show('timeline');
  }

  all('[data-topic]').forEach(function (b) {
    b.addEventListener('click', function () {
      topic = C.topics[+b.getAttribute('data-topic')];
      track('chat_choice', { choice: topic.label });
      say('user', topic.label);
      if (topic.answer && topic.answer.length) {
        [].concat(topic.answer).forEach(function (line, i) { say('bot', line, i > 0); });
        say('bot', 'Shall I send you the details?');
        show('offer');
      } else askTimeline();
    });
  });
  q('[data-yes]').addEventListener('click', function () { say('user', 'Yes, send me the details'); askTimeline(); });
  all('[data-time]').forEach(function (b) {
    b.addEventListener('click', function () {
      timeline = b.getAttribute('data-time');
      track('chat_choice', { choice: timeline });
      say('user', timeline);
      askContact();
    });
  });
  all('[data-restart]').forEach(function (b) { b.addEventListener('click', reset); });
  all('[data-wa]').forEach(function (a) { a.addEventListener('click', function () { track('whatsapp_click', { from: 'chat' }); }); });
  file.addEventListener('click', function () { track('brochure_download', { via: 'chat' }); });
  form.elements.mobile.addEventListener('input', function () { this.value = this.value.replace(/\D/g, '').slice(0, 10); });

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (submit.disabled) return;
    var name = form.elements.name.value.trim(), mobile = form.elements.mobile.value.trim();
    if (name.length < 2) { err.textContent = 'Please enter your name.'; return; }
    if (!/^[6-9]\d{9}$/.test(mobile)) { err.textContent = 'Enter a valid 10 digit mobile number.'; return; }
    err.textContent = '';
    var bot = form.elements.hp_x.value ? 'honeypot' : Date.now() - loadedAt < 2500 ? 'too-fast' : '';
    if (bot) { track('lead_blocked', { form: 'chat', reason: bot }); done('Thank you. We will be in touch shortly.'); return; }

    var lead = Object.assign({
      name: name, mobile: mobile, email: '', intent: topic.intent, timeline: timeline, form: 'chat',
      project: C.projectSlug || C.project, projectName: C.project, page: location.pathname, referrer: document.referrer,
      consentText: CONSENT_VERSION, timestamp: new Date().toISOString()
    }, attribution());
    var label = submit.textContent;
    submit.disabled = true; submit.textContent = 'Sending...';
    var fail = function () {
      submit.disabled = false; submit.textContent = label;
      err.textContent = 'Could not send just now. Please try again' + (wa ? ' or use WhatsApp below.' : '.');
      if (wa && !err.querySelector('a')) err.insertAdjacentHTML('beforeend', ' ' + waHtml('Open WhatsApp'));
    };
    // A retry (for example after closing the code popup) must not send or count the same request twice.
    var key = mobile + ':' + topic.intent, already = delivered[key];
    (already ? Promise.resolve(true) : send(lead)).then(function (ok) {
      if (!ok) return fail();
      if (!already) { delivered[key] = true; converted(lead); }
      // Optional gate (for example an SMS code) for downloads: the lead is already captured.
      var gate = C.verify && (topic.intent === 'brochure' || topic.intent === 'floorplan') ? C.verify(lead) : true;
      return Promise.resolve(gate).then(function (passed) {
        submit.disabled = false; submit.textContent = label;
        if (!passed) { err.textContent = 'We have your details. Press "' + label + '" again to verify your number.'; return; }
        if (C.onLead) C.onLead(lead);
        done(topic.done || (topic.file ? 'Thank you. Your download is ready.' : topic.intent === 'site-visit' ? 'Thank you. We will call you to fix a visit.' : 'Thank you. We will be in touch shortly.'));
      });
    }).catch(fail);
  });

  // ---------- opening and closing ----------
  function open(how) { panel.hidden = false; launch.hidden = true; set('lpc_seen', '1'); track('chat_open', { how: how }); }
  function close() { if (panel.hidden) return; panel.hidden = true; launch.hidden = false; track('chat_close'); }
  launch.addEventListener('click', function () { open('tap'); });
  q('.lpc-x').addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  document.addEventListener('click', function (e) {   // an on-page jump link or popup button needs the screen back
    if (!root.contains(e.target) && e.target.closest && e.target.closest('a[href^="#"], [onclick*="openModal"]')) close();
  });

  var reveal = function () { if (panel.hidden) launch.hidden = false; window.removeEventListener('scroll', reveal); };
  window.addEventListener('scroll', reveal, { passive: true });
  setTimeout(reveal, 8000);

  // Phones: hide the round button while a form's button or consent line is on screen.
  var avoid = C.avoid === undefined ? '#heroForm button[type="submit"]' : C.avoid;
  if (avoid && 'IntersectionObserver' in window) {
    var seen = new Set();
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
      root.classList.toggle('lpc-clear', seen.size > 0);
    });
    document.querySelectorAll(avoid).forEach(function (el) { io.observe(el); });
  }

  // Never interrupt someone filling a form, reading a popup or menu, or who has already enquired.
  var BLOCKERS = C.blockers || 'dialog[open], #leadModal.active';
  function busy() {
    var a = document.activeElement;
    return document.hidden
      || document.body.style.overflow === 'hidden'
      || !!document.querySelector(BLOCKERS)
      || !!(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))
      || Array.prototype.some.call(document.querySelectorAll('input[type="text"], input[type="tel"]'), function (i) { return !root.contains(i) && i.value; });
  }
  function autoOpen() {
    if (get('lpc_seen') || get('lead_captured') || (C.hasEnquired && C.hasEnquired())) return;
    if (busy()) { setTimeout(autoOpen, 5000); return; }
    open('auto');
  }
  reset();
  if (AUTO_MS) setTimeout(autoOpen, AUTO_MS);
})();
