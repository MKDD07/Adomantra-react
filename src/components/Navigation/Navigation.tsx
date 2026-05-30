import React from "react";

export const Navigation: React.FC = () => {
  return (
    <nav className="main-menu">
      <ul className="navigation clearfix">
        <li>
          <a href="portfolio.html">Portfolio</a>
        </li>
        <li>
          <a href="service.html">Services</a>
        </li>
        <li className="menu-item-has-children">
          <a href="https://www.adomantra.com/insights">
            Insights <i className="fa-solid fa-chevron-down dropdown-arrow"></i>
          </a>
          <ul className="dp-menu">
            <li className="menu-item-has-children">
              <a href="blog.html">
                Blog Post <i className="fa-solid fa-chevron-right dropdown-arrow"></i>
              </a>
              <ul className="dp-menu">
                <li>
                  <a href="https://www.adomantra.com/blog/dv360-vs-the-trade-desk-vs-amazon-dsp">
                    DV360 vs The Trade Desk vs Amazon DSP
                  </a>
                </li>
                <li>
                  <a href="https://www.adomantra.com/blog/what-is-real-time-bidding-rtb-guide">
                    What is RTB — Real-Time Bidding Guide
                  </a>
                </li>
                <li>
                  <a href="https://www.adomantra.com/blog/digital-marketing-for-educational-institutes">
                    Digital Marketing for Educational Institutes
                  </a>
                </li>
                <li>
                  <a href="https://www.adomantra.com/blog/near-me-searches-for-hospitals-and-clinic">
                    "Near Me" Searches for Hospitals &amp; Clinics
                  </a>
                </li>
              </ul>
            </li>
            <li className="menu-item-has-children">
              <a href="https://www.adomantra.com/case-study">
                Case Studies <i className="fa-solid fa-chevron-right dropdown-arrow"></i>
              </a>
              <ul className="dp-menu">
                <li>
                  <a
                    href="https://www.adomantra.com/case-study-detail/malabar-jewellery"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Malabar Jewellery
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.adomantra.com/case-study-detail/food-delivery"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Food Delivery
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.adomantra.com/case-study-detail/ola-app-amp-play"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ola App &amp; Play
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.adomantra.com/case-study-detail/real-estate"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Real Estate
                  </a>
                </li>
              </ul>
            </li>
            <li className="menu-item-has-children">
              <a href="https://www.adomantra.com/press-release">
                Press Release <i className="fa-solid fa-chevron-right dropdown-arrow"></i>
              </a>
              <ul className="dp-menu">
                <li>
                  <a
                    rel="nofollow noreferrer"
                    href="https://www.financialexpress.com/business/brandwagon-adomantra-digital-ropes-in-vikas-pandey-as-marketing-and-business-head-3083667/"
                  >
                    Vikas Pandey as Marketing Head
                  </a>
                </li>
                <li>
                  <a
                    rel="nofollow noreferrer"
                    href="https://www.business-standard.com/article/news-ani/mass-personalisation-key-to-gain-wallet-share-in-online-video-advertising-in-2018-117112800401_1.html"
                  >
                    Video Advertising
                  </a>
                </li>
                <li>
                  <a
                    rel="nofollow noreferrer"
                    href="https://www.business-standard.com/article/news-ani/national-e-governance-division-empanels-adomantra-as-digital-media-agency-116101300336_1.html"
                  >
                    National E-Governance Division
                  </a>
                </li>
              </ul>
            </li>
            <li className="menu-item-has-children">
              <a href="https://www.adomantra.com/whats-new">
                What's New <i className="fa-solid fa-chevron-right dropdown-arrow"></i>
              </a>
              <ul className="dp-menu">
                <li>
                  <a href="https://www.adomantra.com/whats-new/discover-how-companies-are-balancing-personalized-marketing-with-user-privacy-concerns">
                    Personalized Marketing &amp; Privacy
                  </a>
                </li>
                <li>
                  <a href="https://www.adomantra.com/whats-new/the-growing-popularity-of-short-form-video-content">
                    Short-form Video Content
                  </a>
                </li>
                <li>
                  <a href="https://www.adomantra.com/whats-new/increasing-importance-of-optimizing-content-for-voice-search">
                    Optimizing for Voice Search
                  </a>
                </li>
                <li>
                  <a href="https://www.adomantra.com/whats-new/keeping-up-with-the-latest-updates-on-seo-and-algorithm-changes">
                    SEO &amp; Algorithm Updates
                  </a>
                </li>
              </ul>
            </li>
          </ul>
        </li>
        <li>
          <a href="team.html">Our Team</a>
        </li>
        <li>
          <a href="contact.html">Contact us</a>
        </li>
      </ul>
    </nav>
  );
};
