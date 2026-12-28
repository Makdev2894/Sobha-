// ─────────────────────────────────────────────────────────────
// Sobha Bengaluru — Landing Page Script
//
// SETUP: After deploying your Google Apps Script web app, paste
// the URL below to enable lead capture.
// ─────────────────────────────────────────────────────────────
var SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbybSQmQfpiVF0nZHQgDBbkRA5h65nwVNiEoFmWdpbJKtI6jOyQEt_RRK8dLRJ-zTaVj/exec';

// ── DOM References ────────────────────────────────────────────
var heroForm      = document.getElementById('heroLeadForm');
var ctaForm       = document.getElementById('ctaLeadForm');
var navbar        = document.querySelector('.navbar');
var hamburger     = document.querySelector('.hamburger');
var mobileNav     = document.querySelector('.mobile-nav');

// ── Projects ──────────────────────────────────────────────────
// Names must match the PROJECTS list in the Apps Script backend.
var DEFAULT_PROJECT = 'Sobha One World';
var PROJECTS = ['Sobha One World', 'Sobha ParqCity', 'Sobha Aurelia'];
// Empty on the main Sobha page, where the visitor picks the project
var pageProject = PROJECTS.indexOf(document.body.dataset.project) !== -1 ? document.body.dataset.project : '';

// ── Chat ──────────────────────────────────────────────────────
// chatbot.js draws the chat from window.LPCHAT. It opens by itself after 5 seconds, once per session on each page.
// Keep these answers in step with the facts on each page.
var AGENT_LINE = 'Propterra Advisors, authorised marketing partner. K-RERA agent PRM/KA/RERA/1251/309/AG/260428/007167. ';
var CHATS = {
    'Sobha One World': {
        project: 'Sobha One World',
        disclosure: AGENT_LINE + 'Project RERA PRM/KA/RERA/1250/304/PR/080526/008634 to 008639.',
        topics: [
            { label: 'Price', intent: 'pricing', answer: ['1 BHK from \u20b91.09 Cr, 2 BHK from \u20b91.58 Cr, 3 BHK from \u20b92.25 Cr and 4 BHK from \u20b93.14 Cr.', 'Prices are indicative and vary by floor and wing.'] },
            { label: 'Floor plans', intent: 'floorplan', file: '/SOBHA_OneWorld_Merged.pdf', fileLabel: 'Download floor plans', button: 'Get the floor plans' },
            { label: 'Brochure', intent: 'brochure', file: '/SOBHA%20OneWorld%20Main%20Brochure.pdf', fileLabel: 'Download brochure' },
            { label: 'Master plan', intent: 'masterplan', file: '/Master%20Plan.png', fileLabel: 'Download master plan', button: 'Get the master plan' },
            { label: 'Location', intent: 'location', button: 'Request a call back', answer: ['It is on Old Madras Road, near the Hoskote Toll Gate.', 'Orion Uptown Mall is about 2 km away and ITPL, Whitefield about 10 km.'] },
            { label: 'Site visit', intent: 'site-visit' }
        ]
    },
    'Sobha ParqCity': {
        project: 'Sobha ParqCity',
        disclosure: AGENT_LINE + 'Project RERA PRM/KA/RERA/1251/446/PR/091226/009161 to 009164.',
        topics: [
            { label: 'Price', intent: 'pricing', answer: ['Sobha lists a starting price of \u20b92 Cr.', 'The price depends on the home size, floor and wing.'] },
            { label: 'Floor plans and sizes', intent: 'floorplan', file: '/SOBHA_ParqCity_Floor_Plans.pdf', fileLabel: 'Download floor plans', button: 'Get the floor plans', answer: ['1, 2, 3 and 4 BHK homes of 769 to 2,898 sq. ft. saleable area.', 'RERA carpet area is about 482 to 1,801 sq. ft.'] },
            { label: 'Completion date', intent: 'completion', button: 'Request a call back', answer: ['The RERA completion dates run from 30 June 2033 for Phase 1 to 30 June 2035 for Phase 4.'] },
            { label: 'Location', intent: 'location', button: 'Request a call back', answer: ['It is on Hennur Road, North Bengaluru 560077.', 'Bhartiya City is about 2.5 km away and Manyata Tech Park about 8 km.'] },
            { label: 'Site visit', intent: 'site-visit' }
        ]
    },
    'Sobha Aurelia': {
        project: 'Sobha Aurelia',
        disclosure: AGENT_LINE + 'Project RERA PRM/KA/RERA/1251/446/PR/221226/009196 and 009197.',
        topics: [
            { label: 'Launch updates', intent: 'launch', button: 'Tell me when it launches', answer: ['Sobha has not announced a launch date that we can confirm.', 'Karnataka RERA approved the project on 22 December 2026.'] },
            { label: 'Price', intent: 'pricing', button: 'Send me the price list', answer: ['There is no official price list yet. We can send it to you once it is out.'] },
            { label: 'Completion date', intent: 'completion', button: 'Request a call back', answer: ['The RERA completion dates are 31 October 2032 for Phase 1 and 31 December 2033 for Phase 2.'] },
            { label: 'Location', intent: 'location', button: 'Request a call back', answer: ['It is at Mullur, off Sarjapur Road, 560035.', 'The Wipro campus at Kodathi is about 2 km away.'] }
        ]
    },
    // Main page: the visitor picks a project, and the lead is filed under it
    '': {
        project: 'Sobha Bengaluru',
        greeting: 'Hi, which Sobha project would you like to know about?',
        disclosure: AGENT_LINE,
        topics: [
            { label: 'Sobha One World', intent: 'project-one-world', project: 'Sobha One World', button: 'Send me the details', answer: ['1 to 4 BHK homes on Old Madras Road, Hoskote, from \u20b91.09 Cr.', 'Prices are indicative. First phase due 31 July 2032.'] },
            { label: 'Sobha ParqCity', intent: 'project-parqcity', project: 'Sobha ParqCity', button: 'Send me the details', answer: ['1 to 4 BHK homes on Hennur Road, from \u20b92 Cr as listed by Sobha.', 'First phase due 30 June 2033.'] },
            { label: 'Sobha Aurelia', intent: 'project-aurelia', project: 'Sobha Aurelia', button: 'Send me the details', answer: ['1 to 4 BHK homes at Mullur, off Sarjapur Road.', 'The price list and launch date are not out yet. First phase due 31 October 2032.'] }
        ]
    }
};
var chat = CHATS[pageProject];
var chatConfig = '';   // home type, when a price-table button opened the chat

