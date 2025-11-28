$(function(){
	// メインビジュアルスライドショー
	$('#mainVisuals').slick({
		autoplay: true,
		autoplaySpeed : 4000,
		pauseOnFocus: false,
		pauseOnHover: false,
		pauseOnDotsHover: false,
		dots: false,
		arrows: false,
		infinite: true,
		speed: 1000,
		fade: true,
		cssEase: 'linear'
	});
	// お知らせを畳んでおく
	$(".newsItem:nth-child(n+4)").hide();
	$("#news").append('<p><a>More &rarr;</a></p>');
	$("#news p a").css({
		'cursor': 'pointer',
		'transition': 'all 0.2s ease',
	});
	$("#news p a").hover(function(){
		$(this).css({
			'text-shadow':'var(--color-corporate) 0 0 2px',
			'text-decoration':'underline',
		});
	},function(){
		$(this).css({
			'text-shadow':'none',
			'text-decoration':'none',
		});
	});
	$("#news p a").click(function(){
		$(".newsItem").fadeIn(1000, function(){
			$("#news p").hide();
		});
		return false;
	});
});