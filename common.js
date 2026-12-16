/* 다크모드 */
const darkBtn = document.querySelector('#dark_btn');
const body = document.querySelector('body');

darkBtn.addEventListener('click', function() {
    body.classList.toggle('dark');

    if (body.classList.contains('dark')) {
        darkBtn.textContent = '라이트모드';
    } else {
        darkBtn.textContent = '다크모드';
    }
});


/* 햄버거 */
const hamburger = document.querySelector('#hamburger');
const menu = document.querySelector('.menu');

function toggleMenu() {
    menu.classList.toggle('open');

    if (menu.classList.contains('open')) {
        hamburger.textContent = '✕';
    } else {
        hamburger.textContent = '☰';
    }
}

hamburger.addEventListener('click', toggleMenu);