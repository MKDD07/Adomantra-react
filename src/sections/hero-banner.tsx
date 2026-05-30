import React, { useRef, useEffect } from "react";
import "./hero-banner.scss";

export const HeroBanner: React.FC = () => {
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const thumbVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (bgVideoRef.current) {
      bgVideoRef.current.defaultMuted = true;
      bgVideoRef.current.muted = true;
      bgVideoRef.current.play().catch((err) => {
        console.warn("Background video autoplay blocked:", err);
      });
    }
    if (thumbVideoRef.current) {
      thumbVideoRef.current.defaultMuted = true;
      thumbVideoRef.current.muted = true;
      thumbVideoRef.current.play().catch((err) => {
        console.warn("Thumbnail video autoplay blocked:", err);
      });
    }
  }, []);

  return (
    <section className="ado-hero">
      <video
        ref={bgVideoRef}
        className="ado-hero__bg-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source
          src="https://videos.pexels.com/video-files/36392564/15433122_3840_2160_30fps.mp4"
          type="video/mp4"
        />
      </video>

      <div className="ado-hero__overlay"></div>

      <div className="ado-hero__wrapper">
        <div className="ado-container ado-grid">
          <div className="ado-grid-left">
            <div className="ado-hero__content">
              <div className="ado-hero__showreel">
                <div className="ado-hero__showreel-label">
                  <span>Showreel/2025</span>
                  <span>01:20:00</span>
                </div>

                <div className="ado-hero__showreel-thumb">
                  <video
                    ref={thumbVideoRef}
                    width="404"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  >
                    <source
                      src="https://videos.pexels.com/video-files/5670949/5670949-sd_960_540_30fps.mp4"
                      type="video/mp4"
                    />
                  </video>
                </div>
              </div>

              <div className="ado-hero__right">
            <div className="ado-hero__shape-bars">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>

            <p className="ado-hero__desc">
              At Adomantra, we drive digital transformation —
              delivering cutting-edge advertising technology,
              media solutions, and global scale.
            </p>
          </div>
        </div>

        <h1 className="ado-hero__title" id="heading-slider">
          Redefining <span className="highlight">Media</span> with
          <br />
          <span className="highlight">Digital</span> Innovation
        </h1>
      </div>
    </div>
  </div>
</section>
  );
};
