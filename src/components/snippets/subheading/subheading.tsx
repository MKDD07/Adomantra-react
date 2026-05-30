import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react"; // Official wrapper for React hook safety
import "./subheading.scss";

// Register the GSAP plugins
gsap.registerPlugin(ScrollTrigger, SplitText);

export interface SubHeadingProps {
  spanText?: string;
  h2Text?: string;
}

export const SubHeading: React.FC<SubHeadingProps> = ({
  spanText = "Service Ecosystem",
  h2Text = "Comprehensive digital solutions spanning custom development, SEO, branding, and performance marketing."
}) => {
  // Create a container ref to scope our GSAP selectors
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const elements = containerRef.current?.querySelectorAll(".split-text-reveal");
    if (!elements) return;

    elements.forEach((el) => {
      const split = new SplitText(el, { type: "words,chars" });

      gsap.from(split.chars, {
        opacity: 0.1,
        y: 10,
        stagger: 0.05,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          end: "top 50%",
          scrub: 1,
        }
      });
    });
  }, { scope: containerRef }); // Scope limits selectors to this component only

  return (
    <div ref={containerRef}>
      <div className="line-new-design"></div>
      <div className="grc">
        <div className="grc-12">
          <div className="service-section-3__top">
            <div className="section-heading__wrap_3">
              <h4 className="section__subtitle d-none d-md-flex">
                <span></span>{spanText}
              </h4>
            </div>
          </div>
        </div>
        <div className="grc-8">
          <h2 className="original-black split-text-reveal">
            {h2Text}
          </h2>
        </div>
      </div>
      <div className="line-new-design"></div>
    </div>
  );
};

export default SubHeading;