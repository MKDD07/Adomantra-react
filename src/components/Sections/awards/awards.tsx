import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { fetchPexelsImage } from "@/components/Sections/services/services-utils";
import "./awards.scss";

gsap.registerPlugin(ScrollTrigger, SplitText);

export const Awards: React.FC = () => {
  const [trophyImg, setTrophyImg] = useState("assets/ad-imgs/gallery/gallery-s-6.webp");
  const [awardImg, setAwardImg] = useState("assets/ad-imgs/gallery/gallery-s-7.webp");

  const sectionRef = useRef<HTMLDivElement>(null);
  const thumb1Ref = useRef<HTMLDivElement>(null);
  const thumb2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchPexelsImage("global business achievement trophy", true).then((url) => {
      if (url && !url.includes("assets/imgs/service/services-card/")) {
        setTrophyImg(url);
      }
    });
    fetchPexelsImage("prestige gold award", true).then((url) => {
      if (url && !url.includes("assets/imgs/service/services-card/")) {
        setAwardImg(url);
      }
    });
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Text entrance animations (split text reveal on scroll)
      const titleEl = sectionRef.current?.querySelector(".section-title-6");
if (titleEl) {
  const split = new SplitText(titleEl, { type: "words,chars" });

ScrollTrigger.matchMedia({

  "(max-width: 1599px)": function () {
    gsap.from(split.chars, {
      opacity: 0,
      y: 50,
      stagger: 0.05,
      scrollTrigger: {
        trigger: titleEl,
        start: "top 350px",
        end: "top 60%",
        scrub: 1,
      },
    });
  },

  "(min-width: 1600px)": function () {
    gsap.from(split.chars, {
      opacity: 0.8,
      stagger: 0.05,
      scrollTrigger: {
        trigger: ".about-6-section-header",
        scrub: true,
        start: "top 5%",
        end: "top 50%",
      },
    });
  }

});
}
      gsap.fromTo(
        ".meta-text",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: ".about-6-section-header",
            start: "top 85%",
          },
        }
      );

      gsap.fromTo(
        ".about-6-section-content .text",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".about-6-section-content",
            start: "top 85%",
          },
        }
      );

      // 2. Parallax effects on images
      if (thumb1Ref.current) {
        gsap.fromTo(
          thumb1Ref.current.querySelector("img"),
          { y: -30 },
          {
            y: 30,
            ease: "none",
            scrollTrigger: {
              trigger: thumb1Ref.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (thumb2Ref.current) {
        gsap.fromTo(
          thumb2Ref.current.querySelector("img"),
          { y: -80 },
          {
            y: 80,
            ease: "none",
            scrollTrigger: {
              trigger: thumb2Ref.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [trophyImg, awardImg]);

  return (
    <section className="about-area-6 section-spacing-bottom" ref={sectionRef}>
      <div className="rr-container-1800">
        <div className="about-area-6-inner gra pr">
          <div
            className="about-6-thumb-1 grc-5 grr-2 fl ac-end rr-text-move scaledown"
            data-speed="1.1"
            ref={thumb1Ref}
          >
            <img
              src={trophyImg}
              className="pexels-api-load round"
              alt="Adomantra Awards"
              loading="lazy"
            />
          </div>
          <div className="about-6-section-header grc-7">
            <div className="fade-anim">
              <div className="title-wrapper pb-0 pb-md-4 mt-3" data-speed="1.3">
                <h2 className="section-title-6 mb-0 mb-md-4 split-text-reveal">
                  Awards & <br />
                  <span>Recognition</span>
                </h2>
                <p className="meta-text d-none d-md-block ml-100">
                  Empowering brands through innovation. We are a leading global marketing
                  technology company specializing in digital transformation and creative excellence.
                </p>
              </div>
            </div>
          </div>
          <div className="about-6-section-content grc-4 fade-anim">
            <div className="text-wrapper section-spacing-top ml-100">
              <p className="meta-text pr">
                <r>Globally <br />
                  Acclaimed</r>
              </p>
              <p className="text mx-3">
                Adomantra has been consistently recognized for excellence in the digital ecosystem.
                From being named the 'Best Digital Marketing Agency' to receiving accolades for
                'Innovation in Video Advertising,' our journey is defined by delivering measurable
                impact for global enterprises and visionaries.
              </p>
            </div>
          </div>
          <div
            className="about-6-thumb-2 grc-3 fl justify-content-end mt-5 d-none d-md-block"
            data-speed="0.9"
            ref={thumb2Ref}
          >            <img
              src={awardImg}
              className="pexels-api-load"
              alt="Recognition Icon"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Awards;
