/**********************************
@ common
**********************************/
var main = {
	visualBanner : null,
	init : function(){		

		if($('.main_visual').length > 0){
			main.visualBanner = new Swiper('.main_visual_slide', {
				speed:600,
				slideToClickedSlide:true,
				centeredSlides: true,
				paginationClickable: true,
				loop:true,
				pagination:{
					el : '.main_visual_page'	
				},
				autoplay:{
					delay:5000,
					disableOnInteraction:false
				},
				on : {
					slideChange : function(swiper){
						
					}
				}
			});
		}		
	}
}


var common = {
	
	stageData					:	{_y : 0 , _w : 0 , _h : 0},			// page information data
	agent							:	null,										// check media(true:PC & false:MOBILE)
	btnTopFlag					:	false,										// button top flag
	
	
	//common init
    init: function () {		

		$('body').addClass(common.getDevice());
		//alert(common.getDevice());

		//side check
		//$('.all_service').find('> li').each(function(){
		//	if($(this).find('.snb').length > 0){
		//		$(this).addClass('second');
		//		$(this).find('> a').attr('href' , 'javascript:;');
		//	}
		//});	

		//$('.all_service').find('.second').on('click' , function(){
		//	if($(this).hasClass('open')){
		//		$(this).removeClass('open');
		//		$(this).find('.snb').stop(true).slideUp(350);
		//	}else{
		//		$(this).addClass('open');
		//		$(this).find('.snb').stop(true).slideDown(350);
		//	}
		//});
			
		this.setStageData();
		this.scroll();
		this.resize();

	},

	scrollchFadeIn : function(){
		$(window).scroll(function() {
		  $('.fadeObj').each( function(i){
			var bottom_of_object = $(this).position().top + $(this).outerHeight();
			var bottom_of_window = $(window).scrollTop() + $(window).height();
			if( bottom_of_window > bottom_of_object ){
				$(this).animate({top:'0',opacity:1},500);        
			}
		  }); 
		});
	},

	//common scroll
	scroll : function(){
		this.setStageData();		
		this.scrollchFadeIn();
		
	},
	
	//common resize
	resize : function(){
		this.setStageData();
		this.scroll();

	},

	// side tab sort
	sideSort : function(_t){
		var _tabTarget = $(_t);
		var _tabParent = _tabTarget.parent();
		_tabParent.addClass('actived').siblings().removeClass('actived');

		$('.side_content').find('> div').eq(_tabParent.index()).show().siblings().hide();

	},

	//line tab content sort
	tabSort : function(_t){
		var _target = $(_t);
		var _parent = _target.parents('ul').next();
		_target.parent().addClass('actived').siblings().removeClass('actived');
		_parent.find('> div').eq(_target.parent().index()).show().siblings().hide();

		return false;
	},

	//tab content sort
	tabContentSort : function(_t){
		var _target = $(_t);
		var _parent = _target.parents('.tab_wrap');
		_target.parent().addClass('actived').siblings().removeClass('actived');
		_parent.find('.tab_data > div').eq(_target.parent().index()).show().siblings().hide();

		return false;
	},
	
	//all menu click event
	allMenuOpen : function(){
		var _parent = $('#header');
		if(_parent.hasClass('open')){
			$('html').removeClass('fix');
			_parent.removeClass('open');
		}else{
			_parent.addClass('open');
			$('html').addClass('fix');
		}
			
	},

	//accordion result click event
	accordionResultHandler : function(_target){
		var _parent = $(_target).parent();
		if(_parent.hasClass('open')){
			_parent.removeClass('open');
			_parent.find('.data').stop(true).slideUp(350);
		}else{
			_parent.addClass('open');
			_parent.find('.data').stop(true).slideDown(350);
		}
	},

	//swiper tab active sort
	swiperSortTab : function(){
		if($('.sub_page_tab').length){
			$('.sub_page_tab').each(function(){
				var _scrollTarget = $(this).find('> ul');
				var _x = 0;
				var _i = 0;
				_scrollTarget.find('> li ').each(function(){
					if($(this).hasClass('actived')){
						_x = $(this).position().left;
						_i = $(this).index();
						//console.log(_x);
					
					}
				});
				_scrollTarget.scrollLeft(_x);
			});
		}
	},

	//accordion select
	accordionSelect : function(_t){
		var _target = $(_t);
		var _parent = _target.parents('.accordion_list');

		_parent.find('> li').each(function(){
			if($(this).index() == _target.parent().index()){
				if($(this).hasClass('open')){
					$(this).removeClass('open');
					$(this).find('.list_data').stop(true).slideUp(350);
				}else{
					$(this).addClass('open');
					$(this).find('.list_data').stop(true).slideDown(350);				
				}
			}else{
				$(this).removeClass('open');
				$(this).find('.list_data').stop(true).slideUp(350);
			}
		});
	},

	//page scroll top move
	scrollTop : function(){
		$('html,body').stop().animate({ scrollTop: 0 }, 600);
	},

	//stage data set
	setStageData : function(){
		common.stageData._y = $(window).scrollTop();
		common.stageData._w = $(window).width();
		common.stageData._h = $(window).height();
	},

	//open hover content Pop
	hoverContentOpen : function(_target){
		var _parent = $(_target).parents('.hover_content');
		_parent.find('.hover_pet').show();
	},

	//close hover content Pop
	hoverContentClose : function(_target){
		$(_target).parents('.hover_pet').hide();
	},

	//open Content Pop
	contentPopOpen : function(_class){
		$('.'+_class).stop(true).fadeIn(350).scrollTop(0);
		$('html').addClass('fix');
	},

	//open Content Pop
	contentPopExit : function(_class){
		$('.'+_class).stop(true).fadeOut(350);
		$('html').removeClass('fix');
	},

	//close Content Pop
	contentPopClose : function(_target){
		$(_target).parents('.pop_wrap').stop(true).fadeOut(350);
		$('html').removeClass('fix');
	},

	//open window Pop
	windowPopOpen : function(_url , _name , _width , _height){

		window.open(_url, _name , 'width='+_width+'px, height='+_height+'px, top=0, left=0, resizable=yes, scrollbars=yes, location=no,  toolbar=no, status=no, menubar=no');

	},

	//page scroll disable add event handler
	parentScrollDisable : function(){		
		$('body').on('scroll touchmove mousewheel', function(e){
			e.preventDefault();
			e.stopPropagation();
			return false;
		});
	},

	//page scroll enable add event handler
	parentScrollEnable : function(){
		$('body').off('scroll touchmove mousewheel');
	},

	//html parameter check (httpUrl?num=1&page=1)
	getParameter:function(key){
		var url = location.href;
		var spoint = url.indexOf("?");
		var query = url.substring(spoint, url.length);
		var keys = new Array;
		var values = new Array;
		var nextStartPoint = 0;
		while (query.indexOf("&", (nextStartPoint + 1)) > -1) {
			var item = query.substring(nextStartPoint, query.indexOf("&", (nextStartPoint + 1)));
			var p = item.indexOf("=");
			keys[keys.length] = item.substring(1, p);
			values[values.length] = item.substring(p + 1, item.length);
			nextStartPoint = query.indexOf("&", (nextStartPoint + 1));
		}
		item = query.substring(nextStartPoint, query.length);
		p = item.indexOf("=");
		keys[keys.length] = item.substring(1, p);
		values[values.length] = item.substring(p + 1, item.length);
		var value = "";
		for (var i = 0; i < keys.length; i++) {
			if (keys[i] == key) {
				value = values[i];
			}
		}
		return value;
	},

	//browser pc mobile check
	checkMedia:function(){
		var UserAgent = navigator.userAgent;
		var UserFlag = true;
		if (UserAgent.match(/iPhone|iPad|iPod|Android|Windows CE|BlackBerry|Symbian|Windows Phone|webOS|Opera Mini|Opera Mobi|POLARIS|IEMobile|lgtelecom|nokia|SonyEricsson/i) != null || UserAgent.match(/LG|SAMSUNG|Samsung/) != null) UserFlag = false
		return UserFlag
	},

	//get html scroll width
	getScrollBarWidth : function () {
		var inner = document.createElement('p');
		inner.style.width = "100%";
		inner.style.height = "200px";

		var outer = document.createElement('div');
		outer.style.position = "absolute";
		outer.style.top = "0px";
		outer.style.left = "0px";
		outer.style.visibility = "hidden";
		outer.style.width = "200px";
		outer.style.height = "150px";
		outer.style.overflow = "hidden";
		outer.appendChild (inner);

		document.body.appendChild (outer);
		var w1 = inner.offsetWidth;
		outer.style.overflow = 'scroll';
		var w2 = inner.offsetWidth;
		if (w1 == w2) w2 = outer.clientWidth;

		document.body.removeChild (outer);

		return (w1 - w2);
	},

	getDevice : function(){
		var _device = "";
		var varUA = navigator.userAgent.toLowerCase(); //userAgent 값 얻기 
		if (varUA.match('android') != null) { 
			//안드로이드 일때 처리
			_device = 'android';
		} else if (varUA.indexOf("iphone")>-1||varUA.indexOf("ipad")>-1||varUA.indexOf("ipod")>-1) { 
			//IOS 일때 처리
			_device = 'ios';
		 
		} else { 
			//아이폰, 안드로이드 외 처리
			_device = 'none';
		}

		return _device;

	}
};

