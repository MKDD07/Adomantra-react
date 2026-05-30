import React from "react";
import "./approach-banner.scss";

/* ================= FEATURE TYPES ================= */

export interface FeatureItem {
  text: string;
  icon?: React.ReactNode;
}

export interface FeatureStripProps {
  title?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  items?: FeatureItem[];
  backgroundColor?: string;
  textColor?: string;
}

/* ================= SETTINGS ================= */

export type BannerVariant = 1 | 2 | 3 | 4 | 5;

export interface SmallBannerSettings {
  title: string;

  imageSrc?: string;
  imageAlt?: string;

  h2ClassName?: string;
  containerClassName?: string;

  backgroundColor?: string;

  variant?: BannerVariant;

  showFeatureStrip?: boolean;
  featurePosition?: "top" | "bottom";

  feature?: FeatureStripProps;
}

/* ================= MAIN PROPS ================= */

export interface SmallBannerProps {
  settings?: SmallBannerSettings;
}

/* ================= FEATURE STRIP BLOCK ================= */

export const FeatureStrip: React.FC<{ feature?: FeatureStripProps }> = ({ feature }) => {
  if (!feature) return null;

  return (
    <div
      className="feature-strip pr grc features-card"
      style={{
        background: feature.backgroundColor,
        color: feature.textColor,
      }}
    >
      {/* Title & Description */}
      <div className="grc-4">
        {feature.title && <h3>{feature.title}</h3>}
        {feature.description && <p>{feature.description}</p>}
      </div>

      {/* Feature Items List (Limited to 2, uses <li> and SVG) */}
      <div className="grc-4">
        <ul className="feature-list" style={{ listStyle: "none", padding: 0 }}>
          {feature.items?.slice(0, 2).map((item, i) => (
            <li key={i} className="feature-item d-flex align-items-start mb-3">
              {/* Render custom icon or default SVG */}
              <span className="icon mr-2">
                {item.icon ? (
                  item.icon
                ) : (
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

/* ================= BANNER BLOCKS ================= */

export const BannerBlock = ({
  variant,
  title,
  imageSrc,
  imageAlt,
  h2ClassName,
}: {
  variant: BannerVariant;
  title: string;
  imageSrc?: string;
  imageAlt?: string;
  h2ClassName?: string;
}) => {
  const img = imageSrc || "assets/imgs/service/content_card_02.jpg";
  const alt = imageAlt || "banner image";

  const Heading = <h2 className={h2ClassName}>{title}</h2>;
  const Image = <img src={img} alt={alt} style={{ width: 320 }} />;

  const blocks: Record<BannerVariant, React.ReactNode> = {
    1: (
      <div className="pr grc align-items-center">
        <div className="grc-2"></div>
        <div className="grc-6">{Heading}</div>
        <div className="grc-4 d-none d-md-block">{Image}</div>
      </div>
    ),
    2: (
      <div className="pr grc align-items-center">
        <div className="grc-6 d-none d-md-block">{Image}</div>
        <div className="grc-6">{Heading}</div>
      </div>
    ),
    3: (
      <div className="stacked text-center">
        <img src={img} alt={alt} style={{ width: 350 }} />
        {Heading}
      </div>
    ),
    4: (
      // Variant 4 handles "heading then image below heading"
      <div className="stacked text-center">
        {Heading}
        <img src={img} alt={alt} style={{ width: 350, marginTop: "1rem" }} />
      </div>
    ),
    5: <div className="center text-center">{Heading}</div>,
  };
 
  return <>{blocks[variant]}</>;
};

export const ApproachBanner: React.FC<SmallBannerProps> = ({ settings }) => {
  const {
    title = "",
    imageSrc,
    imageAlt,
    h2ClassName,
    containerClassName = "",
    backgroundColor,
    variant = 1,
    showFeatureStrip = false,
    featurePosition = "bottom",
    feature,
  } = settings || {};

  const showFeatureTop = showFeatureStrip && featurePosition === "top";
  const showFeatureBottom = showFeatureStrip && featurePosition === "bottom";

  return (
    <div
      className={`small-banner ${containerClassName}`}
      style={{ backgroundColor }}
    >
      {showFeatureTop && <FeatureStrip feature={feature} />}
      <BannerBlock
        variant={variant}
        title={title}
        imageSrc={imageSrc}
        imageAlt={imageAlt}
        h2ClassName={h2ClassName}
      />
      {showFeatureBottom && <FeatureStrip feature={feature} />}
    </div>
  );
};

export default ApproachBanner;