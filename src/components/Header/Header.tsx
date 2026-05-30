import React, { useState, useEffect, useRef } from "react";
import { Navigation } from "../Navigation/Navigation";

interface HeaderProps {
  onOpenSidebar: () => void;
  sidebarOpen: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSidebar, sidebarOpen }) => {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Hide on scroll down, show on scroll up
      if (currentScrollY > lastScrollY.current && currentScrollY > 120) {
        setVisible(false);
      } else {
        setVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    /* Header area start */
    <header className={`header-area-2 rounded-corner ${scrolled ? "scrolled" : ""} ${visible ? "header-visible" : "header-hidden"}`}>
      <div className="header-main">
        <div className="rr-container-1800">
          <div className="header-area-2__inner">
            <div className="header__logo">
              <a href="index.html">
                <img
                  src="assets/imgs/logo/logo.svg"
                  className="normal-logo light-logo"
                  alt="Site Logo"
                />
              </a>
            </div>
            {/* Desktop Navigation (visible on width >= 992px) */}
            <div className="header__nav pos-center d-none d-lg-block">
              <Navigation />
            </div>
            <div className="header__button fl f-aic gap-3">
              <a href="javascript:void(0)" className="rr-btn contact-drawer-trigger">
                <span className="btn-wrap">
                  <span className="text-one">Let’s Talk</span>
                  <span className="text-two">Let’s Talk</span>
                </span>
              </a>
              <div className="header__navicon">
                <button
                  className={`ado-side-toggle side-toggle ${sidebarOpen ? "active" : ""}`}
                  aria-label="Open/Close menu"
                  type="button"
                  onClick={onOpenSidebar}
                >
                  <span className="hamburger-bar bar-1"></span>
                  <span className="hamburger-bar bar-2"></span>
                  <span className="hamburger-bar bar-3"></span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
