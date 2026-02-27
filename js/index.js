$(function(){
    $(".main-menu").mouseover(function(){
        $(".sub-menu").stop().slideDown();
            $(".back-menu").stop().slideDown();
    })
    $(".main-menu").mouseleave(function(){
        $(".sub-menu").stop().slideUp();
            $(".back-menu").stop().slideUp();
    })
    sliding();
    
    $(".tab>li").on("click", function(){
        $(".tab>li>a").removeClass("on-click");
        $(this).children("a").addClass("on-click");
        
        $(".contents>div").css("display", "none");
        console.log($(this).children("a").attr('href'));

        $($(this).children("a").attr('href')).css('display', 'block');
    })
    $("#notice>ul>li:first").on("click", function(){
        $("#layer-wrap").addClass("active");
    })

    $(".close").on("click", function(){
        $("#layer-wrap").removeClass("active");
    })

});

var now = 0;
var tot = 2;

function sliding(){
    var imgs = $(".imgs").find("img");

    imgs.eq(2).css("display", "none");
    imgs.eq(1).css("display", "none");

    setInterval(function(){
        if(now == tot) now = 0;
        else now ++;

        imgs.eq(now-1).stop().fadeOut(1500);
        imgs.eq(now).stop().fadeIn(1500);
    }, 3000);
}
