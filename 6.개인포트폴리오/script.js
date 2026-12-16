// 풀페이지 스크립트
    var myFullpage = $('#fullpage').fullpage({
    scrollOverflow:0,       //섹션안에 스크롤 안쓰기 *
    navigation:1,           //오른쪽에 인디케이트
    scrollingSpeed:500,    //섹션 넘어가는 속도
    responsiveWidth:800,   //800 이하일때는 휠 사용x 스크롤 사용되도록
    });

//헤더 스크롤 스크립트
    var st
    header_bg()

    setInterval(function(){
        header_bg()
    })

    function header_bg(){
        st = $('.section.active').index()
        if(st>0){
            $('header').addClass('bk')
        }
        else {
            $('header').removeClass('bk')
        }
    }

// 웹 기획안 스크립트
$('.section7 .text2 .sn-btn').click(function () {
    $('.pop-snug').show()

    $('body').on('mousewheel', function(wh){
        wh.preventDefault() 
        wh.stopPropagation()
    })
})

$('.section6 .text2 .kd-btn').click(function () {
    $('.pop-kids').show()

    $('body').on('mousewheel', function(wh){
        wh.preventDefault() 
        wh.stopPropagation()
    })
})

$('.pop .bg').click(function () {
    $('.pop').hide()

    $('body').off('mousewheel')
})

$('.pop .x-btn').click(function () {
    $('.pop').hide()
})