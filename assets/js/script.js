$(function(){
	// ロードしたらメニューを閉じる
	$('[name="menu"]').prop('checked', false);
	closeMenu();

	// ハンバーガーメニュー開閉時
	$('[name="menu"]').change(function(){
		if( $(this).prop('checked') ){
			openMenu();
		} else{
			closeMenu();
		}
	});

	// ウィンドウ幅が広がったらメニューを閉じる
	$(window).resize(function () {
		const width = $(window).width();
		if (width > 700) {
			$('[name="menu"]').prop('checked', false);
			closeMenu();
		}
	});

	// メニューを開く
	function openMenu(){
		$("h1, [name='menu']").css({
				'z-index': '10',
			});
			$("footer p").css({
				'position': 'fixed',
				'bottom': '20px',
				'left': '0',
				'width': '100%',
				'margin': '0 auto',
				'color': 'var(--color-bk)',
				'z-index': '100',
			});
			$("nav ul, footer p").css('opacity', '0');
			$("nav ul, footer p").animate({'opacity':'1'}, 250);
			const isHome = $("body").attr('id')=="home";
			$("label[for='menu'] img").attr('src', isHome?'assets/images/nav_close.png':'../assets/images/nav_close.png');
	}
	// メニューを閉じる
	function closeMenu(){
		$("footer p").css({
			'position': 'static',
			'width': 'auto',
			'margin': '0',
			'color': 'var(--color-wh)',
			'z-index': 'auto',
		});
		const isHome = $("body").attr('id')=="home";
		$("label[for='menu'] img").attr('src', isHome?'assets/images/nav.png':'../assets/images/nav.png');
	}
});