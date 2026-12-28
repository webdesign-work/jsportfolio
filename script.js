// fullpage 존재 여부 확인 (index.html은 풀페이지 유지, graphic.html은 일반 스크롤)
var hasFullpage = $('#fullpage').length > 0 && typeof $.fn.fullpage === 'function';

if (hasFullpage) {
    var myFullpage = $('#fullpage').fullpage({
        scrollOverflow: 0,       // 섹션 안에 스크롤 안 쓰기
        navigation: 1,           // 오른쪽에 인디케이트
        scrollingSpeed: 500,     // 섹션 넘어가는 속도
        responsiveWidth: 800,    // 800 이하일 때는 휠 사용x 스크롤 사용되도록
    });
}

// 헤더 스크롤 스크립트
function header_bg() {
    if (hasFullpage) {
        var st = $('.section.active').index();
        if (st > 0) {
            $('header').addClass('bk');
        } else {
            $('header').removeClass('bk');
        }
    } else {
        var scrollTop = $(window).scrollTop();
        var section1Height = $('.section1').outerHeight() || 100;
        if (scrollTop >= section1Height - 80) {
            $('header').addClass('bk');
        } else {
            $('header').removeClass('bk');
        }
    }
}

$(function () {
    header_bg();

    if (hasFullpage) {
        setInterval(function () {
            header_bg();
        }, 100);
    } else {
        $(window).on('scroll resize', header_bg);
    }

    // 3~6섹션 왼쪽 고정 메뉴 이동 및 활성화 (그래픽 페이지 전용)
    if ($('.side-nav').length) {
        var navItems = [
            { target: 'graphic-sns', section: $('.gr-section3') },
            { target: 'graphic-poster', section: $('.gr-section4') },
            { target: 'graphic-cardnews', section: $('.gr-section5') },
            { target: 'graphic-detail', section: $('.gr-section6') }
        ];

        $('.side-nav a').on('click', function (e) {
            e.preventDefault();
            var targetId = $(this).data('target');
            var matched = navItems.find(function (item) {
                return item.target === targetId;
            });
            if (!matched || !matched.section.length) return;

            var headerOffset = $('header').outerHeight() || 0;
            var top = matched.section.offset().top - headerOffset;
            window.scrollTo({ top: top, behavior: 'smooth' });
        });

        // 상단 헤더 내부 앵커(#home, #about, #graphic, #contact) 스무스 이동
        $('header a[href^="#"]').on('click', function (e) {
            var href = $(this).attr('href');
            var $target = $(href);
            if (!$target.length) return;

            e.preventDefault();
            var headerOffset = $('header').outerHeight() || 0;
            var top = $target.offset().top - headerOffset;
            window.scrollTo({ top: top, behavior: 'smooth' });
        });

        function updateSideNav() {
            var headerOffset = $('header').outerHeight() || 0;
            var scrollPos = $(window).scrollTop() + headerOffset + 200;
            var currentTarget = navItems[0].target;

            navItems.forEach(function (item) {
                if (item.section.length && scrollPos >= item.section.offset().top) {
                    currentTarget = item.target;
                }
            });

            $('.side-nav a').removeClass('active');
            $('.side-nav a[data-target="' + currentTarget + '"]').addClass('active');
        }

        $(window).on('scroll', updateSideNav);
        updateSideNav();
    }

    // 팝업 열기 / 닫기 공통 스크롤 제어 (배경만 잠그고 팝업 내부는 스크롤 허용)
    function lockScroll() {
        $('body').addClass('pop-open');
        $('html, body').css('overflow', 'hidden');
        $('.pop .bg').on('wheel touchmove', function (e) {
            e.preventDefault();
        });
        if (hasFullpage && $.fn.fullpage && $.fn.fullpage.setAllowScrolling) {
            $.fn.fullpage.setAllowScrolling(false);
        }
    }

    function unlockScroll() {
        $('body').removeClass('pop-open');
        $('html, body').css('overflow', '');
        $('.pop .bg').off('wheel touchmove');
        if (hasFullpage && $.fn.fullpage && $.fn.fullpage.setAllowScrolling) {
            $.fn.fullpage.setAllowScrolling(true);
        }
    }

    // 웹 기획안 스크립트
    $('.section7 .text2 .sn-btn').click(function () {
        $('.pop-snug').show();
        lockScroll();
    });

    $('.section6 .text2 .kd-btn').click(function () {
        $('.pop-kids').show();
        lockScroll();
    });

    $('.pop .bg').click(function () {
        $('.pop').hide();
        unlockScroll();
    });

    $('.pop .x-btn').click(function () {
        $('.pop').hide();
        unlockScroll();
    });

    // 그래픽 디자인 이미지 확대 - sns
    $('.gr-section3 .item .sns2').click(function () { $('.pop-sns2').show(); lockScroll(); });
    $('.gr-section3 .item .sns3').click(function () { $('.pop-sns3').show(); lockScroll(); });
    $('.gr-section3 .item .sns4').click(function () { $('.pop-sns4').show(); lockScroll(); });
    $('.gr-section3 .item .sns5').click(function () { $('.pop-sns5').show(); lockScroll(); });

    // 그래픽 디자인 이미지 확대 - 포스터
    $('.gr-section4 .item .po1').click(function () { $('.pop-po1').show(); lockScroll(); });
    $('.gr-section4 .item .po2').click(function () { $('.pop-po2').show(); lockScroll(); });
    $('.gr-section4 .item .po3').click(function () { $('.pop-po3').show(); lockScroll(); });
    $('.gr-section4 .item .po4').click(function () { $('.pop-po4').show(); lockScroll(); });

    // 그래픽 디자인 이미지 확대 - 카드뉴스
    $('.gr-section5 .item .card1').click(function () { $('.pop-card1').show(); lockScroll(); });
    $('.gr-section5 .item .card2').click(function () { $('.pop-card2').show(); lockScroll(); });

    // 그래픽 디자인 이미지 확대 - 디테일
    $('.gr-section6 .item .de1').click(function () { $('.pop-de1').show(); lockScroll(); });
    $('.gr-section6 .item .de2').click(function () { $('.pop-de2').show(); lockScroll(); });
    $('.gr-section6 .item .de3').click(function () { $('.pop-de3').show(); lockScroll(); });
    $('.gr-section6 .item .de4').click(function () { $('.pop-de4').show(); lockScroll(); });
});
