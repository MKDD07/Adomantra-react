import React, { useEffect, useRef } from "react";
import "./Marque.scss";

export interface MarqueProps {
  items?: string[];
  fillColor?: string;
  strokeColor?: string;
  strokeWidth?: string;
  backgroundColor?: string;
  // Added a prop to select which design to render (defaults to 1)
  variant?: 1 | 2; 
}

const defaultItems = [
  "strategy",
  "SEO",
  "branding",
  "PPC",
  "analytics",
  "social media",
  "performance",
  "content marketing",
  "lead generation",
  "CTV ads",
  "GEO optimization",
  "conversion",
  "programmatic",
  "digital growth",
];

// Swiper styles and script injector helper
const SwiperStyles = () => (
  <>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css" />
    <script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js" async></script>
  </>
);

const firstSliderTexts = [
  "Innovating digital advertising to reach the unimaginable",
  "Innovating digital advertising to reach the unimaginable",
  "Innovating digital advertising to reach the unimaginable",
  "Innovating digital advertising to reach the unimaginable",
  "Innovating digital advertising to reach the unimaginable",
  "Innovating digital advertising to reach the unimaginable",
  "Innovating digital advertising to reach the unimaginable",
  "Innovating digital advertising to reach the unimaginable",
];

const secondSliderTexts = [
  "Pioneering programmatic and CTV solutions for global brands",
  "Data-driven strategies turning bold ideas into powerful results",
  "Pioneering programmatic and CTV solutions for global brands",
  "Data-driven strategies turning bold ideas into powerful results",
  "Pioneering programmatic and CTV solutions for global brands",
  "Data-driven strategies turning bold ideas into powerful results",
  "Pioneering programmatic and CTV solutions for global brands",
  "Data-driven strategies turning bold ideas into powerful results",
];

export const Marque: React.FC<MarqueProps> = ({
  items = defaultItems,
  fillColor = "#1a1f25",
  strokeColor = "#1a1f25",
  strokeWidth = "2px",
  backgroundColor = "transparent",
  variant = 1, // Defaulting to design 1
}) => {
  const swiper1Ref = useRef<HTMLDivElement>(null);
  const swiper2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (variant !== 2) return;

    let swiper1Instance: any = null;
    let swiper2Instance: any = null;

    const initializeSwiper = () => {
      // @ts-ignore
      if (window.Swiper) {
        // @ts-ignore
        swiper1Instance = new window.Swiper(swiper1Ref.current, {
          slidesPerView: "auto",
          spaceBetween: 50,
          speed: 15000,
          loop: true,
          allowTouchMove: false,
          autoplay: {
            delay: 1,
            disableOnInteraction: false,
          },
        });

        // @ts-ignore
        swiper2Instance = new window.Swiper(swiper2Ref.current, {
          slidesPerView: "auto",
          spaceBetween: 50,
          speed: 18000,
          loop: true,
          allowTouchMove: false,
          autoplay: {
            delay: 1,
            disableOnInteraction: false,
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
        if (swiper1Instance) swiper1Instance.destroy(true, true);
        if (swiper2Instance) swiper2Instance.destroy(true, true);
      };
    }

    return () => {
      if (swiper1Instance) swiper1Instance.destroy(true, true);
      if (swiper2Instance) swiper2Instance.destroy(true, true);
    };
  }, [variant]);

  // --- DESIGN 2 ---
  if (variant === 2) {
    return (
      <section 
        className="text-slider-area section-spacing ovh" 
        style={{ backgroundColor }}
      >
        <SwiperStyles />
        <div className="text-slider-box">
          <div className="swiper text-slide__active" ref={swiper1Ref}>
            <div className="swiper-wrapper">
              {firstSliderTexts.map((text, idx) => (
                <div className="swiper-slide" key={idx}>
                  <div className="text-slider-content">
                    <div className="text h4">{text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-slider-box-2">
          <div className="swiper text-slide__active" ref={swiper2Ref}>
            <div className="swiper-wrapper">
              {secondSliderTexts.map((text, idx) => (
                <div className="swiper-slide" key={idx}>
                  <div className="text-slider-content">
                    <div className="text h4">{text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // --- DESIGN 1 (Default) ---
  return (
    <div
      className="marque-section6 section-spacing"
      style={{ backgroundColor }}
    >
      <div className="marquee-wrapper text-slider-1">
        <div className="marquee-inner to-left">
          <ul className="marqee-list d-fl">
            <li className="marquee-item">
              {items.map((item, index) => {
                const isFill = index % 2 === 0;

                return (
                  <span
                    key={`first-${index}`}
                    className={
                      isFill
                        ? "text-slider-3 original-theme"
                        : "text-slider-4 original-theme"
                    }
                    style={
                      isFill
                        ? {
                            color: fillColor,
                          }
                        : {
                            color: "transparent",
                            WebkitTextStroke: `${strokeWidth} ${strokeColor}`,
                          }
                    }
                  >
                    {item}
                  </span>
                );
              })}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Marque;