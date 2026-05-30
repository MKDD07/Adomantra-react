import React from "react";
import { Btn } from "@/components/btn/Btn";
import "./video-banner.scss";

export const VideoBanner: React.FC = () => {
  return (
    <section className="hero-area-5">
      <div className="rr-container-1800">
        <div className="hero-area-5-inner section-spacing-bottom grc">
          <div className="section-content-wrapper grc-12">
            
            <div
              className="hero-video fade-anim"
              data-direction="left"
              data-delay="0.45"
              data-offset="100"
              data-ease="back.out(3)"
            >
              <video
                className="title-video"
                autoPlay
                loop
                muted
                playsInline
              >
                <source
                  src="https://rrdevs.net/project-video/xfire.webm"
                  type="video/webm"
                />
              </video>
            </div>

            <div className="section-content">
              <div className="f-col fl-md-row">
                <div className="title-wrapper original-black fade-anim">
                  <h2 className="section-title original-black split-text-reveal">
                    Reaching <br />
                    the unimaginable with bold results
                  </h2>
                </div>
              </div>

              <div
                className="text-btn-wrapper fade-anim"
                data-delay="0.60"
              >
                <div
                  className="text-wrapper fade-anim"
                  data-delay="0.75"
                >
                  <p className="text">
                    We are a leading ISO-certified digital advertising
                    agency specializing in programmatic solutions,
                    rich media innovations, and performance-driven
                    marketing to transform your brand’s digital footprint.
                  </p>
                </div>
                <div className="btn-wrapper fade-anim" data-delay="0.90">
                  <Btn
                    text="Send Message"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoBanner;