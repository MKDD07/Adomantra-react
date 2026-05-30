import React from 'react';
import { Link } from 'react-router-dom';
import "./Footer.scss";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <section className="footer-main pr" style={{ background: "#F3F4F6", color: "var(--neutral-700)" }}>
      <div id="footer" className="section-spacing">
        <div className="container rr-container-1600">
          <div className="grc">
            <span className="grc-1 d-lg-block d-none rr-text-move rr-text-move scale" style={{ top: "216px" }}>
              <img src="/assets/imgs/footer/Envelopes.png" alt="" />
            </span>
            <div className="grc-6">
              <h2>Join my newsletter</h2>
              <p className="newsletter-title">
                Receive fresh articles straight in your inbox, every Friday morning. I also share interesting finds from the
                internet!
              </p>
            </div>

            <div className="grc-1"></div>

            <div className="grc-4">
              <form action="#">
                <div className="input-wrapper">
                  <input type="email" className="form-control-minimal" placeholder="Enter email" required />
                  <button type="submit" className="submit-arrow" style={{ color: "var(--neutral-700)" }}>
                    <i className="fa-solid fa-circle-arrow-up-right fs-1"></i>
                  </button>
                </div>

                <div className="form-check d-flex align-items-center gap-2 mb-3">
                  <input className="form-check-input" type="checkbox" id="consentCheck" required />
                  <label className="checkbox-label" htmlFor="consentCheck">
                    I agree to opt-in to Figma's mailing list.*
                  </label>
                </div>

                <div className="legal-text">
                  By clicking “Subscribe” you agree to our <a href="#">TOS</a> and <a href="#">Privacy Policy</a>.
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <footer className="footer-area6 rr-ov-hidden pt-5 pb-3 rr-bg-footer" style={{ borderRadius: "32px 32px 0 0" }}>
        <div className="container rr-container-1800">
          <div className="footer-area6-main position-relative">
            <div className="grc">
              {/* Column 1: Brand & Contact */}
              <div className="grc-3">
                <div className="footer-area4-widget">
                  <div className="mb-4">
                    <img src="/assets/imgs/logo/logo.svg" alt="Adomantra Logo" aria-label="Adomantra" style={{ width: "150px" }} />
                  </div>
                  <p className="mb-4" style={{ lineHeight: 1.7 }}>
                    We are the leading ISO 9001:2015 certified digital media company that turns bold ideas into powerful
                    results. Since our inception in 2012, innovation has been at the heart of what we do.
                  </p>
                </div>
                <div className="footer-area4-widget">
                  <h5 className="mb-3 footer-collapse-toggle d-flex align-items-center justify-content-between"
                    data-bs-toggle="collapse" data-bs-target="#footer-contact" aria-expanded="false">
                    Contact
                    <i className="fa-solid fa-chevron-down d-md-none"></i>
                  </h5>
                  <div className="collapse d-md-block" id="footer-contact">
                    <p className="mb-2"><i className="fa-solid fa-phone me-2"></i> +91 8800444999</p>
                    <p className="mb-2"><i className="fa-solid fa-envelope me-2"></i> info@adomantra.com</p>
                    <p className="mb-3"><i className="fa-solid fa-location-dot me-2"></i> New Delhi, India</p>
                    <div className="d-flex flex-column justify-content-start mt-4">
                      <div className="d-flex gap-3 mt-3">
                        <p className="fs-5">@adomantra</p>
                        <a href="https://www.facebook.com/adomantra" className="footer-social-icon" aria-label="Facebook">
                          <i className="fa-brands fa-facebook-f fs-3"></i>
                        </a>
                        <a href="https://twitter.com/adomantra" className="footer-social-icon" aria-label="Twitter">
                          <i className="fa-brands fa-x-twitter fs-3"></i>
                        </a>
                        <a href="https://www.linkedin.com/company/adomantra/" className="footer-social-icon" aria-label="LinkedIn">
                          <i className="fa-brands fa-linkedin-in fs-3"></i>
                        </a>
                        <a href="https://www.instagram.com/adomantra/" className="footer-social-icon" aria-label="Instagram">
                          <i className="fa-brands fa-instagram fs-3"></i>
                        </a>
                      </div>
                    </div>
                    <img src="/assets/imgs/footer/work-space.png" alt="Adomantra Workspace" className="d-block mt-5" style={{ width: "100%" }} />
                  </div>
                </div>
              </div>
              <div className="grc-1"></div>
              {/* Links Section: Now split into 4 categories within the grid */}
              <div className="grc-8">
                <div className="grc">
                  {/* Category 1: Quick Links */}
                  <div className="grc-3">
                    <div className="footer-area4-widget">
                      <h5 className="mb-3 footer-collapse-toggle d-flex align-items-center justify-content-between"
                        data-bs-toggle="collapse" data-bs-target="#footer-quick-links" aria-expanded="false">
                        Quick Links
                        <i className="fa-solid fa-chevron-down d-md-none"></i>
                      </h5>
                      <div className="collapse d-md-block" id="footer-quick-links">
                        <ul className="list-unstyled footer-nav">
                          <li><Link to="/">Home</Link></li>
                          <li><a href="/services">Portfolio</a></li>
                          <li><a href="/blogs">Blog Posts</a></li>
                          <li><a href="/team">Case Studies</a></li>
                          <li><a href="/contact">Press Release</a></li>
                          <li><a href="/about">What’s New</a></li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Category 2: Resources */}
                  <div className="grc-3">
                    <div className="footer-area4-widget">
                      <h5 className="mb-3 footer-collapse-toggle d-flex align-items-center justify-content-between"
                        data-bs-toggle="collapse" data-bs-target="#footer-resources" aria-expanded="false">
                        Resources
                        <i className="fa-solid fa-chevron-down d-md-none"></i>
                      </h5>
                      <div className="collapse d-md-block" id="footer-resources">
                        <ul className="list-unstyled footer-nav">
                          <li><a href="/career">Careers</a></li>
                          <li><a href="/contact-us">Contact Us</a></li>
                          <li><a href="#">Glossary</a></li>
                          <li><a href="#">Sitemap</a></li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Category 3: Solutions & Services */}
                  <div className="grc-3">
                    <div className="footer-area4-widget">
                      <h5 className="mb-3 footer-collapse-toggle d-flex align-items-center justify-content-between"
                        data-bs-toggle="collapse" data-bs-target="#footer-solutions" aria-expanded="false">
                        Solutions & Services
                        <i className="fa-solid fa-chevron-down d-md-none"></i>
                      </h5>
                      <div className="collapse d-md-block" id="footer-solutions">
                        <ul className="list-unstyled footer-nav">
                          <li><a href="#">CTV Advertising</a></li>
                          <li><a href="#">Rich Media Innovation</a></li>
                          <li><a href="#">Media Planning & Buying</a></li>
                          <li><a href="#">Programmatic Advertising</a></li>
                          <li><a href="#">Pay Per Click</a></li>
                          <li><a href="#">Content Marketing</a></li>
                          <li><a href="#">Search Engine Optimization</a></li>
                          <li><a href="#">Website & App Development</a></li>
                          <li><a href="#">Social Media Marketing</a></li>
                          <li><a href="#">Reputation Management</a></li>
                          <li><a href="#">WhatsApp Marketing</a></li>
                          <li><a href="#">Video Advertising</a></li>
                          <li><a href="#">Geo Agency</a></li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Category 4: Industries */}
                  <div className="grc-3">
                    <div className="footer-area4-widget">
                      <h5 className="mb-3 footer-collapse-toggle d-flex align-items-center justify-content-between"
                        data-bs-toggle="collapse" data-bs-target="#footer-industries" aria-expanded="false">
                        Industries
                        <i className="fa-solid fa-chevron-down d-md-none"></i>
                      </h5>
                      <div className="collapse d-md-block" id="footer-industries">
                        <ul className="list-unstyled footer-nav">
                          <li><a href="#">Hospitals & Healthcare</a></li>
                          <li><a href="#">Automobile</a></li>
                          <li><a href="#">Real Estate</a></li>
                          <li><a href="#">Travel & Hospitality</a></li>
                          <li><a href="#">FMCG & FMCD</a></li>
                          <li><a href="#">Education</a></li>
                          <li><a href="#">E-Commerce</a></li>
                          <li><a href="#">Security Services</a></li>
                          <li><a href="#">Information Technology</a></li>
                          <li><a href="#">Banking & Financial Services</a></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Background Image/Asset */}
              <div className="position-absolute end-0 bottom-0 gap-2 custom-pos"
                style={{ mixBlendMode: "darken", marginRight: "30px", marginBottom: "80px", zIndex: -1 }}>
                <img style={{ width: "400px", marginLeft: "20px" }} src="/assets/imgs/footer/work-space.png"
                  alt="ISO Certified Office" aria-label="ISO Certified" />
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="grc-12 mt-5 pt-4 border-top">
              <div className="grc">
                <div className="grc-4 text-center text-md-start">
                  <p className="small mb-0">© {currentYear} <strong>Adomantra</strong>. All Rights Reserved.</p>
                </div>
                <div className="grc-8 text-center text-md-end">
                  <a href="#" className="small me-3">Privacy Policy</a>
                  <a href="#" className="small me-3">Terms & Conditions</a>
                  <a href="#" className="small me-3">Sitemap</a>
                  <a href="#" className="small me-3">Disclaimer</a>
                  <a href="#" className="small me-3">Cookie Policy</a>
                  <a href="#" className="small">Accessibility</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
};
