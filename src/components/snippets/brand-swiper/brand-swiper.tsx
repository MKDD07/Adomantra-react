import React, { useEffect, useRef } from "react";
import { Heading } from "../heading";
import "./brand-swiper.scss";

// Inject Swiper Stylesheet dynamically via CDN
const SwiperStyles = () => (
  <>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css" />
    <script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js" async></script>
  </>
);

export const BrandSwiper: React.FC = () => {
  const swiperContainerRef = useRef<HTMLDivElement>(null);

  const brands = [
    "brand-thumb1_1.png",
    "brand-thumb1_2.png",
    "brand-thumb1_3.png",
    "brand-thumb1_4.png",
    "brand-thumb1_5.png",
    "brand-thumb1_6.png",
    "brand-thumb1_7.png",
    "brand-thumb1_8.png",
    "brand-thumb1_9.png",
    "brand-thumb1_10.png",
    "brand-thumb1_11.png",
  ];

  useEffect(() => {
    const initializeSwiper = () => {
      // @ts-ignore
      if (window.Swiper && swiperContainerRef.current) {
        // @ts-ignore
        new window.Swiper(swiperContainerRef.current, {
          spaceBetween: 30,
          speed: 500,
          loop: true,
          centeredSlides: true,
          autoplay: {
            delay: 2000,
            disableOnInteraction: false,
          },
          breakpoints: {
            1199: { slidesPerView: 7 },
            991: { slidesPerView: 5 },
            767: { slidesPerView: 4 },
            575: { slidesPerView: 3 },
            0: { slidesPerView: 2 },
          },
        });
      }
    };

    // If Swiper script is already loaded, init immediately. Otherwise, wait for it.
    // @ts-ignore
    if (window.Swiper) {
      initializeSwiper();
    } else {
      const handleScriptLoad = () => initializeSwiper();
      window.addEventListener('load', handleScriptLoad);
      // Fallback check if window load already fired
      const interval = setInterval(() => {
        // @ts-ignore
        if (window.Swiper) {
          initializeSwiper();
          clearInterval(interval);
        }
      }, 100);

      return () => {
        window.removeEventListener('load', handleScriptLoad);
        clearInterval(interval);
      };
    }
  }, []);

  return (
    <div className="rr-container-1800">
      <SwiperStyles />

      <Heading
        align="right"
        subtitle="Elite Partnerships"
        title={
          <>
            Where Innovation <r>Meets Trust</r>
          </>
        }
        description="We partner with leading platforms to craft refined, high-performance digital experiences that position your brand at the forefront of innovation and excellence."
      />
      <div className="brand-area6-wrapper">
        {/* Standard HTML structural layout Swiper expects */}
        <div className="swiper brand-slider6" ref={swiperContainerRef}>
          <div className="swiper-wrapper">
            {brands.map((brand, index) => (
              <div className="swiper-slide" key={index}>
                <div className="brand-area6__image">
                  <img
                    src={`assets/imgs/official-partners/${brand}`}
                    alt={`brand-${index + 1}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandSwiper;