// year
document.getElementById('year').textContent = new Date().getFullYear();

// Hamburger toggle
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
hamburger.addEventListener('click', () => nav.classList.toggle('show'));

// Smooth scroll + active nav
const navLinks = document.querySelectorAll('.nav-link');

function setActive(hash) {
    navLinks.forEach(a => {
        if (a.getAttribute('href') === hash) {
            a.classList.add('active');
        } else {
            a.classList.remove('active');
        }
    });
}

// Initialize
if (!location.hash) location.hash = '#hero';
setActive(location.hash);

// Listen for hash changes
window.addEventListener('hashchange', () => setActive(location.hash));

// Smooth scroll on click + update active immediately
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            history.pushState(null, '', a.getAttribute('href'));
            setActive(a.getAttribute('href')); // <-- update active
            if (nav.classList.contains('show')) nav.classList.remove('show'); // close hamburger
        }
    });
});

// Animate skill bars
function animateBars() {
    document.querySelectorAll('.bar i').forEach(el => {
        el.style.width = el.getAttribute('data-width') || '60%';
    });
}

const skillsSection = document.getElementById('skills');
const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) animateBars();
}, { threshold: 0.3 });
observer.observe(skillsSection);