//fileChange Event
function fileChange(_target){
	var _t = $(_target);
	var _val = _t.val();
	_t.siblings("input[type='text']").val(_val);
}


/******************************************************
@ Init
******************************************************/
$(function () {
	common.init();
	main.init();

});



/******************************************************
@ Document Ready
******************************************************/
$(document).ready(function () {	

});



/******************************************************
@ Window Load
******************************************************/
$(window).on("load",function () {
	common.swiperSortTab();
});



/******************************************************
@ Window Scroll
******************************************************/
$(window).on("scroll",function () {
	
	common.scroll();
	
});

/******************************************************
@ content_tab
******************************************************/
$(document).on("click",".content_tab", function(){
	var _target = $(this);
	var _parent = _target.parents('.tab').next();
	_target.parent().addClass('on').siblings().removeClass('on');
	_parent.find('> div').eq(_target.parent().index()).show().siblings().hide();

	return false;
});

/******************************************************
@ Window Resize
******************************************************/
$(window).on("resize",function () {

	common.resize();

});

// 상단 시험접수 버튼 고정
$(function() {
	
	$(window).scroll(function() {
		if ($(window).scrollTop()>($("#footer").offset().top - $(window).height())) { 
			$(".btn_payment").removeClass("fx_b");
		} else {
			$(".btn_payment").addClass("fx_b");
		}
	})
		
});

function agreeOpen(_target){
	if($(_target).hasClass('open')){
		$(_target).removeClass('open');
	}else{
		$(_target).addClass('open');
	}
}

function groupAgreeOpen(_target){
	var _parent = $(_target).parents('.group_agree_cell');
	if(_parent.hasClass('open')){
		_parent.removeClass('open');
	}else{
		_parent.addClass('open');
	}
}

function companyInfo() {
	var companyText = document.getElementById( "companyText" );
	var companyDesc = document.getElementById( "companyDesc" );
	
	if ( companyDesc.style.display == "none" ) {
		companyText.className = "close";
		companyDesc.style.display = "";
	}
	else {
		companyText.className = "more";
		companyDesc.style.display = "none";
	}
}