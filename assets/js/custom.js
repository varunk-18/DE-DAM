

//-------------------------header-sticky-js-start--------------

    $(window).scroll(function(){
        if ($(this).scrollTop() > 90) {
            $('header').addClass('sticky-header');
        } else {
            $('header').removeClass('sticky-header');
        }
    });

//------------------------header-sticky-js-end------------------



//--------------------------toggle-btn-js------------------------

    $(".navbar-toggler").click(function(){
        $(this).toggleClass('navbar-closed');
        $("#collapsibleNavbar").toggleClass('active');
        $("html").toggleClass("myClass");

      });


//-----------------------toggle-btn-js------------------------



//----------------------active-class-js-start-----------------

     jQuery(function($) {
        var path = window.location.href; 
        $('header a.nav-link').each(function() {
        if (this.href === path) {
        $(this).addClass('active');
          }
        });
    });

//----------------------active-class-js-end-------------------

// ------section-smooth-scroll-js-start-----------
  $('.scrollTo').click(function(){
	    $('html, body').animate({
	        scrollTop: $( $(this).attr('href') ).offset().top - 300
	    }, 1000);
	    return false;
	});
// ------section-smooth-scroll-js-end-----------    





//-----------------------owl-js-start--------------------------
function initOwlSlider(selector, options = {}) {
  const $owl = $(selector);

  $owl.owlCarousel({
    items: 4.5,
    loop: true,
    margin: options.margin ?? 10,
    center: true,
    nav: false,
    dots: true,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    responsive: options.responsive
  });

  $owl.on('initialized.owl.carousel changed.owl.carousel', function (event) {
    const index = event.item.index;
    $owl.find('.owl-item').removeClass('show');
    $owl.find('.owl-item').eq(index - 1).addClass('show');
    $owl.find('.owl-item').eq(index + 1).addClass('show');
  });
}
initOwlSlider('.hero_slider', {
  margin: 10,
  responsive: {
    0: { items: 3.5, margin: 8 },
    577: { items: 4 },
    767: { items: 4.2 },
    1000: { items: 4.5 }
  }
});
initOwlSlider('.aanabod_slider', {
  margin: 0,
  responsive: {
    0: { items: 1.6, margin: 6 },
    577: { items: 2 },
    767: { items: 3.2 },
    1200: { items: 3.6 },
    1400: { items: 4.2 },
    1700: { items: 4.8 }
  }
});

$('.fitter_slider').owlCarousel({
    loop:6.2,
    loop: true,
    margin: 10,
    center: true,
    nav: false,
    dots: true,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause:true,
    responsive: {
        0: { items: 1.5, margin:8 },
        576: { items: 2.5},
        767: { items: 3.5 },
        991: { items: 3.8 },
        1200: { items: 4.5 },
        1400: { items: 5.5 },
        1699: { items: 6.2 }
    }
});

var testimonial = $('.testimonial_slider');
testimonial.owlCarousel({
    items: 3,
    loop: false,
    margin: 10,
    nav:false,
    navText:['<i class="fa-solid fa-chevron-left"></i>', '<i class="fa-solid fa-chevron-right"></i>'],
    dots: true,
    dotsEach: true,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    responsive: {
        0: {
            items: 1.1,
            center:true
        },
        450: {
            items: 1.3,
            center:true
        },
        576: {
            items: 2
        },
        1200: {
            items: 3
        },
        1200: {
            margin: 15
        }
    }

});
testimonial.on('mousewheel', '.owl-stage', function (e) {
    if (e.originalEvent.wheelDelta > 0) {
        testimonial.trigger('prev.owl');
    } else {
        testimonial.trigger('next.owl');
    }
    e.preventDefault();
});
//-----------------------owl-js-end--------------------------