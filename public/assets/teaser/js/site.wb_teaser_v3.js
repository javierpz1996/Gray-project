'use strict';
const documentBODY = document.querySelector('html');
let scrollEffect = null;
let smoothScroll = null;
const mqlPc = window.matchMedia('(min-width: 767px)');
const mqlMobile = window.matchMedia('(max-width: 768px)');
let cvfix = null;
let movieModal = null;
let modalInit = null;

const keyName = 'visited';
const keyValue = true;

// smooth scroll
const setSmoothScroll = () => {
  smoothScroll = new SCROLL_MODULE('[href^="#"]', {
    duration: 1000,
  });
};

// scrolleffect
const setScrollEffect = () => {
  scrollEffect = new SCROLL_EFFECT_MODULE({
    elem: '.js-animation',
    firstElem: '.js-hero-animation',
    displayRatio: 0.8,
    firstDelaySteps: 0,
  });
};

// modal
const modal = () => {
  const target = document.querySelector('[data-modal]');
  let modalVersion = null;

  if (!target) {
    return;
  }

  const _template_function_advanced = function (type, data, dataAll, elemOpen, elem) {
    let _html = '';

    if (target.classList.contains('p-movie_in-panel')) {
      modalVersion = 'movie';
    } else {
      modalVersion = 'normal';
    }

    if (modalVersion === 'movie') {
      // 動画ページの場合

      _html =
        '\n      <section class="m-modal {{ defaultClassName }}" id="{{ id }}" data-modal-type>\n        <div class="m-modal__bg {{ defaultClassName }}__bg"></div>\n        <div class="m-modal__content {{ defaultClassName }}__content is-chara_movie swiper">\n          {{ content }}\n        </div>\n        <div class="m-modal__close-btn {{ defaultClassName }}__close-btn" data-modal-ui-close></div>\n      </section>';
    } else {
      _html =
        '\n      <section class="m-modal {{ defaultClassName }}" id="{{ id }}" data-modal-type>\n        <div class="m-modal__bg {{ defaultClassName }}__bg"></div>\n        <div class="m-modal__content {{ defaultClassName }}__content swiper">\n          {{ content }}\n        </div>\n        <div class="m-modal__close-btn {{ defaultClassName }}__close-btn" data-modal-ui-close></div>\n      </section>';
    }

    return _html;
  };

  const _template =
    '\n<section class="m-modal {{ defaultClassName }}" id="{{ id }}" data-modal-type>\n  <div class="m-modal__bg {{ defaultClassName }}__bg"></div>\n  <div class="m-modal__content {{ defaultClassName }}__content swiper">\n    {{ content }}\n  </div>\n  <div class="m-modal__close-btn {{ defaultClassName }}__close-btn" data-modal-ui-close></div>\n</section>';

  modalInit = new MODAL_MODULE({
    // customModalHtml: _template,
    customModalHtml: _template_function_advanced,
    defaultClassName: 'm-wb-modal',
    focus: false,
    on: {
      prepOpen: function (data, target, state, elem) {
        documentBODY.classList.add('is-wb-fixed');
      },

      beforeClose: function () {
        documentBODY.classList.remove('is-wb-fixed');
      },
    },
  });
};

// chara slide
const charaSlider = () => {
  let thumbSlide = null;
  const thumbWrap = document.querySelector('.p-top_chara-pagination');

  if (thumbWrap) {
    thumbSlide = new Swiper('.p-top_chara-pagination', {
      speed: 500,
      loop: false,
      slideActiveClass: 'is-active',
      slidePrevClass: 'is-prev',
      slideNextClass: 'is-next',
      slidesPerView: 6,
      spaceBetween: 5,
      on: {},
    });
  }

  new Swiper('.p-top_chara-layout__main', {
    speed: 0,
    rewind: true,
    slideActiveClass: 'is-active',
    slidePrevClass: 'is-prev',
    slideNextClass: 'is-next',
    slidesPerView: 1,
    centeredSlides: true,
    effect: 'fade',
    fadeEffect: {
      crossFade: true,
    },
    thumbs: {
      swiper: thumbSlide,
      slideThumbActiveClass: 'is-current',
    },
    allowTouchMove: false,
    autoHeight: true,
    // pagination: {
    //   el: '.p-top_chara-pagination',
    //   bulletClass: 'p-top_chara-pagination__item',
    //   clickable: true,
    //   bulletElement: 'button',
    //   bulletActiveClass: 'is-current',
    // },
    on: {
      beforeTransitionStart: function () {
        new Swiper('');
        this.el.classList.add('is-hidden');
      },
    },
  });
};

