"use strict"

$(function() {
    // ハンバーガーメニュー
    $('.c-hamburger').click(function() {
        const nav = $('.l-header__nav');
        $(this).toggleClass('is-active');
        nav.addClass('is-transition');
        nav.one('transitionend', function() {
            nav.removeClass('is-transition');
        });
        $('.l-header__nav').toggleClass('is-active');
    });
    // ドロワーメニュー
    $('.l-header__link').click(function() {
        $('.c-hamburger').removeClass('is-active');
        $('.l-header__nav').removeClass('is-active');
    });

    // スライド
    const voiceSwiper = new Swiper('.p-top-voices .swiper', {
        slidesPerView: 'auto',
        spaceBetween: 0,
        loop: true,
        speed: 600,

        navigation: {
            prevEl: '.p-top-voices__prev',
            nextEl: '.p-top-voices__next',
        },
    });     
    
    // アコーディオンメニュー
    $('.c-accordion__title').on('click', function(){
        const item = $(this).closest('.c-accordion__item')

        // $(this).closest('.c-accordion__item')
        item
            .find('.c-accordion__arrow')
            .toggleClass('is-active');

        // $(this).closest('.c-accordion__item')
        item
            .children('.c-accordion__answer')
            .stop()
            .slideToggle(400);
    });

    /* スクロールボタン(topへ戻る) */
    // 変数宣言と代入
    var fas = $(".l-fixed-action__inner");

    // 100pxスクロールしたらボタン表示・100px以下ならボタン非表示
    $(window).scroll(function () {
    const scrollTop = $(this).scrollTop();
        if (scrollTop > 100) {
            fas.addClass('active');
        } else {
            fas.removeClass('active');
        }
    });

    // 独自横スクロールバー
    // 変数宣言
    var tableScroll = $('.p-plan-prices__area');
    var scrollbar = $('.p-plan-prices__scrollbar');
    var thumb = $('.p-plan-prices__scrollbar-thumb');

    // つまみの位置を更新する関数
    function updateScrollbar() {
        // 最大スクロール量
        var maxScroll =
            tableScroll[0].scrollWidth - tableScroll[0].clientWidth;
            
        // つまみが移動できる最大距離
        var maxMove =
            scrollbar.width() - thumb.outerWidth();

        // スクロール量の割合
        var scrollRatio = 0;

        if (maxScroll > 0) {
            scrollRatio = tableScroll.scrollLeft() / maxScroll;
        }

        // つまみの移動距離
        var moveDistance = scrollRatio * maxMove;

        // つまみを移動
        thumb.css('transform', 'translateX(' + moveDistance + 'px)');

    }

    // 横スクロール時
    tableScroll.on('scroll', function() {
        updateScrollbar();
    });

    // 画面サイズ変更時
    $(window).on('resize', function() {
        updateScrollbar();
    });

    // 初期表示
    updateScrollbar();
});

