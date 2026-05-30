import React, { useState } from "react";
import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { Sidebar } from "@/components/Sidebar/Sidebar";
import ContactCard from "@/components/snippets/contact-card/contact-card";
import { PageHeading } from "@/components/snippets/page-heading/page-heading";
import SubHeading from "@/components/snippets/subheading/subheading";
import { FaqCard } from "@/components/snippets/faq-card/faq-card";
import {
  allPageFaqs,
  FaqCategory,
} from "@/components/snippets/faq-card/faq-data";
import { ExperienceCard } from "@/components/snippets/experience-card/experience-card";
import { Marque } from "@/components/Sections/Marque/Marque";
import { Statistic } from "@/components/snippets/statistic/statistic";
import { GravityBlock } from "@/components/Sections/gravity-block/gravity-block";

export const Contact = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <>
      <Header onOpenSidebar={() => setSidebarOpen(true)} sidebarOpen={sidebarOpen} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    <section className="faq-page rr-container-1800">

      <PageHeading
        pageTitle="Contact <span>Us</span>"
        image="/assets/imgs/faq/heading-banner.webp"
      />

      <div className="faq-intro">
<SubHeading
  spanText="Let's Create Something"
  h2Text="Extraordinary Whether you need a new website, powerful marketing campaigns, or a complete digital transformation, our team is ready to help your business achieve measurable growth.
"
/>
      </div>
    </section>
<ContactCard
  leftSide="maps" 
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
    <Marque
  variant={1}
      fillColor="#4f772d"
      strokeColor="#4f772d"
      strokeWidth="2px"
    />
      <section className="rr-container-1800 section-spacing-bottom">
        <div className="grc">
          <div className="grc-7"><FaqCard page="contact" /></div>
          <div className="grc-5"><GravityBlock /></div>
        </div>
      </section>


    <Footer />
  </>
  );
};

export default Contact;