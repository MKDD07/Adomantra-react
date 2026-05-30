import React, { useEffect, useRef } from "react";
import "./experience-card.scss";

// Inject Swiper Stylesheet dynamically via CDN
const SwiperStyles = () => (
  <>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css" />
    <script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js" async></script>
  </>
);

export interface ExperienceItem {
  icon: string;
  label: string;
  value: string;
}

export interface ExperienceCardProps {
  items?: ExperienceItem[];
}

const defaultItems: ExperienceItem[] = [
  { icon: "fas fa-users", label: "Happy Clients", value: "500+" },
  { icon: "fas fa-award", label: "Industry Expertise", value: "20+" },
  { icon: "fas fa-bullhorn", label: "Active Campaigns", value: "400+" },
  { icon: "fas fa-eye", label: "Monthly Impressions", value: "100B+" },
  { icon: "fas fa-mouse-pointer", label: "Monthly Clicks", value: "800M+" },
  { icon: "fas fa-play-circle", label: "Monthly Video Views", value: "1B+" }
];

export const ExperienceCard: React.FC<ExperienceCardProps> = ({ items = defaultItems }) => {
  const swiperContainerRef = useRef<HTMLDivElement>(null);
  const swiperInstanceRef = useRef<any>(null);

  useEffect(() => {
    const initSwiper = () => {
      // @ts-ignore
      if (window.innerWidth < 768) {
        // @ts-ignore
        if (!swiperInstanceRef.current && window.Swiper && swiperContainerRef.current) {
          // @ts-ignore
          swiperInstanceRef.current = new window.Swiper(swiperContainerRef.current, {
            effect: 'cards',
            grabCursor: true,
            centeredSlides: true,
            autoplay: {
              delay: 2000,
              disableOnInteraction: false,
            },
            loop: false,
            cardsEffect: {
              perSlideOffset: 5,
              perSlideRotate: 1,
              rotate: true,
              slideShadows: false,
            },
          });
        }
      } else {
        if (swiperInstanceRef.current) {
          swiperInstanceRef.current.destroy(true, true);
          swiperInstanceRef.current = null;
        }
      }
    };

    const setupSwiper = () => {
      initSwiper();
      window.addEventListener("resize", initSwiper);
    };

    // @ts-ignore
    if (window.Swiper) {
      setupSwiper();
    } else {
      const handleScriptLoad = () => setupSwiper();
      window.addEventListener("load", handleScriptLoad);
      const interval = setInterval(() => {
        // @ts-ignore
        if (window.Swiper) {
          setupSwiper();
          clearInterval(interval);
        }
      }, 100);

      return () => {
        window.removeEventListener("load", handleScriptLoad);
        window.removeEventListener("resize", initSwiper);
        clearInterval(interval);
        if (swiperInstanceRef.current) {
          swiperInstanceRef.current.destroy(true, true);
          swiperInstanceRef.current = null;
        }
      };
    }

    return () => {
      window.removeEventListener("resize", initSwiper);
      if (swiperInstanceRef.current) {
        swiperInstanceRef.current.destroy(true, true);
        swiperInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div className="experience-section counter-wrapper-box section-spacing-bottom rr-container-1800 fade-anim grc-12">
      <SwiperStyles />

      {/* Desktop grid (>= 768px) */}
      <div className="row g-5 justify-content-between grc-lg grc-none">
        {items.map((item, index) => (
          <div className="features-item ado-dark grc-2 grc-lg-4 pr" key={index}>
            <i className={item.icon}></i>
            <p className="text">{item.label}</p>
            <div className="number t-counter h3">{item.value}</div>
          </div>
        ))}
      </div>

      {/* Mobile Swiper cards (< 768px) */}
      <div className="funfact-swiper-wrap d-md-none">
        <div className="swiper funfact-swiper" ref={swiperContainerRef}>
          <div className="swiper-wrapper">
            {items.map((item, index) => (
              <div className="swiper-slide" key={index}>
                <div className="ffi funfact-card pr original-white">
                  <i className={item.icon}></i>
                  <p className="text">{item.label}</p>
                  <div className="number t-counter h3">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="swiper-pagination funfact-swiper-pagination"></div>
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;