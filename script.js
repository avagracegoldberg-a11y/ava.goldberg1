const nav = document.querySelector('.nav');
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('#nav-links');

function setMenu(open) {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
}

toggle.addEventListener('click', () => {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
});

links.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
});

nav.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && links.classList.contains('open')) {
        setMenu(false);
        toggle.focus();
    }
});

nav.classList.add('menu-ready');
