import React, { useState, useEffect, useRef } from "react";
import "./statistic.scss";

export interface StatisticItem {
  title: string;
  number: string;
  prefix: string;
  description: string;
}

export interface StatisticProps {
  items?: StatisticItem[];
  subtitle?: string;
  title?: React.ReactNode;
}

const defaultItems: StatisticItem[] = [
  {
    title: "OUR GROWTH",
    number: "230",
    prefix: "K",
    description: "We shipped our first copilot in 7 weeks and cut support tickets by 31%. The eval dashboards made every decision obvious."
  },
  {
    title: "UPTIME FOR KEY FLOWS",
    number: "95",
    prefix: "%",
    description: "High reliability infrastructure ensuring continuous availability and smooth customer experience under heavy load."
  },
  {
    title: "ON TIME DELIVERY",
    number: "99",
    prefix: "%",
    description: "Consistent sprint deliveries and project milestones met with strict quality control and zero downtime deployments."
  }
];

export const Statistic: React.FC<StatisticProps> = ({
  items = defaultItems,
  subtitle = "Our Achievements",
  title = (
    <>
      Human-centered <br />
      AI, built for <br />
      production
    </>
  ),
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let timer: any;

    function initSwiper() {
      if (typeof window !== "undefined" && (window as any).Swiper && containerRef.current) {
        swiperRef.current = new (window as any).Swiper(containerRef.current, {
          loop: true,
          autoplay: {
            delay: 4000,
            disableOnInteraction: false,
          },
          navigation: {
            nextEl: ".next-2",
            prevEl: ".prev-2",
          },
          on: {
            slideChange: (swiper: any) => {
              setActiveIndex(swiper.realIndex);
            },
          },
        });
        clearInterval(timer);
      }
    }

    timer = setInterval(initSwiper, 100);

    return () => {
      clearInterval(timer);
      if (swiperRef.current) {
        swiperRef.current.destroy(true, true);
      }
    };
  }, []);

  return (
    <div className="section-statistic">
      <div className="line"></div>

      <div className="container rr-container-1800" style={{ margin: "0 auto" }}>
        <div className="grc">
          <div className="grc-6">
            <div className="heading-section mb-48">
              <div className="section-heading__wrap_3">
                <h4 className="section__subtitle mb-5">
                  <span></span>
                  {subtitle}
                </h4>
              </div>

              <h2 className="heading-title text-white effectFade fadeRotateX">
                {title}
              </h2>
            </div>
          </div>

          <div className="grc-6">
            <div className="statistic-slider">
              <div
                className="container-image pa d-md-block d-none"
                style={{
                  width: "500px",
                  mixBlendMode: "lighten",
                  bottom: 0,
                  left: "30px",
                  position: "absolute",
                }}
              >
                <span className="pr w-100 h-100" style={{ display: "block" }}>
                  <img
                    src="/assets/imgs/faq/statistical_under.webp"
                    alt="Statistic background illustration"
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      width: "100%",
                      height: "auto",
                      zIndex: 1,
                    }}
                  />

                  <img
                    src="/assets/imgs/faq/statistical_above.webp"
                    alt="Floating decorative illustration"
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      width: "100%",
                      height: "auto",
                      zIndex: 2,
                      animation: "floatY 3s ease-in-out infinite",
                      willChange: "transform",
                    }}
                  />
                </span>
              </div>

              <h3 className="heading-text effectFade fadeUp">
                {items[activeIndex]?.description}
              </h3>

              <div ref={containerRef} className="swiper swiper-progressbar">
                <div className="group-slider effectFade fadeUp">
                  <div className="group-btn-slider">
                    <div className="inner-nav-btn prev-2">
                      <i className="fa-solid fa-angle-left"></i>
                    </div>

                    <div className="inner-nav-btn next-2">
                      <i className="fa-solid fa-angle-right"></i>
                    </div>
                  </div>
                </div>

                <div className="swiper-wrapper">
                  {items.map((item, idx) => (
                    <div key={idx} className="swiper-slide">
                      <div className="title fw-semibold text-body-1">
                        {item.title}
                      </div>

                      <div className="statistic-number">
                        <span className="number text-white fw-semibold">
                          {item.number}
                        </span>
                        <span className="prefix text-brand">{item.prefix}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistic;