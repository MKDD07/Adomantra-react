import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./page-heading.scss";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export interface PageHeadingProps {
  pageTitle?: string;
  image?: string;
}

export const PageHeading: React.FC<PageHeadingProps> = ({
  pageTitle = "Frequently Asked Questions",
  image = "/assets/imgs/service/faq_01.webp",
}) => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const title = titleRef.current;
    const wrapper = wrapperRef.current;

    if (!title || !wrapper) return;

    const fitText = () => {
      const containerWidth = Math.min(wrapper.clientWidth, 1800);
      
      const computedStyle = window.getComputedStyle(title);
      const currentFontSize = parseFloat(computedStyle.fontSize);
      const textWidth = title.scrollWidth;

      if (containerWidth === 0 || textWidth === 0 || currentFontSize === 0) return;

      let targetFontSize = (containerWidth / textWidth) * ( currentFontSize / 2) ;
      
      // Cap at a reasonable maximum to prevent it from getting ridiculously large on short titles
      const maxFontSize = 495;
      if (targetFontSize > maxFontSize) {
        targetFontSize = maxFontSize;
      }

      title.style.fontSize = `${targetFontSize}px`;
    };

    // Use ResizeObserver to catch both window resizes AND layout/parent shifts
    const resizeObserver = new ResizeObserver(() => {
      requestAnimationFrame(fitText);
    });

    resizeObserver.observe(wrapper);

    // Initial trigger
    fitText();
    
    // Trigger recalculation once fonts are fully loaded
    if (document.fonts) {
      document.fonts.ready.then(fitText);
    }

    const imageEl = imgRef.current;
    let scrollTriggerInstance: gsap.core.Tween | null = null;

    if (imageEl) {
      scrollTriggerInstance = gsap.to(imageEl, {
        y: -100, // moves up slightly
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    }

    return () => {
      resizeObserver.disconnect();
      if (scrollTriggerInstance) {
        scrollTriggerInstance.scrollTrigger?.kill();
        scrollTriggerInstance.kill();
      }
    };
  }, [pageTitle]); // Re-run if the text changes

  return (
    <div className="page-title-area-inner pr section-spacing-top">
      <div className="page-title-wrapper" ref={wrapperRef} style={{ width: "100%" }}>
        <h2
          ref={titleRef}
          className="page-title fade-anim original-black fit-text"
          id="faq-title"
          style={{ display: "inline-block", whiteSpace: "nowrap", margin: 0 }}
          dangerouslySetInnerHTML={{ __html: pageTitle }}
        />

        <nav className="service-breadcrumb mb-4" aria-label="breadcrumb">
          <ol className="service-breadcrumb__list fl">
            <li className="service-breadcrumb__item fl">
              <Link to="/" className="service-breadcrumb__link" style={{ width: "24px", display: "flex", alignItems: "center" }}>
                <svg className="icon icon-home icon-sm" viewBox="0 0 20 21" stroke="currentColor" fill="none" xmlns="http://www.w3.org/2000/svg" role="presentation" style={{ width: "20px", height: "20px" }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18.333 14.667v-3.713c0-1.355 0-2.033-.165-2.66a5 5 0 0 0-.818-1.702c-.387-.521-.916-.945-1.974-1.791l-.378-.303h0c-1.784-1.427-2.676-2.14-3.665-2.414a5 5 0 0 0-2.666 0c-.99.274-1.881.987-3.665 2.414h0l-.378.303c-1.058.846-1.587 1.27-1.974 1.79a5 5 0 0 0-.818 1.703c-.165.627-.165 1.305-.165 2.66v3.713a4.167 4.167 0 0 0 4.166 4.166c.92 0 1.667-.746 1.667-1.666v-3.334a2.5 2.5 0 0 1 5 0v3.334c0 .92.746 1.666 1.667 1.666a4.167 4.167 0 0 0 4.166-4.166Z">
                  </path>
                </svg>
              </Link>
            </li>
            <li className="service-breadcrumb__item service-breadcrumb__item--active" aria-current="page">
              <span className="service-breadcrumb__sep">
                <i className="fa-solid fa-chevron-right" style={{ margin: "0 8px", fontSize: "12px", opacity: 0.5 }}></i>
              </span>
              <span 
                className="service-breadcrumb__current" 
                id="breadcrumb-current" 
                dangerouslySetInnerHTML={{ __html: pageTitle }} 
              />
            </li>
          </ol>
        </nav>

        <img ref={imgRef} src={image} alt={pageTitle.replace(/<[^>]*>/g, "")} />
      </div>
    </div>
  );
};

export default PageHeading;