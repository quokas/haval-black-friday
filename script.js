if (typeof jQuery !== 'undefined' && !jQuery.isArray) {
    jQuery.isArray = Array.isArray;
}

$(document).ready(function () {
    $('.card__color-dot').on('click', function () {
        const card = $(this).closest('.card');

        // Переключаем обводку активного цвета
        card.find('.card__color-dot').removeClass('card__color-dot--active');
        $(this).addClass('card__color-dot--active');

        const colorIndex = $(this).index();
        const isM6 = card.find('.card__title').text().includes('M6');

        let newImgPath = '';
        if (isM6) {
            if (colorIndex === 0) newImgPath = 'image/car-m6-white.png';
            if (colorIndex === 1) newImgPath = 'image/car-m6-black.png';
            if (colorIndex === 2) newImgPath = 'image/car-m6-silver.png';
        } else {
            if (colorIndex === 0) newImgPath = 'image/car-dargo-orange.png';
            if (colorIndex === 1) newImgPath = 'image/car-dargo-black.png';
            if (colorIndex === 2) newImgPath = 'image/car-dargo-gray.png';
            if (colorIndex === 3) newImgPath = 'image/car-dargo-white.png';
        }

        // Плавно подменяем картинку
        if (newImgPath) {
            card.find('.card__image').fadeOut(120, function () {
                $(this).attr('src', newImgPath).fadeIn(120);
            });
        }
    });


    let mySwiper = undefined;

    function handleCatalogSlider() {
        const screenWidth = $(window).width();

        if (screenWidth <= 768 && mySwiper === undefined) {
            mySwiper = new Swiper('.catalog-swiper', {
                slidesPerView: 1,
                spaceBetween: 20,
                loop: false,
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true,
                },
            });
        } else if (screenWidth > 768 && mySwiper !== undefined) {
            mySwiper.destroy(true, true);
            mySwiper = undefined;
            $('.catalog-swiper .swiper-wrapper').removeAttr('style');
            $('.catalog-swiper .swiper-slide').removeAttr('style');
        }
    }

    handleCatalogSlider();

    $(window).on('resize', function () {
        handleCatalogSlider();
    });

    $('[data-fancybox]').fancybox({
        infobar: false,
        smallBtn: false,
        animationEffect: "fade"
    });

});