// chatbot.js remembers one opening for the whole site ('lpc_seen'). Keep that per page instead.
try {
    var chatSeenKey = 'chat_seen:' + (pageProject || 'main');
    if (sessionStorage.getItem(chatSeenKey)) sessionStorage.setItem('lpc_seen', '1');
    else sessionStorage.removeItem('lpc_seen');
    window.addEventListener('pagehide', function () {
        if (sessionStorage.getItem('lpc_seen')) sessionStorage.setItem(chatSeenKey, '1');
    });
} catch (e) { /* storage unavailable */ }

window.LPCHAT = {
    project: chat.project,
    greeting: chat.greeting,
    disclosure: chat.disclosure,
    topics: chat.topics,
    whatsapp: '919730371370',
    autoOpenMs: 5000,  // opens by itself once per session on each page
    blockers: '.mobile-nav.open',   // wait while the phone menu is open
    theme: { dark: '#0a1628', accent: '#c9a96e', onAccent: '#0a1628', font: "'Outfit', sans-serif" },
    avoid: '#heroLeadForm button[type="submit"], #ctaLeadForm button[type="submit"]',
    submit: function (lead) {
        var topic = chat.topics.filter(function (t) { return t.intent === lead.intent; })[0] || {};
        return postLead({
            project: topic.project || pageProject || DEFAULT_PROJECT,
            formType: 'chat',
            source: window.location.href,
            fullName: lead.name,
            email: '',
            phone: lead.mobile,
            configuration: chatConfig,
            intent: lead.intent,
            timeline: lead.timeline,
            consentText: lead.consentText
        }).then(function () { trackLead(); return true; }, function () { return false; });
    }
};

// Every data-chat button opens the chat. A value starts that topic.
function openChat(intent, project, config) {
    var root = document.getElementById('lpc-root');
    if (!root) return;
    if (root.querySelector('.lpc-panel').hidden) root.querySelector('.lpc-launch').click();
    root.querySelector('[data-restart]').click();
    chatConfig = config || '';
    var index = chat.topics.findIndex(function (t) { return project ? t.project === project : intent && t.intent === intent; });
    if (index !== -1) root.querySelector('[data-topic="' + index + '"]').click();
}

