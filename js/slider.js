$('.slider').slick({
  dots: true,
  infinite: true,
  speed: 200,
  slidesToShow: 1,
  arrows: true,
  adaptiveHeight: true,
  autoplay: true,
  prevArrow: '<button class="slick-prev"><svg viewBox="0 0 200 367" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M183.333 350L16.6667 183.333L183.333 16.6667" stroke-width="33.3333" stroke-linecap="round" stroke-linejoin="round" stroke="#fff"/></svg></button>',
  nextArrow: '<button class="slick-next"><svg viewBox="0 0 197 364" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15 15L181.667 181.667L15 348.333" stroke-width="30" stroke-linecap="round" stroke-linejoin="round" stroke="#fff"/></svg></button>',
});