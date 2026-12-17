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

// 그래픽 디자인 이미지 확대 - sns
$('.gr-section2 .item .sns1').click(function(){
    $('.pop-sns1').show()
    
    $('body').on('mousewheel', function(wh){
        wh.preventDefault() 
        wh.stopPropagation()
    })
})

$('.gr-section2 .item .sns2').click(function(){
    $('.pop-sns2').show()

    $('body').on('mousewheel', function(wh){
        wh.preventDefault() 
        wh.stopPropagation()
    })
})

$('.gr-section2 .item .sns3').click(function(){
    $('.pop-sns3').show()

    $('body').on('mousewheel', function(wh){
        wh.preventDefault() 
        wh.stopPropagation()
    })
})

$('.gr-section2 .item .sns4').click(function(){
    $('.pop-sns4').show()

    $('body').on('mousewheel', function(wh){
        wh.preventDefault() 
        wh.stopPropagation()
    })
})

$('.gr-section2 .item .sns5').click(function(){
    $('.pop-sns5').show()

    $('body').on('mousewheel', function(wh){
        wh.preventDefault() 
        wh.stopPropagation()
    })
})

// 그래픽 디자인 이미지 확대 - 포스터
$('.gr-section3 .item .po1').click(function(){
    $('.pop-po1').show()
    
    $('body').on('mousewheel', function(wh){
        wh.preventDefault() 
        wh.stopPropagation()
    })
})

$('.gr-section3 .item .po2').click(function(){
    $('.pop-po2').show()

    $('body').on('mousewheel', function(wh){
        wh.preventDefault() 
        wh.stopPropagation()
    })
})

$('.gr-section3 .item .po3').click(function(){
    $('.pop-po3').show()

    $('body').on('mousewheel', function(wh){
        wh.preventDefault() 
        wh.stopPropagation()
    })
})

$('.gr-section3 .item .po4').click(function(){
    $('.pop-po4').show()

    $('body').on('mousewheel', function(wh){
        wh.preventDefault() 
        wh.stopPropagation()
    })
})

// 그래픽 디자인 이미지 확대 - 포스터
$('.gr-section4 .item .card1').click(function(){
    $('.pop-card1').show()

    $('body').on('mousewheel', function(wh){
        wh.preventDefault() 
        wh.stopPropagation()
    })
})

$('.gr-section4 .item .card2').click(function(){
    $('.pop-card2').show()

    $('body').on('mousewheel', function(wh){
        wh.preventDefault() 
        wh.stopPropagation()
    })
})

// 그래픽 디자인 이미지 확대 - 디테일
$('.gr-section5 .item .de1').click(function(){
    $('.pop-de1').show()

    $('body').on('mousewheel', function(wh){
        wh.preventDefault() 
        wh.stopPropagation()
    })
})

$('.gr-section5 .item .de2').click(function(){
    $('.pop-de2').show()

    $('body').on('mousewheel', function(wh){
        wh.preventDefault() 
        wh.stopPropagation()
    })
})

$('.gr-section5 .item .de3').click(function(){
    $('.pop-de3').show()

    $('body').on('mousewheel', function(wh){
        wh.preventDefault() 
        wh.stopPropagation()
    })
})