document.querySelectorAll('[data-chat]').forEach(function (btn) {
    btn.addEventListener('click', function () {
        closeMobileNav();
        openChat(this.dataset.chat, this.dataset.project, this.dataset.config);
    });
});

// The home type applies only to the enquiry it was picked for
document.addEventListener('click', function (e) {
    if (e.isTrusted && e.target.closest && e.target.closest('#lpc-root [data-restart]')) chatConfig = '';
});

// ── Form Helpers ──────────────────────────────────────────────
// Indian mobile: 10 digits, starts with 6/7/8/9. Strips spaces, dashes, +91, leading 0.
function validatePhone(form) {
    var phoneEl = form.querySelector('input[name="phone"]');
    if (!phoneEl) return true;
    var raw = (phoneEl.value || '').replace(/[\s\-()]/g, '');
    raw = raw.replace(/^(\+?91|0)/, '');
    if (!/^[6-9]\d{9}$/.test(raw)) {
        phoneEl.setCustomValidity('Please enter a valid 10-digit Indian mobile number.');
        phoneEl.reportValidity();
        phoneEl.focus();
        return false;
    }
    phoneEl.setCustomValidity('');
    phoneEl.value = raw;
    return true;
}

// Clear custom validity as user types
document.querySelectorAll('input[name="phone"]').forEach(function (el) {
    el.addEventListener('input', function () { el.setCustomValidity(''); });
});

function collectFormData(form, formType) {
    var data = {
        project: pageProject || DEFAULT_PROJECT, // replaced below if the form has a project field
        formType: formType,
        source: window.location.href
    };
    var elements = form.elements;
    for (var i = 0; i < elements.length; i++) {
        var el = elements[i];
        if (el.name && el.type !== 'submit') {
            data[el.name] = el.value;
        }
    }
    return data;
}

function postLead(data) {
    return fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify(data)
    });
}

function trackLead() {
    if (typeof gtag === 'function') {
        gtag('event', 'generate_lead', { 'send_to': 'G-QX01307QV4' });
        gtag('event', 'conversion', { 'send_to': 'AW-18033548473/Z4jJCJTeo6EcELm5iJdD' });
    }
}

function submitToSheet(data, submitBtn, successContainer) {
    var original = submitBtn.textContent;
    var error = submitBtn.parentNode.querySelector('.form-error');
    if (error) error.remove();
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting\u2026';

    postLead(data).then(function () {
        trackLead();
        // chatbot.js reads this, so the chat does not open for someone who has just enquired
        try { sessionStorage.setItem('lead_captured', '1'); } catch (e) { /* storage unavailable */ }
        successContainer.innerHTML =
            '<div class="form-success" role="status">' +
            '  <div class="success-icon">&#10003;</div>' +
            '  <h4>Thank You!</h4>' +
            '  <p>Our property consultant will reach out to you shortly.</p>' +
            '</div>';
    }, function () {
        submitBtn.disabled = false;
        submitBtn.textContent = original;
        submitBtn.insertAdjacentHTML('afterend', '<p class="form-error" role="alert">Could not send. Please try again.</p>');
    });
}

// ── Hero Form ─────────────────────────────────────────────────
if (heroForm) {
    heroForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!validatePhone(this)) return;
        var data = collectFormData(this, 'hero');
        var btn = this.querySelector('[type="submit"]');
        submitToSheet(data, btn, this.closest('.hero-form-card'));
    });
}

// ── CTA Section Form ──────────────────────────────────────────
if (ctaForm) {
    ctaForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!validatePhone(this)) return;
        var data = collectFormData(this, 'cta');
        var btn = this.querySelector('[type="submit"]');
        submitToSheet(data, btn, this.closest('.cta-form-container'));
    });
}

// ── Smooth Scroll (navigation anchor links only) ──────────────
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            closeMobileNav();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ── Sticky Navbar ─────────────────────────────────────────────
window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ── Scroll Reveal ─────────────────────────────────────────────
(function () {
    var revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealEls.forEach(function (el) { observer.observe(el); });
})();

// ── Hamburger Menu ────────────────────────────────────────────
function closeMobileNav() {
    mobileNav.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
}

hamburger.addEventListener('click', function (e) {
    e.stopPropagation();
    var isOpen = mobileNav.classList.toggle('open');
    hamburger.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

// Close mobile nav when clicking anywhere outside the navbar
document.addEventListener('click', function (e) {
    if (!navbar.contains(e.target)) {
        closeMobileNav();
    }
});
