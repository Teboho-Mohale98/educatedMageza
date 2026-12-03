// Educated Mageza Holdings
(function () {
    'use strict';

    var WHATSAPP_NUMBER = '27768228219'; // 076 822 8219 in international format

    // ----- Footer year -----
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // ----- Navbar background on scroll -----
    var navbar = document.getElementById('navbar');
    function onScroll() { navbar.classList.toggle('scrolled', window.scrollY > 40); }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ----- Mobile menu -----
    var toggle = document.querySelector('.mobile-menu-toggle');
    var menu = document.getElementById('nav-menu');
    function closeMenu() {
        menu.classList.remove('active');
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
    }
    toggle.addEventListener('click', function () {
        var open = menu.classList.toggle('active');
        toggle.classList.toggle('active', open);
        toggle.setAttribute('aria-expanded', String(open));
    });
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

    // ----- Highlight active nav link -----
    var links = Array.prototype.slice.call(menu.querySelectorAll('a:not(.btn-quote)'));
    var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
    if ('IntersectionObserver' in window) {
        var navObs = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                links.forEach(function (a) {
                    a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
                });
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        sections.forEach(function (s) { if (s) navObs.observe(s); });

        // ----- Reveal on scroll -----
        var revealEls = document.querySelectorAll('.section-header, .about-text, .stat-card, .service-category, .process-step, .portfolio-item, .cta-inner, .contact-info, .contact-form, .quote-form');
        var revealObs = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObs.unobserve(entry.target); }
            });
        }, { threshold: 0.12 });
        revealEls.forEach(function (el, i) {
            el.classList.add('reveal');
            // Stagger cards that sit side by side
            if (/stat-card|process-step|portfolio-item|service-category/.test(el.className)) {
                el.style.transitionDelay = ((i % 4) * 90) + 'ms';
            }
            revealObs.observe(el);
        });

        // ----- Count-up numbers -----
        var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var countObs = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                countObs.unobserve(entry.target);
                var el = entry.target, target = +el.getAttribute('data-count');
                if (reduceMotion) { el.textContent = target; return; }
                var start = performance.now(), dur = 1400;
                (function tick(now) {
                    var t = Math.min((now - start) / dur, 1);
                    el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
                    if (t < 1) requestAnimationFrame(tick);
                })(start);
            });
        }, { threshold: 0.6 });
        document.querySelectorAll('[data-count]').forEach(function (el) { countObs.observe(el); });
    }

    // ----- Service buttons pre-select the quote form -----
    document.querySelectorAll('[data-service]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var select = document.getElementById('quote-service');
            if (select) select.value = btn.getAttribute('data-service');
        });
    });

    // ----- Forms -> WhatsApp -----
    function validate(form) {
        var firstBad = null;
        form.querySelectorAll('input, select, textarea').forEach(function (field) {
            var bad = !field.checkValidity() || (field.required && !field.value.trim());
            field.classList.toggle('field-error', bad);
            field.setAttribute('aria-invalid', bad ? 'true' : 'false');
            if (bad && !firstBad) firstBad = field;
        });
        if (firstBad) firstBad.focus();
        return !firstBad;
    }

    function setStatus(form, msg, type) {
        var el = form.querySelector('.form-status');
        el.textContent = msg;
        el.className = 'form-status ' + (type || '');
    }

    function selectedText(select) {
        return select && select.value ? select.options[select.selectedIndex].text : '';
    }

    function openWhatsApp(text) {
        var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);
        var win = window.open(url, '_blank');
        if (win) win.opener = null;
        if (!win) window.location.href = url;
    }

    function line(label, value) { return value ? label + ': ' + value + '\n' : ''; }

    function wire(formId, build) {
        var form = document.getElementById(formId);
        if (!form) return;
        form.addEventListener('input', function (e) { e.target.classList.remove('field-error'); });
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            if (!validate(form)) {
                setStatus(form, 'Please fill in the highlighted fields.', 'error');
                return;
            }
            openWhatsApp(build(form));
            setStatus(form, 'WhatsApp is opening with your message — just tap send. Thank you!', 'success');
            form.reset();
        });
    }

    wire('contactForm', function (f) {
        return 'Hello Educated Mageza Holdings,\n\n' +
            f.elements['message'].value.trim() + '\n\n' +
            line('Name', f.elements['name'].value.trim()) +
            line('Phone', f.elements['phone'].value.trim()) +
            line('Email', f.elements['email'].value.trim());
    });

    wire('quoteForm', function (f) {
        return 'QUOTE REQUEST - Educated Mageza Holdings\n\n' +
            line('Name', f.elements['name'].value.trim()) +
            line('Company', f.elements['company'].value.trim()) +
            line('Phone', f.elements['phone'].value.trim()) +
            line('Email', f.elements['email'].value.trim()) +
            line('Service', selectedText(f.elements['service'])) +
            line('Budget', selectedText(f.elements['budget'])) +
            '\nProject details:\n' + f.elements['details'].value.trim();
    });
})();
