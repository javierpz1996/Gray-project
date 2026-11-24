'use strict';
window.addEventListener('load', function () {
    kvSlide.init();
});

const kvSlide = {
    instance: null,
    $elm: '.js-kv-slide',
    config: {
        speed: 800,
        slidesPerView: 'auto',
        centeredSlides: true,
        loop: true,
        loopAdditionalSlides: 1,
        effect: 'fade',
        fadeEffect: {
            crossFade: true,
        },
        pagination: {
            el: '.js-kv-slide-pagination',
            clickable: true,
            renderBullet: function (index, className) {
                let num = index + 1;
                return '<li class="p-kv__image-pagination-list-item '.concat(className, '">\n            <img src="/assets/teaser/img/top/kv_thumb_').concat(String(num).padStart(2, '0'), '.jpg" alt="">\n          </li>');
            },
        },
    },
    set() {
        this.instance = new Swiper(this.$elm, this.config);
    },
    init() {
        this.set();
    },
};