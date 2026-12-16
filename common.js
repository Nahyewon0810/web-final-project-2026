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