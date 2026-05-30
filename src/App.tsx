import { useState, useEffect } from "react";
import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { Sidebar } from "@/components/Sidebar/Sidebar";
import { HeroBanner } from "@/sections/hero-banner";
import { FormSnippet } from "@/components/snippets/form/form";
import { FaqCard } from "@/components/snippets/faq-card/faq-card";
import { SunIcon } from "@/icons/Sun";
import { MoonIcon } from "@/icons/Moon";
import VideoBanner from "@/components/snippets/video-banner/video-banner";
import BrandSwiper from "./components/snippets/brand-swiper/brand-swiper";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Services } from "@/pages/Services";
import { ServiceDetails } from "@/pages/ServiceDetails";
import { About } from "@/pages/About";
import { Contact } from "@/pages/Contact";
import { Blogs } from "@/pages/Blogs";
import { BlogDetails } from "@/pages/BlogDetails";
import { Team } from "@/pages/Team";
import { Faq } from "@/pages/Faq";
import ExperienceCard from "./components/snippets/experience-card/experience-card";
import ExperienceHeading from "./components/Sections/experience-heading/experience-heading";
import Marque from "./components/Sections/Marque/Marque";
import { Services as ServicesSection } from "./components/Sections/services/services";
import { SmallBanner } from "./components/Sections/banner-small/small-banner";
import ApproachBanner from "./components/Sections/approach-banner/approach-banner";
import { Testimonials } from "./components/Sections/testimonials/testimonials";
import { testimonialData } from "./components/Sections/testimonials/testimonials-data";
import { Awards } from "./components/Sections/awards/awards";
import { SmoothScroll } from "./components/snippets/smooth-scroll/smooth-scroll";

function HomePage() {
  const [count, setCount] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);


        return (
          <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
            <Header onOpenSidebar={() => setSidebarOpen(!sidebarOpen)} sidebarOpen={sidebarOpen} />
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <HeroBanner />
            <section className="rr-container-1800">
              <ExperienceHeading />
            <ExperienceCard />
            <h3 className="fs-2 text-center title-wrapper rr_title_anim section-spacing-bottom grc-12" style={{ perspective: "400px" }}>
              <div style={{ display: "block", textAlign: "center", position: "relative", transform: "none", opacity: 1 }}>Help to brands growing up and show </div>
              <div style={{ display: "block", textAlign: "center", position: "relative", transform: "none", opacity: 1 }}>their success stories to the world </div>
            </h3>
            <VideoBanner />
  <SmallBanner
              settings={{
                title:
                  "Our services are designed to boost your online presence, attract the right audience, and drive consistent business growth.",

                variant: 1,
                imageSrc: "/assets/imgs/video/home-video-small.mp4",

                showFeatureStrip: true,
                featurePosition: "bottom",

                feature: {
                  title: "World Class Services & Integrated Solutions",

            items: [
              {
                text: `We strive to be your partner in growth,
            offering bespoke brand-building solutions
            designed to deliver tangible results.`
              },
              {
                text: `We strive to be your partner in growth,
            offering bespoke brand-building solutions
            designed to deliver tangible results.`
              },
            ],
                },
              }}
            />

            </section>
            <div className="section-spacing-bottom"><BrandSwiper/></div>
            <Marque variant={2} />
            <ServicesSection layout="swiper" />
            <Testimonials testimonials={testimonialData} />
            <Awards />
            <section className="rr-container-1600 section-spacing-bottom">
              <div className="grc">
                <div className="grc-8"><FaqCard page="home" /></div>
                <div className="grc-4"><FormSnippet /></div>
              </div>
            </section>
            <Footer />
          </div>
        );
}

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<Services />} />
          <Route path="/service-details" element={<ServiceDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blog-details" element={<BlogDetails />} />
          <Route path="/team" element={<Team />} />
          <Route path="/faq" element={<Faq />} />
        </Routes>
      </SmoothScroll>
    </BrowserRouter>
  );
}
