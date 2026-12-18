// ScrollTrigger 플러그인 등록
gsap.registerPlugin(ScrollTrigger);

// HTML 요소 선택
const cardWrapper = document.querySelector('.card_wrapper');
const cardContainer = document.querySelector('.card_container');

// 카드가 이동해야 하는 거리 계산
function getScrollDistance() {
    return cardContainer.scrollWidth - cardWrapper.clientWidth;
}

// 반응형 조건 설정
const mm = gsap.matchMedia();

mm.add("(min-width: 768px)", function () {

    cardWrapper.classList.add('scroll_active');

    // 카드 가로 이동
    gsap.to(cardContainer, {
        x: function () {
            return -getScrollDistance();
        },

        ease: "none",

        scrollTrigger: {
            trigger: "#features",
            start: "top top",

            end: function () {
                return "+=" + getScrollDistance();
            },

            pin: true,
            scrub: 1,
            invalidateOnRefresh: true
        }
    });

    // 모바일로 전환되면 가로 스크롤 복구
    return function () {
        cardWrapper.classList.remove('scroll_active');
    };
});