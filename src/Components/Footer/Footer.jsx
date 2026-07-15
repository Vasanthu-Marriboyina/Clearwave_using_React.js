import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <section id="cw-footer-section">
      <br />
      <br />
      <br />

      <div className="cw-cta-card">
        <div className="cw-cta-content">
          <button className="cw-cta-badge">GET STARTED TODAY</button>

          <h1 className="cw-cta-title">
            Ready for a <br />
            <span>clearer workflow?</span>
          </h1>

          <p className="cw-cta-text">
            Join 50,000+ teams who replaced chaos with clarity.
            <br />
            Set up in under 10 minutes.
          </p>
        </div>

        <div className="cw-cta-buttons">
          <button className="cw-primary-btn">
            Start Free Trial{" "}
            <i className="fa-solid fa-arrow-right-long"></i>
          </button>

          <button className="cw-secondary-btn">
            Schedule a Demo
          </button>
        </div>
      </div>

      <footer className="cw-footer">
        <div className="cw-footer-container">
          <div className="cw-footer-brand">
            <h2>
              clear<span>wave</span>
            </h2>

            <p>
              The calm, powerful workspace for teams that want to focus on work
              and not on managing it.
            </p>

            <div className="cw-social-icons">
              <a href="#">
                <i className="fa-brands fa-x-twitter"></i>
              </a>

              <a href="#">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>

              <a href="#">
                <i className="fa-brands fa-youtube"></i>
              </a>

              <a href="#">
                <i className="fa-brands fa-tiktok"></i>
              </a>
            </div>
          </div>

          <div className="cw-footer-links">
            <h4>PRODUCT</h4>

            <a href="#">Features</a>
            <a href="#">Mobile App</a>
            <a href="#">Pricing</a>
            <a href="#">Integrations</a>
            <a href="#">Changelog</a>
          </div>

          <div className="cw-footer-links">
            <h4>COMPANY</h4>

            <a href="#">About</a>
            <a href="#">Blog</a>
            <a href="#">Careers</a>
            <a href="#">Press Kit</a>
            <a href="#">Status</a>
          </div>

          <div className="cw-footer-links">
            <h4>SUPPORT</h4>

            <a href="#">Help Center</a>
            <a href="#">Documentation</a>
            <a href="#">Security</a>
            <a href="#">Contact</a>
            <a href="#">Community</a>
          </div>
        </div>

        <div className="cw-footer-bottom">
          <p>© 2026 ClearWave. Design by TemplateMo</p>

          <div className="cw-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Footer;