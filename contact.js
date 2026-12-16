const contactForm = document.querySelector('#contact_form');
const requiredInputs = document.querySelectorAll(
    '#contact_form [required], #category'
);

const emailInput = document.querySelector('#email');
const organizationInput = document.querySelector('#organization');

const comboBtn = document.querySelector('.combo_btn');
const combo = document.querySelector('.combo');
const comboItems = document.querySelectorAll('.combo_list li button');
const category = document.querySelector('#category');

const successModal = document.querySelector('#success_modal');
const modalClose = document.querySelector('#modal_close');
const modalConfirm = document.querySelector('#modal_confirm');
const submitBtn = document.querySelector('#submit_btn');


/* 콤보박스 열기 및 닫기 */
comboBtn.addEventListener('click', function() {
    combo.classList.toggle('open');
});


/* 콤보박스 닫기 */
function closeCombo() {
    combo.classList.remove('open');
}


/* 문의 유형 선택 */
comboItems.forEach(function(item) {
    item.addEventListener('click', function() {
        comboBtn.textContent = item.textContent;
        category.value = item.textContent;

        closeCombo();
        checkInput(category);
        comboBtn.focus();
    });
});


/* 입력값 검사 */
function checkInput(input) {
    const formItem = input.parentElement;
    const errorMsg = formItem.querySelector('.error_msg');

    // 빈 입력값 검사
    if (input.value.trim() === '') {
        formItem.classList.add('error');

        if (input === emailInput) {
            errorMsg.textContent = '이메일을 입력해 주세요.';
        }

    } else {
        formItem.classList.remove('error');

        // 이메일 형식 검사
        if (input === emailInput) {
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (emailPattern.test(input.value.trim()) === false) {
                errorMsg.textContent = '올바른 이메일 형식을 입력해 주세요.';
                formItem.classList.add('error');
            }
        }
    }
}


/* 문의하기 폼 제출 */
contactForm.addEventListener('submit', function(event) {
    event.preventDefault();

    // 모든 필수 입력 항목 검사
    requiredInputs.forEach(function(input) {
        checkInput(input);
    });

    closeCombo();

    // 오류가 있는 요소 선택
    const errorItem = document.querySelector('#contact_form .error');

    // 오류가 없으면 성공 모달 표시
    if (errorItem === null) {
        openModal();
    }
});


/* 입력값 수정 시 다시 검사 */
requiredInputs.forEach(function(input) {
    input.addEventListener('input', function() {
        if (input.parentElement.classList.contains('error')) {
            checkInput(input);
        }
    });
});


/* 성공 모달 열기 */
function openModal() {
    successModal.hidden = false;
    modalConfirm.focus();
}


/* 성공 모달 닫기 */
function closeModal() {
    successModal.hidden = true;

    requiredInputs.forEach(function(input) {
        input.value = '';
    });

    organizationInput.value = '';

    comboBtn.textContent = '문의 유형을 선택해 주세요.';
    closeCombo();

    submitBtn.focus();
}


/* 모달 닫기 및 확인 버튼 */
modalClose.addEventListener('click', closeModal);
modalConfirm.addEventListener('click', closeModal);