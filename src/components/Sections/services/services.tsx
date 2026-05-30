import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { getGroupedServices, fetchPexelsImage, CategoryGroup, Service } from "./services-utils";
import "./services.scss";

// Swiper styles and script injector helper
const SwiperStyles = () => (
  <>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css" />
    <script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js" async></script>
  </>
);

export interface ServicesProps {
  layout?: "grid" | "swiper";
}

export const Services: React.FC<ServicesProps> = ({
  layout = "swiper",
}) => {
  const [imageUrls, setImageUrls] = useState<Record<string, string>>({});
  const [groupedServices, setGroupedServices] = useState<CategoryGroup[]>([]);
  const [isMobile, setIsMobile] = useState(false);
  const swiperInstances = useRef<any[]>([]);

  // Detect mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Use swiper on mobile regardless of layout setting
  const activeLayout = isMobile ? "swiper" : layout;

  useEffect(() => {
    const groups = getGroupedServices();
    setGroupedServices(groups);

    // Fetch images for all services asynchronously
    const allServices = groups.flatMap((g) => g.services);
    allServices.forEach(async (service) => {
      const query = `${service.title} digital marketing professional`;
      const url = await fetchPexelsImage(query);
      setImageUrls((prev) => ({
        ...prev,
        [service.id]: url,
      }));
    });
  }, []);

  useEffect(() => {
    if (groupedServices.length === 0 || activeLayout !== "swiper") {
      // Clean up Swipers if layout is grid
      swiperInstances.current.forEach((instance) => {
        if (instance && typeof instance.destroy === "function") {
          instance.destroy(true, true);
        }
      });
      swiperInstances.current = [];
      return;
    }

    const initializeSwipers = () => {
      // Destroy previous instances to avoid duplicate bindings
      swiperInstances.current.forEach((instance) => {
        if (instance && typeof instance.destroy === "function") {
          instance.destroy(true, true);
        }
      });
      swiperInstances.current = [];

      // @ts-ignore
      if (window.Swiper) {
        groupedServices.forEach((group, index) => {
          // @ts-ignore
          const swiper = new window.Swiper(`.category-swiper-${index}`, {
            slidesPerView: 1,
            spaceBetween: 30,
            grabCursor: true,
            loop: group.services.length > 2,
            speed: 800,
            autoplay: {
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            },
            navigation: {
              nextEl: `.next-${index}`,
              prevEl: `.prev-${index}`,
            },
            breakpoints: {
              768: { slidesPerView: 1 },
              1200: { slidesPerView: 2 },
            },
            observer: true,
            observeParents: true,
          });
          swiperInstances.current.push(swiper);
        });
      }
    };

    // Wait for Swiper script to load if not already present
    // @ts-ignore
    if (window.Swiper) {
      const timer = setTimeout(initializeSwipers, 200);
      return () => clearTimeout(timer);
    } else {
      const interval = setInterval(() => {
        // @ts-ignore
        if (window.Swiper) {
          initializeSwipers();
          clearInterval(interval);
        }
      }, 100);

      return () => {
        clearInterval(interval);
        swiperInstances.current.forEach((instance) => {
          if (instance && typeof instance.destroy === "function") {
            instance.destroy(true, true);
          }
        });
      };
    }
  }, [groupedServices, activeLayout]);

  const renderCard = (service: any, isGrid: boolean = false) => {
    const pexelsUrl = imageUrls[service.id] || "assets/imgs/service/services-card/service_0001.jpg";
    const keywords = typeof service.metaKeywords === "string" ? service.metaKeywords : "";
    const tags = (keywords || "Innovation, Security, Cloud")
      .split(",")
      .map((t: string) => t.trim())
      .filter((t: string) => t.length > 0)
      .slice(0, 3);

    const cardClass = isGrid ? "project-area7__grid" : "project-area7__card";

    if (isGrid) {
      return (
        <div className="features-card blog-section-5__item h-100 fl f-col p-3">
          <span className="position-relative px-2 py-3 w-auto">
            {service.category || "Services"} // Overview
          </span>
          <h3 className="blog-section-5__title original-black">
            <Link to={`/service-details?service=${service.slug}`}>{service.title}</Link>
          </h3>
          <div className="blog-thumb-wrap">
            <Link to={`/service-details?service=${service.slug}`}>
              <img
                src={pexelsUrl}
                alt={service.title}
                loading="lazy"
                className="grid-card-img"
              />
            </Link>
          </div>
          <div className="fl f-aic f-jcsb my-4">
            <div className="blog-section-5__meta">
              <p className="tag">
                {service.metaDescription}
              </p>
            </div>
            <div className="blog-section-5__icon">
              <Link
                to={`/service-details?service=${service.slug}`}
              >
                <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div
        className={`${cardClass} section-item overflow-hidden features-card p-0 h-100`}
        style={{ padding: "0 !important", margin: 0 }}
      >
        <div className="project-area7__card-content">
          <div className="project-area7__card-year">
            <i className={service.icon}></i>
          </div>
          <Link
            to={`/service-details?service=${service.slug}`}
            className="project-area7__card-title"
          >
            {service.title}
          </Link>
          <p
            className="project-area7__card-desc"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              height: "4.5em",
            }}
          >
            {service.metaDescription}
          </p>
          <div className="project-area7__card-tags">
            {tags.map((tag: string, tagIdx: number) => (
              <span
                className="project-area7__card-tag d-flex gap-2"
                key={tagIdx}
              >
                <div className="icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="19"
                    height="19"
                    viewBox="0 0 19 19"
                    fill="none"
                  >
                    <line
                      x1="9.5"
                      x2="9.5"
                      y2="7"
                      stroke="currentColor"
                    ></line>
                    <line
                      x1="9.5"
                      y1="12"
                      x2="9.5"
                      y2="19"
                      stroke="currentColor"
                    ></line>
                    <line
                      x1="12"
                      y1="9.5"
                      x2="19"
                      y2="9.5"
                      stroke="currentColor"
                    ></line>
                    <line y1="9.5" x2="7" y2="9.5" stroke="currentColor"></line>
                  </svg>
                </div>
                {tag.trim()}
              </span>
            ))}
          </div>
        </div>
        <div className="project-area7__card-thumb">
          <img
            src={pexelsUrl}
            alt={service.title}
            style={{
              objectFit: "cover",
              width: "100%",
              height: "100%",
              aspectRatio: "1/1",
            }}
          />
          <Link
            to={`/service-details?service=${service.slug}`}
            className="project-area7__card-btn"
          >
            See Details
          </Link>
        </div>
      </div>
    );
  };

  return (
    <section className="project-area7 section-spacing-top section-spacing-bottom">
      <SwiperStyles />
      <div className="rr-container-1600">
        <div id="dynamic-project-grid">
          {groupedServices.map((group, groupIdx) => {
            const delay = (0.2 * groupIdx).toFixed(1);

            return (
              <div
                key={group.name}
                className="category-section mb-5 wow fadeInUp"
                data-wow-delay={`${delay}s`}
              >
                <div className="fl f-aic f-jcsb mb-4">
                  <div className="fl f-col gap-2">
                    <h3
                      className="category-title mb-2"
                      style={{
                        borderLeft: "5px solid var(--primary-color, #1257A2)",
                        paddingLeft: "15px",
                      }}
                    >
                      {group.name}
                    </h3>
                    <p
                      className="category-desc text-muted mb-0"
                      style={{ maxWidth: "600px", paddingLeft: "15px" }}
                    >
                      {group.description}
                    </p>
                  </div>
                  
                  {activeLayout === "swiper" && (
                    <div className="fl gap-3">
                      <div className={`inner-nav-btn prev-${groupIdx}`}>
                        <i className="fa-solid fa-chevron-left"></i>
                      </div>
                      <div className={`inner-nav-btn next-${groupIdx}`}>
                        <i className="fa-solid fa-chevron-right"></i>
                      </div>
                    </div>
                  )}
                </div>

                {activeLayout === "swiper" ? (
                  <div
                    className={`swiper category-swiper-${groupIdx} overflow-hidden`}
                    style={{ padding: "20px 0" }}
                  >
                    <div className="swiper-wrapper">
                      {group.services.map((service) => (
                        <div className="swiper-slide h-auto" key={service.id}>
                          {renderCard(service, false)}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div
                    className="grc gap-6"
                  >
                    {group.services.map((service) => (
                      <div className="h-auto grc-4" key={service.id}>
                        {renderCard(service, true)}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;