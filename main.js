// Swiper about section

const apiURL = "https://onepixelsoft.com/home-projects";

// Fetch API data
async function apiData() {
    try {
        const res = await fetch(apiURL);
        const data = await res.json();
        return data.data;
    } catch (error) {
        console.log("API data project error:", error);
        return [];
    }
}

async function aboutSwiper() {
    const swiperWrapper = document.querySelector(".seo-dubai-about-project-info-larged-swiper .swiper-wrapper");
    const swiperOverlayBlack = document.querySelector(".seo-dubai-about-project-info-larged-swiper .seo-dubai-overlay-black .seo-dubai-overlay-black-text");
    const swiperSmall = document.querySelector(".seo-dubai-about-project-info-larged-swiper .seo-dubai-overlay-black .seo-dubai-small-swiper-js");
    if (!swiperWrapper) return;

    const aboutSwiperData = await apiData();
    console.log(aboutSwiperData);

    // Clear previous slides if any
    swiperWrapper.innerHTML = "";
    if (swiperOverlayBlack) swiperOverlayBlack.innerHTML = "";
    if (swiperSmall) swiperSmall.innerHTML = "";

    // Add slides
    aboutSwiperData.forEach(item => {
        item.projects.forEach((item2) => {
            const slide = document.createElement("div");
            const overlayBlack = document.createElement("div");
            const overLayswiperSmall = document.createElement("div");

            overLayswiperSmall.className = "swiper-slide";

            overlayBlack.innerHTML = `
                <h1>${item2.project_name}</h1>
                <p>${item2.about_project}</p>
            `;

            slide.className = "swiper-slide";
            slide.innerHTML = `
                <img 
                 src="/asstes/images/project/${item2.project_img}"
                 class="h-100 w-100 object-fit-cover" 
                 alt="Project Image" 
                 />`;
            swiperWrapper.appendChild(slide);
            swiperWrapper.appendChild(overlayBlack);
            swiperWrapper.appendChild(overLayswiperSmall);
        });
    });

    // Initialize Swiper
    new Swiper(".seo-dubai-about-project-info-larged-swiper", {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: { delay: 3000 },
        pagination: {
            el: ".swiper-pagination",
            clickable: false,
        },
        breakpoints: {
            768: { slidesPerView: 1 },
            1024: { slidesPerView: 1 }
        }
    });
}

function CaseSwiper() {
    var swiper = new Swiper(".seo-dubai-mySwiper", {
        slidesPerView: 2,        // Number of slides to show at a time
        spaceBetween: 30,        // Gap between slides
        freeMode: true,          // Smooth scroll
        grabCursor: true,        // Cursor changes to grab
        mousewheel: true,        // Scroll with mouse wheel
        scrollbar: {
            el: ".swiper-scrollbar",
            hide: true,
        },
        breakpoints: {
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 2 },
        },
    });
}
function HeroBrandsSwiper() {
  var swiper = new Swiper(".seo-dubai-brands-logo-swiper", {
    slidesPerView: 5,     // ek baar me kitne logo dikhane hain
    spaceBetween: 10,     // gap between logos
    loop: true,           // infinite loop
    autoplay: {
      delay: 2000,        // 2s me slide change
      disableOnInteraction: false,
    },
    breakpoints: {
      320: { slidesPerView: 1 },
      576: { slidesPerView: 1 },
      768: { slidesPerView: 4 },
      992: { slidesPerView: 5 },
    }
  });

}
function ClientSwiper() {
    document.addEventListener("DOMContentLoaded", () => {
        const slider = document.querySelector(".seo-dubai-video-slider");

        if (!slider) return;

        let isScrolling = false;

        // Slider Functionality
        const swiper = new Swiper(slider, {
            slidesPerView: "auto",
            centeredSlides: true,
            spaceBetween: 40,
            speed: 1000,
            allowTouchMove: true,
            on: {
                init: function () {
                    updateVideos(this);
                },
                slideChange: function () {
                    updateVideos(this);
                }
            },
            breakpoints: { 575: { spaceBetween: 90 } }
        });

        // Video Update
        function updateVideos(swiper) {
            const slides = swiper.slides;

            if (slides && slides.length) {
                slides.forEach((slide, index) => {
                    const video = slide.querySelector("video");

                    if (!video) return;

                    const isReady = video.readyState >= 3;

                    if (index === swiper.activeIndex) {
                        const playVideo = () => {
                            if (video.paused) video.play();

                            video.onended = () => {
                                video.currentTime = 0;
                                video.play();
                            };
                        };

                        if (isReady) {
                            setTimeout(playVideo, 250);
                        } else {
                            video.addEventListener("canplay", function handler() {
                                video.removeEventListener("canplay", handler);
                                setTimeout(playVideo, 250);
                            });
                        }
                    } else {
                        if (!video.paused && isReady) {
                            video.pause();
                        }
                    }
                });
            }
        }

        // Horizontal Scroll Functionality
        slider.addEventListener(
            "wheel",
            (event) => {
                const isHorizontalScroll = Math.abs(event.deltaX) > Math.abs(event.deltaY);

                if (!isHorizontalScroll) return;

                event.preventDefault();

                if (isScrolling || Math.abs(event.deltaX) < 30) return;

                isScrolling = true;

                if (event.deltaX > 0 && swiper) {
                    if (swiper.activeIndex === swiper.slides.length - 1) {
                        swiper.slideTo(0);
                    } else {
                        swiper.slideNext();
                    }
                } else {
                    if (swiper.activeIndex === 0) {
                        swiper.slideTo(swiper.slides.length - 1);
                    } else {
                        swiper.slidePrev();
                    }
                }

                setTimeout(() => (isScrolling = false), swiper.params.speed + 100);
            },
            { passive: false }
        );

        window.addEventListener("resize", () => {
            if (swiper) swiper.update();
        });
    });
}

ClientSwiper();
CaseSwiper();
aboutSwiper();

HeroBrandsSwiper()