// ムービースライドの中身生成
const movieTemplateDist = () => {
  const targetRoot = document.querySelector('.js-movie-slide');

  if (!targetRoot) {
    return;
  }

  const targetItems = targetRoot.querySelectorAll('.js-movie-slide__item');
  const distWrap = document.querySelector('.js-movie-slide-template__wrap');
  const distTemplate = document.querySelector('.js-movie-slide-template__template');

  targetItems.forEach((targetItem) => {
    console.log(targetItem);

    const distTemplateClone = distTemplate.content.cloneNode(true);

    distTemplateClone.querySelector('.p-movie_in-slide__item').setAttribute('data-modal', 'youtube:'.concat(targetItem.getAttribute('data-movie-id')));
    distWrap.appendChild(distTemplateClone);
  });
};

// 動画スライド
const movieModalSlide = () => {
  const targetRoot = document.querySelector('.p-movie_in-panel');

  if (!targetRoot) {
    return;
  }

  const modalHooks = document.querySelectorAll('.p-movie_in-panel');
  let currentIndexNum = 0;

  const _template =
    '\n<section class="m-modal {{ defaultClassName }}" id="{{ id }}" data-modal-type>\n  <div class="m-modal__bg {{ defaultClassName }}__bg"></div>\n  <div class="m-modal__content {{ defaultClassName }}__content swiper">\n    {{ content }}\n  </div>\n  <div class="m-modal__close-btn {{ defaultClassName }}__close-btn" data-modal-ui-close></div>\n</section>';

  movieModal = new MODAL_MODULE({
    customModalHtml: _template,
    defaultClassName: 'm-wb-modal',
    on: {
      prepOpen: function () {
        documentBODY.classList.add('is-wb-fixed');
      },

      afterOpen: function () {
        new Swiper('.js-photo-slider', {
          initialSlide: currentIndexNum,
          speed: 400,
          loop: true,
          centeredSlides: true,
          loopAdditionalSlides: 1,
          spaceBetween: '15%',
          // autoHeight: true,
          navigation: {
            nextEl: '.p-photo-slide-control__btn--next',
            prevEl: '.p-photo-slide-control__btn--prev',
          },
        });
      },

      beforeClose: function () {
        documentBODY.classList.remove('is-nsn-fixed');
      },
    },
  });

  modalHooks.forEach((modalHook) => {
    modalHook.addEventListener('click', (e) => {
      currentIndexNum = Number(modalHook.getAttribute('data-index'));

      movieModal.Open('.p-movie_in-slide', document.querySelector('.js-movie_template'));
    });
  });
};

setScrollEffect();

const opScroll = () => {
  setTimeout(() => {
    smoothScroll.anime('#anc-top', 0);
    documentBODY.classList.remove('is-sp-fixed');
    documentBODY.classList.add('is-op-end');
  }, 3000);
};

const opSkip = () => {
  if (!sessionStorage.getItem(keyName)) {
    //FIRST ACCESS
    sessionStorage.setItem(keyName, keyValue);
    opScroll();
  } else {
    $('body').addClass('is-op-skip');
  }
};

window.addEventListener('load', () => {
  'use strict';
  opSkip();
  document.querySelector('body').classList.add('is-load');
  setSmoothScroll();
  charaSlider();
  modal();
  // movieTemplateDist();
  // movieModalSlide();
});

