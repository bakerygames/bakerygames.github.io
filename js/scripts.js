/*!
* Start Bootstrap - Resume v7.0.6 (https://startbootstrap.com/theme/resume)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-resume/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', event => {

    // Activate Bootstrap scrollspy on the main nav element
    const sideNav = document.body.querySelector('#sideNav');
    if (sideNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#sideNav',
            rootMargin: '0px 0px -40%',
        });
    };

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

    const slideshow = document.querySelector('.project-slideshow');
    if (slideshow) {
        const slides = Array.from(slideshow.querySelectorAll('.slide'));
        const dots = Array.from(slideshow.querySelectorAll('.slide-dot'));
        let activeSlide = 0;
        let timer;

        const showSlide = (index) => {
            activeSlide = (index + slides.length) % slides.length;
            slides.forEach((slide, slideIndex) => {
                slide.classList.toggle('active', slideIndex === activeSlide);
            });
            dots.forEach((dot, dotIndex) => {
                dot.classList.toggle('active', dotIndex === activeSlide);
            });
        };

        const restartTimer = () => {
            window.clearInterval(timer);
            timer = window.setInterval(() => showSlide(activeSlide + 1), 5000);
        };

        slideshow.querySelector('.slide-prev').addEventListener('click', () => {
            showSlide(activeSlide - 1);
            restartTimer();
        });
        slideshow.querySelector('.slide-next').addEventListener('click', () => {
            showSlide(activeSlide + 1);
            restartTimer();
        });
        dots.forEach((dot, dotIndex) => {
            dot.addEventListener('click', () => {
                showSlide(dotIndex);
                restartTimer();
            });
        });

        slideshow.addEventListener('mouseenter', () => window.clearInterval(timer));
        slideshow.addEventListener('mouseleave', restartTimer);
        restartTimer();
    }

});
