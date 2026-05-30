import React from "react";
import "./experience-heading.scss";

export const ExperienceHeading = () => {
  return (
    <section className="heading-text">
      <div className="rr-container-1800 section-spacing-top-1920">
        <div className="heading-text-inner section-spacing-top-xxl-1920 gra">
          <h2 className="fs-2 grc-12 roated-text rr_title_anim">
            Years of Experience
          </h2>
          <div className="section-header mt-0 pt-0 fade-anim grc-12">
            <div className="grc align-items-center">
              <div className="subtitle-wrapper grc-5">
                <div className="fw-semibold fs-200 gradient-text-animated">13+</div>
              </div>
              <div className="title-wrapper pr split-text-reveal grc-7">
                <h2>
                  We deliver creative ideas to a <r>crowded world.</r>
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceHeading;