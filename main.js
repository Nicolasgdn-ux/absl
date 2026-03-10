/* ============================================================
   ABSL Bricklaying — main.js
   ============================================================ */

/* ---------- NAVBAR: scroll behaviour ---------- */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        document.body.style.overflow = '';
    });
});

/* ---------- SCROLL-IN ANIMATION (service cards) ---------- */
const animatedEls = document.querySelectorAll('[data-aos]');

const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            // stagger each card
            const idx = [...animatedEls].indexOf(entry.target);
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, idx * 90);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

animatedEls.forEach(el => observer.observe(el));

/* ---------- OPEN / CLOSED STATUS ---------- */
(function renderHoursStatus() {
    // Perth is UTC+8 (AWST, no daylight saving)
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const perth = new Date(utc + 8 * 3600000);
    const dayIndex = perth.getDay(); // 0=Sun, 1=Mon, …, 6=Sat
    const hours = perth.getHours();
    const minutes = perth.getMinutes();
    const timeVal = hours + minutes / 60; // fractional hours

    // Map day index → hours-list index (Mon=index 0 in the list, Sun=index 6)
    const listMap = [6, 0, 1, 2, 3, 4, 5]; // JS Sunday=0 → list index 6
    const listIndex = listMap[dayIndex];

    const items = document.querySelectorAll('#hoursList li');
    const statusBadge = document.getElementById('statusBadge');

    // Highlight today's row
    if (items[listIndex]) items[listIndex].classList.add('today');

    // Sunday (dayIndex 0) is closed; open hours are 5:00–19:00
    const isOpen = dayIndex !== 0 && timeVal >= 5 && timeVal < 19;

    if (statusBadge) {
        statusBadge.textContent = isOpen ? '🟢 Open Now' : '🔴 Closed Now';
        statusBadge.className = 'status-badge ' + (isOpen ? 'open-now' : 'closed-now');
    }
})();

/* ---------- SET CURRENT YEAR ---------- */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- CONTACT FORM ---------- */
const form = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

if (form) {
    form.addEventListener('submit', e => {
        e.preventDefault();

        const name = form.name.value.trim();
        const phone = form.phone.value.trim();
        const message = form.message.value.trim();

        if (!name || !phone || !message) {
            setNote('Please fill in all required fields.', 'error');
            return;
        }

        // Simulate sending (replace with real API call / mailto logic as needed)
        const submitBtn = form.querySelector('[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending…';

        setTimeout(() => {
            setNote('✓ Message sent! We\'ll be in touch soon.', 'success');
            form.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message →';
        }, 1400);
    });
}

function setNote(msg, type) {
    formNote.textContent = msg;
    formNote.className = 'form-note ' + type;
    setTimeout(() => {
        formNote.textContent = '';
        formNote.className = 'form-note';
    }, 6000);
}
