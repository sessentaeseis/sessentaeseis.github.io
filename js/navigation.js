const nav = document.querySelector('nav');
const navToggle = nav.querySelector('.nav_toggle');
const navLinks = document.getElementById(navToggle.getAttribute('aria-controls'));
const dropdown = nav.querySelector('.dropdown');
const dropdownButton = dropdown.querySelector('.dropdown_button');

nav.classList.add('mobile-menu-ready');

function setMenuOpen(open) {
    navLinks.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.textContent = open ? 'Fechar menu' : 'Menu';

    if (!open) {
        setDropdownOpen(false);
    }
}

function setDropdownOpen(open) {
    dropdown.classList.toggle('open', open);
    dropdownButton.setAttribute('aria-expanded', String(open));
}

navToggle.addEventListener('click', () => {
    setMenuOpen(navToggle.getAttribute('aria-expanded') !== 'true');
});

dropdownButton.addEventListener('click', () => {
    setDropdownOpen(dropdownButton.getAttribute('aria-expanded') !== 'true');
});

navLinks.addEventListener('focusout', event => {
    if (!nav.contains(event.relatedTarget)) {
        setMenuOpen(false);
    }
});

dropdown.addEventListener('focusout', event => {
    if (!dropdown.contains(event.relatedTarget)) {
        setDropdownOpen(false);
    }
});

document.addEventListener('click', event => {
    if (!dropdown.contains(event.target)) {
        setDropdownOpen(false);
    }

    if (!nav.contains(event.target)) {
        setMenuOpen(false);
    }
});

document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') {
        return;
    }

    if (dropdown.classList.contains('open')) {
        setDropdownOpen(false);
        dropdownButton.focus();
    } else if (navLinks.classList.contains('open')) {
        setMenuOpen(false);
        navToggle.focus();
    }
});
