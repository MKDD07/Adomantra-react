import React, { useEffect, useRef } from "react";
import { Heading } from "@/components/snippets/heading";
import "./testimonials.scss";

// Inject Swiper Stylesheet dynamically via CDN
const SwiperStyles = () => (
  <>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css" />
    <script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js" async></script>
  </>
);

export interface TestimonialItem {
  name: string;
  role?: string;
  company?: string;
  comment: string;
  stars: number;
  gender: "male" | "female";
}

interface TestimonialsProps {
  testimonials: TestimonialItem[];
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  description?: React.ReactNode;
}

const PEXELS_API_KEY = "y6WP5reQNH7abdL2uzdLTyV8pq0kMmF3CHf7ZNkiHo98DXIvORUOBSfi";

const FALLBACK_MALE_PHOTOS = [
  "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150",
  "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150",
  "https://images.pexels.com/photos/912278/pexels-photo-912278.jpeg?auto=compress&cs=tinysrgb&w=150",
  "https://images.pexels.com/photos/839011/pexels-photo-839011.jpeg?auto=compress&cs=tinysrgb&w=150",
  "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150"
];

const FALLBACK_FEMALE_PHOTOS = [
  "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150",
  "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150",
  "https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=150",
  "https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=150",
  "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=150"
];

const getCachedGenderPhotos = async (gender: "male" | "female"): Promise<string[]> => {
  const cacheKey = `pexels_testimonials_${gender}_photos`;
  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      return JSON.parse(cached);
    }
  } catch (e) {
    console.warn("Storage access error:", e);
  }

  const query = gender === "male" ? "man portrait" : "woman portrait";
  const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=20`;
  try {
    const response = await fetch(url, {
      headers: { Authorization: PEXELS_API_KEY },
    });
    if (response.ok) {
      const data = await response.json();
      if (data.photos && data.photos.length > 0) {
        const urls = data.photos.map((p: any) => p.src.medium || p.src.large || p.src.original);
        try {
          localStorage.setItem(cacheKey, JSON.stringify(urls));
        } catch (e) {
          console.warn("Failed to cache photos:", e);
        }
        return urls;
      }
    }
  } catch (e) {
    console.error(`Error fetching pexels ${gender} photos:`, e);
  }
  return [];
};

export const Testimonials: React.FC<TestimonialsProps> = ({
  testimonials,
  title = (
    <>
      Real Stories from <r>People</r>
    </>
  ),
  subtitle = "Positive Feedback",
  description = "See what we do and how we help businesses succeed through real experiences and results.",
}) => {
  const swiperContainerRef = useRef<HTMLDivElement>(null);
  const swiperInstance = useRef<any>(null);
  const [malePhotos, setMalePhotos] = React.useState<string[]>(FALLBACK_MALE_PHOTOS);
  const [femalePhotos, setFemalePhotos] = React.useState<string[]>(FALLBACK_FEMALE_PHOTOS);

  useEffect(() => {
    getCachedGenderPhotos("male").then((urls) => {
      if (urls && urls.length > 0) setMalePhotos(urls);
    });
    getCachedGenderPhotos("female").then((urls) => {
      if (urls && urls.length > 0) setFemalePhotos(urls);
    });
  }, []);

  useEffect(() => {
    if (!testimonials || testimonials.length === 0) return;

    const initializeSwiper = () => {
      if (swiperInstance.current && typeof swiperInstance.current.destroy === "function") {
        swiperInstance.current.destroy(true, true);
      }

      // @ts-ignore
      if (window.Swiper && swiperContainerRef.current) {
        // @ts-ignore
        swiperInstance.current = new window.Swiper(swiperContainerRef.current, {
          slidesPerView: 1,
          spaceBetween: 30,
          grabCursor: true,
          loop: testimonials.length > 2,
          speed: 800,
          autoplay: {
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          },
          navigation: {
            nextEl: "#testimonial-next",
            prevEl: "#testimonial-prev",
          },
          breakpoints: {
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 3 },
          },
          observer: true,
          observeParents: true,
        });
      }
    };

    // @ts-ignore
    if (window.Swiper) {
      const timer = setTimeout(initializeSwiper, 200);
      return () => clearTimeout(timer);
    } else {
      const interval = setInterval(() => {
        // @ts-ignore
        if (window.Swiper) {
          initializeSwiper();
          clearInterval(interval);
        }
      }, 100);

      return () => {
        clearInterval(interval);
        if (swiperInstance.current && typeof swiperInstance.current.destroy === "function") {
          swiperInstance.current.destroy(true, true);
        }
      };
    }
  }, [testimonials]);

  return (
    <section
      id="testimonials-section"
      className="heading-text rr-container-1800 mb-5 wow fadeInUp"
      data-wow-delay="0.2s"
    >
      <SwiperStyles />
      <div className="row gy-5 fl justify-content-center mb-4">
        <div className="col-12 fl justify-content-between align-items-center gap-4">
          <Heading
            align="left"
            subtitle={subtitle}
            title={title}
            description={description}
            className="flex-grow-1"
          />
          <div className="testimonial-area4__controls d-none d-md-flex mb-4">
            <div className="inner-nav-btn left" id="testimonial-prev">
              <i className="fa-solid fa-angle-left"></i>
            </div>
            <div className="inner-nav-btn right" id="testimonial-next">
              <i className="fa-solid fa-angle-right"></i>
            </div>
          </div>
        </div>
      </div>

      <div className="fl f-jcb pr">
        <div className="col-12">
          <div className="swiper testimonial4-slider py-3" ref={swiperContainerRef}>
            <div className="swiper-wrapper" id="testimonial-wrapper">
              {testimonials &&
                testimonials.map((item, index) => {
                  let src = "";
                  if (item.gender === "female") {
                    const idx = testimonials.slice(0, index).filter((t) => t.gender === "female").length;
                    src = femalePhotos[idx % femalePhotos.length];
                  } else {
                    const idx = testimonials.slice(0, index).filter((t) => t.gender === "male").length;
                    src = malePhotos[idx % malePhotos.length];
                  }

                  return (
                    <div className="swiper-slide h-100" key={index}>
                      <div className="features-card h-100">
                        <div className="testimonial-review-logo">
                          <img src="assets/imgs/logo/google.svg" alt="" />
                        </div>

                        <div className="testimonial-area4__stars mb-3 text-warning fl gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <i
                              key={i}
                              className={`${
                                i < item.stars ? "fa-solid" : "fa-regular"
                              } fa-star`}
                            />
                          ))}
                        </div>

                        <p className="testimonial-area4__card-items-content-subtitle mb-4 text-muted dark:text-gray-300 flex-grow-1">
                          "{item.comment}"
                        </p>

                        <div className="testimonial-area4__card-items-mentor-items-info mt-auto pt-3 fl f-aic gap-3 border-top border-black-50 border-opacity-10">
                          <img
                            className="testimonial-face-pexels rounded-circle"
                            src={src}
                            alt={item.name}
                            loading="lazy"
                          />
                          <div className="fl f-col">
                            <h4 className="font-semibold text-lg dark:text-white m-0">
                              {item.name}
                            </h4>
                            {(item.role || item.company) && (
                              <span className="text-sm" style={{ color: "var(--primary-color)" }}>
                                {item.role} {item.company ? `@ ${item.company}` : ""}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;