const Menu = {
  config: {
    wrap: '.js-wrap',
    btn: '.js-menu',
    area: 'js-menu-area',
    open: '.js-menu-open',
    close: '.js-menu-close',
  },
  param: {
    timer: 400,
    duration: 850,
  },
  state: {
    isDone: true,
    open: false,
  },
  timer: undefined,
  toggle() {
    if (!this.state.open) {
      this.open();
    } else {
      this.close();
    }
  },
  open() {
    if (!this.state.open) {
      clearTimeout(this.timer);
      this.state.open = true;
      $('body').addClass('is-menu-show');
      setTimeout(() => {
        $('body').addClass('is-menu-open');
      }, 10);
    }
  },
  close() {
    this.state.open = false;
    $('body').removeClass('is-menu-open');
    this.timer = setTimeout(() => {
      $('body').removeClass('is-menu-show');
    }, this.param.duration);
  },
  click() {
    $('body').on('click', '.js-menu', (e) => {
      this.toggle();
    });
    $('body').on('click keydown', '.js-menu-open', (e) => {
      this.open();
    });
    $('body').on('click keydown', '.js-menu-close', (e) => {
      this.close();
    });
  },
  init() {
    this.click();
  },
};

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min) + min);
}
var Menu2 = {
  isOpen: false,
  config: {
    $toggle: $('.js-menu'),
    $chara: $('.l-nav__bg-chara'),
  },
  setRandomBg: function setRandomBg() {
    this.config.$chara.attr('data-chara', getRandomInt(1, 7));
  },
  open: function open() {
    this.setRandomBg();
    this.config.$toggle.attr('aria-expanded', true);
    this.isOpen = true;
  },
  close: function close() {
    this.isOpen = false;
  },
  attachEvent: function attachEvent() {
    var _this = this;
    this.config.$toggle.on('click', function (e) {
      if (_this.isOpen) {
        _this.close();
      } else {
        _this.open();
      }
    });
  },
  init: function init() {
    if ($('.l-menu').length) {
      this.attachEvent();
    }
  },
};
Menu.init();
Menu2.init();
const Scroll = {
  config: {
    elem: '[data-anchor]',
    hasClass: 'js-scroll-animation',
  },
  parameter: {
    speed: 1200,
    easing: 'easeOutQuart',
  },
  data(e) {
    const dataScroll = typeof e === 'string' ? e : e.attr('data-anchor');
    const offsetData = typeof e === 'string' ? 0 : isNaN(parseFloat(e.attr('data-anchor-offset'))) ? e.attr('data-anchor-offset') : parseFloat(e.attr('data-anchor-offset'));
    let offset = 0;
    if (typeof offsetData === 'string') {
      offset = $(offsetData).innerHeight();
    } else if (typeof offsetData === 'number') {
      offset = offsetData;
    }
    let destination = dataScroll;
    if (dataScroll === 'top') {
      destination = 'body';
    } else if (dataScroll === 'pagetop') {
      destination = 'body';
    }
    if ($(destination).length > 0) {
      const scrollHeight = $(destination).offset().top;
      if (dataScroll === 'pagetop') {
        $('body').addClass('is-page-top');
        setTimeout(() => {
          this.scroll(scrollHeight, offset);
          setTimeout(() => {
            $('body').removeClass('is-page-top');
          }, 600);
        }, 200);
      } else {
        this.scroll(scrollHeight, offset);
      }
    }
  },
  hash(e) {
    let href = $(e).attr('href');
    let target = $(href == '#' || href === '' ? 'html' : href);
    let position = target.offset().top;
    this.scroll(position);
  },
  scroll(position, offset) {
    $('body').addClass('is-scroll');
    $('html,body').animate(
      {
        scrollTop: position,
      },
      this.parameter.speed,
      this.parameter.easing,
      () => {
        $('body').removeClass('is-scroll');
      }
    );
  },
  click() {
    $('body').on('click keydown', this.config.elem, (e) => {
      if (e.type === 'click' || e.key === 'Enter') this.data($(e.currentTarget));
    });
  },
  init() {
    this.click();
  },
};
Scroll.init();

$(function () {
  $('.Slide').slick({
    arrows: true,
    dots: true,
    autoplay: true,
    autoplaySpeed: 6000,
    speed: 1000,
    slidesToScroll: 1,
    pauseOnFocus: false,
    pauseOnHover: false,
    pauseOnDotsHover: false,
  });
});

// TOP MODAL
const content = document.querySelector('.top_modal');
const btn = document.querySelector('.top_modal_close');
const bg = document.querySelector('.top_modal_bg');
btn.addEventListener('click', () => {
  content.classList.add('modal_close');
});
bg.addEventListener('click', () => {
  content.classList.add('modal_close');
});
const ytiframe = 'video';
const targetWindow = document.getElementById(ytiframe).contentWindow;
const ag2ytControl = function (action) {
  let arg = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
  targetWindow.postMessage('{"event":"command", "func":"' + action + '", "args":' + arg + '}', '*');
};
document.getElementById('ytstop').addEventListener('click', function (event) {
  ag2ytControl('stopVideo');
});
document.getElementById('ytstop2').addEventListener('click', function (event) {
  ag2ytControl('stopVideo');
});

/****************************************/

const shuffle = {
  num: 10,
  ary: [],

  //配列生成
  create: function () {
    for (var i = 0; this.ary.push(i) < this.num; i++);
  },
  //シャッフル
  shuffle: function (num) {
    if (num > 0) {
      this.num = num;
    }

    this.create();

    for (let i = this.ary.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      let rand = this.ary[i];
      this.ary[i] = this.ary[j];
      this.ary[j] = rand;
    }
    return this.ary;
  },
};

//要素指定
var el = document.getElementsByTagName('li');

//要素の長さ（数）を取得
var len = el.length;

//配列生成（要素の数に応じて生成された乱数を値に持たせる）
var ary = shuffle.shuffle(len);

//インデックス初期化
var index = 0;

window.setInterval(function () {
  el[ary[index]].classList.add('is-play');
  index++;
}, 500);