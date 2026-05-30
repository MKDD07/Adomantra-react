import React from "react";
import { Navigation } from "../Navigation/Navigation";
import {
  Sidebar as ShadcnSidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarProvider,
} from "@/components/ui/sidebar";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Offcanvas Overlay */}
      <div
        className={`offcanvas-overlay ${isOpen ? "active" : ""}`}
        onClick={onClose}
      ></div>

      {/* Aside Sidebar wrapped in SidebarProvider */}
      <aside className={`ado-aside-panel-wrapper ${isOpen ? "active" : ""}`} style={{ padding: 0 }}>
        <SidebarProvider defaultOpen={isOpen} open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
          <ShadcnSidebar collapsible="none" className="w-full h-full">
            {/* HEADER */}
            <SidebarHeader className="">
              <a href="index.html" className="d-flex items-center">
                <img
                  src="assets/imgs/logo/logo.svg"
                  className="h-10 w-auto"
                  alt="Adomantra Logo"
                />
              </a>

              <button
                id="side-info-close"
                className="ado-sideinfo__close"
                onClick={onClose}
                aria-label="Close menu"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </SidebarHeader>

            {/* CONTENT */}
            <SidebarContent className="p-6 space-y-8 overflow-y-auto no-scrollbar">
              {/* Mobile/Tablet Menu Navigation (visible on width < 992px) */}
              <div className="ado-sideinfo__menu d-lg-none fix">
                <Navigation />
              </div>

              {/* CTA */}
              <section className="features-card my-4">
              {/* CONTACT */}
              <div className="fl f-jcsb f-aic my-3">
                <h3>
                  Contact Us
                </h3>
              <div className="ado-sideinfo__cta">
                <a href="javascript:void(0)" className="rr-btn contact-drawer-trigger w-full text-center flex items-center justify-center">
                  <span className="btn-wrap">
                    <span className="text-one">Let’s Talk</span>
                    <span className="text-two">Let’s Talk</span>
                  </span>
                </a>
              </div>
              </div>
                <div className="ado-contact mt-4">
                  <div className="ado-contact__item">
                    <i className="fa-solid fa-location-dot text-primary-color text-lg"></i>
                    <p>Plot No. 48, Tower 1, 3rd Floor, Rama Road, New Delhi, 110015</p>
                  </div>

                  <div className="ado-contact__item">
                    <i className="fa-solid fa-envelope text-primary-color text-lg"></i>
                    <a href="mailto:connect@adomantra.com">connect@adomantra.com</a>
                  </div>

                  <div className="ado-contact__item ado-contact__item--stack">
                    <i className="fa-solid fa-phone text-primary-color text-lg"></i>
                    <div className="flex flex-col gap-1">
                      <a href="tel:+919650706427">+91 965 070 6427</a>
                      <a href="tel:+919311669643">+91 931 166 9643</a>
                    </div>
                  </div>
                </div>
              </section>
            </SidebarContent>

            {/* FOOTER */}
            <SidebarFooter className="">
              <section className="ado-sideinfo__social">
                <h4 className="ado-sideinfo__subtitle">Follow Us</h4>

                <div className="ado-social">
                  <a href="#" aria-label="Facebook">
                    <i className="fa-brands fa-facebook-f"></i>
                  </a>
                  <a href="#" aria-label="Twitter">
                    <i className="fa-brands fa-x-twitter"></i>
                  </a>
                  <a href="#" aria-label="LinkedIn">
                    <i className="fa-brands fa-linkedin-in"></i>
                  </a>
                  <a href="#" aria-label="Instagram">
                    <i className="fa-brands fa-instagram"></i>
                  </a>
                  <a href="#" aria-label="YouTube">
                    <i className="fa-brands fa-youtube"></i>
                  </a>
                </div>
              </section>
            </SidebarFooter>
          </ShadcnSidebar>
        </SidebarProvider>
      </aside>
    </>
  );
};
