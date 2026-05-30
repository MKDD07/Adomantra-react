import React, { useState } from "react";
import { Heading } from "../heading";
import { allPageFaqs, FaqItem } from "./faq-data"; // Import the data file
import "./faq-card.scss";

interface FaqCardProps {
  page?: string;
  faqData?: FaqItem[];
  title?: React.ReactNode;
  description?: string;
}

export const FaqCard: React.FC<FaqCardProps> = ({ page, faqData: directFaqData, title, description }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Grab the specific FAQs for the requested page
  let faqData: FaqItem[] = [];
  if (directFaqData) {
    faqData = directFaqData;
  } else if (page) {
    const pageData = allPageFaqs[page];
    if (pageData) {
      if (Array.isArray(pageData)) {
        if (pageData.length > 0 && "faqs" in pageData[0]) {
          // If it's a category array, combine or extract faqs
          faqData = (pageData as any[]).reduce((acc, cat) => acc.concat(cat.faqs || []), []);
        } else {
          faqData = pageData as FaqItem[];
        }
      } else {
        faqData = (pageData as any).faqs || [];
      }
    }
  }

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  if (faqData.length === 0) return null;

  return (
    <div className="features-card grc-8 wow fadeInUp h-100" data-wow-delay="0.2s">
      <div className="fl justify-content-between align-items-center heading-text mb-4">
        <Heading
          title={
            title || (
              <>
                Frequently Asked <r>Questions</r>
              </>
            )
          }
        />
        <div className="breadcrumb-image-wrapper">
          <img
            src="/assets/imgs/faq/faq-btn.png"
            alt="Adomantra Digital Marketing FAQ Support"
            className="img-fluid custom-float"
            width="72"
          />
        </div>
      </div>

      {description && (
        <p className="text-secondary mb-4" style={{ fontSize: "1.05rem", lineHeight: "1.6" }}>
          {description}
        </p>
      )}

      <div className="accordion" id="services-faq-accordion-new">
        {faqData.map((item, index) => {
          const isOpen = activeIndex === index;
          return (
            <div className="accordion-item border-0 border-bottom py-2 bg-transparent" key={index}>
              <h2 className="accordion-header" id={`heading-${index}`}>
                <button
                  className={`accordion-button bg-transparent border-0 shadow-none px-0 py-2 d-flex justify-content-between align-items-center w-100 text-start ${
                    isOpen ? "" : "collapsed"
                  }`}
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={isOpen}
                  aria-controls={`collapse-${index}`}
                  style={{
                    color: isOpen ? "var(--primary-color)" : "inherit",
                  }}
                >
                  <span>{item.question}</span>
                </button>
              </h2>
              <div
                id={`collapse-${index}`}
                className={`accordion-collapse collapse ${isOpen ? "show" : ""}`}
                aria-labelledby={`heading-${index}`}
              >
                <div className="accordion-body px-0 pt-2 pb-1 text-secondary">
                  {item.answer}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FaqCard;