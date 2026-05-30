import React, { useState } from "react";
import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import ContactCard from "@/components/snippets/contact-card/contact-card";
import { PageHeading } from "@/components/snippets/page-heading/page-heading";
import SubHeading from "@/components/snippets/subheading/subheading";
import { FaqCard } from "@/components/snippets/faq-card/faq-card";
import { Sidebar } from "@/components/Sidebar/Sidebar";
import {
  allPageFaqs,
  FaqCategory,
} from "@/components/snippets/faq-card/faq-data";
import { ExperienceCard } from "@/components/snippets/experience-card/experience-card";
import { Marque } from "@/components/Sections/Marque/Marque";
import { Statistic } from "@/components/snippets/statistic/statistic";

export const Faq = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <>
      <Header onOpenSidebar={() => setSidebarOpen(true)} sidebarOpen={sidebarOpen} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    <section className="faq-page rr-container-1800">

      <PageHeading
        pageTitle="Frequently Asked <span>Questions</span>"
        image="/assets/imgs/faq/heading-banner.webp"
      />

      <div className="faq-intro">
        <SubHeading
          spanText="Service Ecosystem"
          h2Text="Everything you need to know about our services, process, pricing, support, and digital growth solutions."
        />
      </div>

      {((allPageFaqs.FAQSPage || []) as FaqCategory[]).map(
        (category, idx) => (
          <section
            key={idx}
            className={`faq-category ${
              idx % 2 === 0 ? "faq-light" : "faq-dark"
            }`}
          >
            <div className="faq-category__inner">
              <div className="grc f-jcc mb-4">
                <div className="grc-8">

                  <FaqCard
                    faqData={category.faqs}
                    description={category.description}
                    title={
                      <>
                        {category.heading
                          .split(" ")
                          .slice(0, -1)
                          .join(" ")}{" "}
                        <r>
                          {
                            category.heading
                              .split(" ")
                              .slice(-1)[0]
                          }
                        </r>
                      </>
                    }
                  />

                </div>
              </div>

            </div>
          </section>
        )
      )}

      <div className="mt-120">
        <ExperienceCard />
      </div>

    </section>

    <Marque variant={1}
      fillColor="var(--primary-color)"
      strokeColor="var(--primary-color)"
      strokeWidth="2px"
    />
    <Statistic />

    <section className="rr-container-1800 contact-section">
<ContactCard
  leftSide="design"
  rightSide="form"
  title="Still Have Questions?"
  text={
    <>
      Our team is ready to help you with strategy, design,
      development, SEO, branding, and marketing inquiries.
      <br />
      <a href="mailto:info@adomantra.com">
        info@adomantra.com
      </a>
    </>
  }
/>
    </section>

    <Footer />
  </>
  );
};

export default Faq;