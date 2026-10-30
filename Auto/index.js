const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');
menuButton?.addEventListener('click', () => {
    const open = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});

navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
}));

document.querySelectorAll('.comparison').forEach(comparison => {
    const slider = comparison.querySelector('input[type="range"]');
    slider?.addEventListener('input', () => comparison.style.setProperty('--position', `${slider.value}%`));
});

document.querySelector('#year').textContent = new Date().getFullYear();