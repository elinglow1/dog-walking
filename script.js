/* ================================================================
   Hollowbrook & Hound — Interaction
   ================================================================ */

// ===== Load real photographs via Unsplash Source =====
// Each element with [data-img] receives a curated real photograph.
// Using Unsplash's featured/source endpoint returns genuine,
// royalty-free photography matching the keyword.
const photoMap = {
    'woman-hugging-golden-retriever-affection':
        'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=2000&q=80',
    'woman-walking-golden-retriever-park':
        'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&w=1400&q=80',
    'man-cuddling-dog-cozy-home':
        'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=1400&q=80',
    'english-countryside-labrador-field':
        'https://images.unsplash.com/photo-1547407139-3c921a66005c?auto=format&fit=crop&w=1400&q=80',
    'person-holding-cat-cozy-home':
        'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=1400&q=80',
    'woman-kissing-dog-portrait-warm':
        'https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=1400&q=80',
    'parrot-aviary-portrait':
        'https://images.unsplash.com/photo-1591608971362-f08b2a75731a?auto=format&fit=crop&w=1400&q=80',
    'reptile-exotic-portrait':
        'https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&w=1400&q=80'
};

document.querySelectorAll('[data-img]').forEach(el => {
    const key = el.dataset.img;
    if (photoMap[key]) {
        el.style.backgroundImage = `url('${photoMap[key]}')`;
    }
});

// ===== Navigation scroll state =====
const nav = document.getElementById('nav');
const backToTop = document.getElementById('backToTop');

const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
    backToTop.classList.toggle('show', window.scrollY > 600);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ===== Mobile menu =====
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('open');
    });
});

// ===== Back to top =====
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== Scroll reveal (Intersection Observer) =====
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            const delay = (i % 3) * 120;
            setTimeout(() => entry.target.classList.add('visible'), delay);
            io.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -70px 0px' });
revealEls.forEach(el => io.observe(el));

// ===== Enquiry form validation =====
const form = document.getElementById('enquiryForm');
const formSuccess = document.getElementById('formSuccess');

const validators = {
    name: v => v.trim().length >= 2 || 'Kindly provide your name.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'A valid email address, if you would.',
    pet: v => v.trim().length >= 1 || 'Your companion\'s name, please.',
    service: v => v !== '' || 'Do select a service of interest.'
};

function validateField(field) {
    const input = form.querySelector(`[name="${field}"]`);
    const errorEl = form.querySelector(`.error[data-for="${field}"]`);
    if (!input) return true;
    const result = validators[field](input.value);
    if (result === true) {
        input.classList.remove('invalid');
        errorEl.textContent = '';
        return true;
    }
    input.classList.add('invalid');
    errorEl.textContent = result;
    return false;
}

Object.keys(validators).forEach(field => {
    const input = form.querySelector(`[name="${field}"]`);
    if (!input) return;
    input.addEventListener('blur', () => validateField(field));
    input.addEventListener('input', () => {
        if (input.classList.contains('invalid')) validateField(field);
    });
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    Object.keys(validators).forEach(f => { if (!validateField(f)) valid = false; });

    if (!valid) {
        const firstInvalid = form.querySelector('.invalid');
        if (firstInvalid) {
            firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstInvalid.focus();
        }
        return;
    }

    // Demonstration only — in production this would POST to the practice.
    const data = Object.fromEntries(new FormData(form));
    console.log('Enquiry received:', data);

    formSuccess.classList.add('show');
    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });

    setTimeout(() => {
        form.reset();
        formSuccess.classList.remove('show');
    }, 7000);
});

// ===== Smooth anchor scroll with nav offset =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const id = this.getAttribute('href');
        if (id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
    });
});

console.log('%c Hollowbrook & Hound ', 'background:#1C2B25;color:#B08D57;padding:6px 12px;font-style:italic;');
