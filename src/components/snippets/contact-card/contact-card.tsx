import React, { useEffect } from "react";
import "./contact-card.scss";
import FormCard from "./form-card";
import { FaqCard } from "../faq-card/faq-card";
import { gsap } from "gsap";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";

gsap.registerPlugin(MorphSVGPlugin);

export type CardContentVariation = "design" | "form" | "faq" | "maps" | "text";

interface ContactCardProps {
  leftSide?: CardContentVariation;
  rightSide?: CardContentVariation;
  faqPage?: string;
  title?: React.ReactNode;
  text?: React.ReactNode;
}

export default function ContactCard({
  leftSide = "design",
  rightSide = "form",
  faqPage = "home",
  title = "Let's create something amazing together",
  text = (
    <>
      We’re excited to hear from you and let’s start something special together <br />
      <a href="mailto:hello@adomantra.com">hello@adomantra.com</a>
    </>
  ),
}: ContactCardProps) {

  // Initialize GSAP only if the 'design' variation (morphing shapes) is used on either side
  useEffect(() => {
    if (leftSide !== "design" && rightSide !== "design") return;

    const tl = gsap.timeline({
      defaults: { duration: 2, ease: "expo.inOut" },
      repeat: -1,
    });

    tl.to("#morph", { morphSVG: "#speech" })
      .to("#morph", { morphSVG: "#rocket" })
      .to("#morph", { morphSVG: "#lightning" })
      .to("#morph", { morphSVG: "#thumb" })
      .to("#morph", { morphSVG: "#square" })
      .to("#morph", { morphSVG: "#grid" })
      .to("#morph", { morphSVG: "#bulb" })
      .to("#morph", { morphSVG: "#morph" });

    return () => {
      tl.kill();
    };
  }, [leftSide, rightSide]);

  // Helper function to render the specific block of content based on the variation passed
  const renderContentBlock = (variation: CardContentVariation) => {
    switch (variation) {
      case "text":
        return (
          <>
            <h2 className="title">{title}</h2>
            <div className="contact-mail">
              <p className="text">{text}</p>
            </div>
          </>
        );

      case "design":
        return (
          <>
            <h2 className="title">{title}</h2>
            <div className="container-block">
              <svg id="svg-stage" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
                <defs>
                  <linearGradient id="grad" x1="0" y1="0" x2="99" y2="99" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#1257A2" />
                    <stop offset="50%" stopColor="#2E6FB8" />
                    <stop offset="100%" stopColor="#4582C3" />
                  </linearGradient>
                  <path id="speech" d="M20,1 85,1 85,66 51,98 51,66 20,66z" />
                  <path id="lightning" d="M47.1,0.8 73.3,0.8 61.9,37.2 77.1,37.2 30.7,99.4 45.8,51.9 29,51.9z" />
                  <path
                    id="square"
                    d="M176.62 43.7V91.75C176.62 93.82 174.94 95.51 172.87 95.51H155.36C153.29 95.51 151.61 93.82 151.61 91.75V51.35C151.61 38 140.79 27.18 127.45 27.18H107.48V91.75C107.48 93.82 105.79 95.5 103.72 95.5H83.92C81.85 95.5 80.17 93.82 80.17 91.75V27.18H47.84C41.92 27.18 36.56 29.58 32.69 33.46C28.81 37.34 26.41 42.69 26.41 48.61C26.41 60.45 36 70.05 47.84 70.05H64.06C66.13 70.05 67.81 71.73 67.81 73.8V91.75C67.81 93.82 66.13 95.5 64.06 95.5H42.42C18.99 95.5 0 76.51 0 53.08V42.42C0 18.99 18.99 0 42.42 0H132.92C157.06 0 176.62 19.57 176.62 43.7Z"
                    fill="black"
                  />
                  <path
                    id="grid"
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M2 4H34.1774V35.4113H64.8226V4H97V36.1774H65.5887V66.8226H97V99H64.8226V67.5887H34.1774V99H2V66.8226H33.4113V36.1774H2V4Z"
                    fill="url(#paint0_radial_6460_9690)"
                  />
                  <path
                    id="bulb"
                    d="M51.5 19.5033C56.7965 19.5033 61.6464 21.0945 65.6667 23.895C72.1757 28.3504 76.4512 35.8609 76.4512 44.3898C76.4512 51.8366 72.2395 57.5013 68.4107 62.2749C65.1562 66.2848 62.1569 69.6581 62.0931 73.0315C62.0931 74.6864 60.6254 76.1503 58.9024 76.1503C54.1802 76.1503 49.3941 76.1503 44.6719 76.1503C42.8851 76.1503 41.4812 74.6864 41.4812 73.0315C41.1622 69.0217 36.8228 65.2028 32.8664 60.2382C29.548 56.0374 26.5488 51.0092 26.5488 44.3898C26.5488 37.0702 29.7395 30.4508 34.7808 25.9318C39.2477 21.9219 45.1186 19.5033 51.5 19.5033ZM87.4272 62.2113C88.5758 62.8478 89.0225 64.3753 88.3206 65.5846C87.6186 66.794 86.0871 67.1759 84.9384 66.5394C82.1306 64.8845 79.3228 63.2933 76.515 61.6385C77.4722 60.3018 78.3018 58.8379 79.0038 57.374C81.8116 58.9652 84.6194 60.5564 87.4272 62.2113ZM26.5488 61.6385C23.741 63.2933 20.9332 64.8845 18.1254 66.4757C16.9129 67.1759 15.3814 66.7303 14.7432 65.5846C14.0413 64.3753 14.4242 62.8478 15.6366 62.2113C18.4444 60.5564 21.1884 58.9652 23.9962 57.374C24.6982 58.8379 25.5916 60.3018 26.5488 61.6385ZM21.1884 46.8721C17.9339 46.8721 14.7432 46.8721 11.4887 46.8721C10.1486 46.8721 9 45.7264 9 44.3898C9 43.0531 10.1486 41.9075 11.4887 41.9075C14.7432 41.9075 17.9339 41.9075 21.1884 41.9075C21.1246 42.7349 21.1246 43.5623 21.1246 44.3898C21.1246 45.2172 21.1246 46.0446 21.1884 46.8721ZM23.9962 31.4055C21.1884 29.8143 18.4444 28.2231 15.6366 26.6319C14.4242 25.9318 14.0413 24.4042 14.7432 23.1949C15.3814 21.9856 16.9129 21.6037 18.1254 22.3038C20.9332 23.895 23.741 25.4862 26.5488 27.1411C25.5916 28.4777 24.6982 29.9416 23.9962 31.4055ZM34.2065 19.4396C32.6111 16.6391 30.952 13.8386 29.3566 11.0381C28.6547 9.89239 29.1013 8.36483 30.25 7.6647C31.4625 6.96457 32.994 7.41011 33.6959 8.61942C35.2913 11.3563 36.8866 14.1568 38.5458 16.9574C37.0143 17.6575 35.5466 18.4849 34.2065 19.4396ZM49.0113 14.1568C49.0113 10.9108 49.0113 7.6647 49.0113 4.48228C49.0113 3.14567 50.1599 2 51.5638 2C52.9039 2 53.9887 3.14567 53.9887 4.48228C53.9887 7.6647 53.9887 10.9108 53.9887 14.1568C53.223 14.0932 52.3934 14.0295 51.5638 14.0295C50.6704 14.0295 49.8408 14.0295 49.0113 14.1568ZM64.518 16.9574C64.9647 16.1936 65.4114 15.4934 65.7943 14.7297C66.3048 13.9022 66.8153 13.0748 67.262 12.1837C67.964 10.9744 68.6659 9.76509 69.3679 8.55577C70.0698 7.4101 71.5375 6.96457 72.75 7.6647C73.9625 8.36483 74.3454 9.89239 73.7072 11.0381C72.9414 12.311 72.2395 13.584 71.4737 14.857C71.027 15.6207 70.5803 16.3845 70.1336 17.1483C69.6869 17.9121 69.2402 18.6759 68.8574 19.4396C68.0916 18.9304 67.262 18.4213 66.4962 17.9757C65.8581 17.5938 65.1562 17.2756 64.518 16.9574ZM76.515 27.1411C77.1532 26.7592 77.8551 26.3773 78.4932 25.9954C79.259 25.5499 79.961 25.168 80.7267 24.7224C82.1306 23.895 83.5345 23.1312 84.9384 22.3038C86.0871 21.6037 87.6186 21.9856 88.3206 23.1949C89.0225 24.4042 88.5758 25.9318 87.4272 26.6319C86.0233 27.3957 84.6832 28.2231 83.2793 28.9869C82.5135 29.4324 81.7478 29.878 80.9182 30.3235C80.28 30.7054 79.6419 31.0873 79.0038 31.4692C78.6847 30.7054 77.0255 27.8412 76.515 27.1411ZM81.8116 41.9075C85.0661 41.9075 88.3206 41.9075 91.5113 41.9075C92.9152 41.9075 94 42.9895 94 44.3898C94 45.7264 92.9152 46.8721 91.5113 46.8721C88.3206 46.8721 85.0661 46.8721 81.8116 46.8721C81.8754 46.0446 81.9392 45.2172 81.9392 44.3898C81.9392 43.5623 81.8754 42.7349 81.8116 41.9075ZM51.7553 99C54.6269 99 57.1156 96.9633 58.9024 93.7172C54.1802 93.7172 49.3941 93.7172 44.6719 93.7172C46.3949 96.9633 48.9475 99 51.7553 99ZM44.6719 85.7612C49.3941 85.7612 54.1802 85.7612 58.9024 85.7612C60.6892 85.7612 62.0931 87.1614 62.0931 88.8799C62.0931 90.6621 60.6892 91.9987 58.9024 91.9987C54.1802 91.9987 49.3941 91.9987 44.6719 91.9987C42.8851 91.9987 41.4812 90.6621 41.4812 88.8799C41.4812 87.1614 42.8851 85.7612 44.6719 85.7612ZM44.6719 77.8051C49.3941 77.8051 54.1802 77.8051 58.9024 77.8051C60.6892 77.8051 62.0931 79.2054 62.0931 80.9239C62.0931 82.6424 60.6892 84.0426 58.9024 84.0426C54.1802 84.0426 49.3941 84.0426 44.6719 84.0426C42.8851 84.0426 41.4812 82.6424 41.4812 80.9239C41.4812 79.2054 42.8851 77.8051 44.6719 77.8051Z"
                    fill="black"
                  />
                </defs>

                <path
                  id="morph"
                  fill="url(#grad)"
                  d="M74.6 50.2h-.2v-.4h.2a24.4 24.4 0 1 0-24.4-24.4v.2h-.4v-.2a24.4 24.4 0 1 0-24.4 24.4h.2v.4h-.2a24.4 24.4 0 1 0 24.4 24.4v-.2h.4v.2a24.4 24.4 0 1 0 24.4-24.4z"
                />
              </svg>
            </div>
            <div className="contact-mail">
              <p className="text">{text}</p>
            </div>
          </>
        );

      case "form":
        return <FormCard />;

      case "faq":
        return <FaqCard page={faqPage as any} />;

      case "maps":
        return (
          <div
            className="map-wrapper"
            style={{
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
              width: "100%"
            }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d34513.01516170011!2d77.01901295!3d28.50711795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1959136ae973%3A0x5e9933d9bf6cb425!2sOM%20Sweets%2C%20Palam%20Vihar!5e1!3m2!1sen!2sin!4v1780144832411!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map"
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section className="contact-area-contact-page section-spacing-bottom">
      <div className="container large">
        <div className="contact-area-contact-page-inner">
          <div className="section-header fade-anim"></div>
          <div className="section-content-wrapper grc fade-anim">
            
            {/* LEFT COLUMN */}
            <div className="section-content d-fl f-jcsb fl-column grc-6">
              {renderContentBlock(leftSide)}
            </div>

            {/* SPACER COLUMN */}
            <div className="grc-1 d-none d-lg-block"></div>

            {/* RIGHT COLUMN */}
            <div className="section-content d-fl f-jcsb fl-column grc-5">
              {renderContentBlock(rightSide)}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}