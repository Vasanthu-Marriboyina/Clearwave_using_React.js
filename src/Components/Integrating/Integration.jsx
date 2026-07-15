import React from "react";
import "./Integration.css";

const Integration = () => {
  return (
    <>
      {/* Integrations Section */}

      <section id="cw-integrations">
        <div className="cw-int-tag">• INTEGRATIONS</div>

        <h1 className="cw-int-title">
          Connects with your <br />
          <span>existing stack</span>
        </h1>

        <div className="cw-logo-grid">
          <span>Slack</span>
          <span>Google Sheets</span>
          <span>Google Drive</span>
          <span>Zapier</span>
          <span>Stripe</span>
          <span>GitHub</span>
          <span>Notion</span>

          <span>Mailchimp</span>
          <span>HubSpot</span>
          <span>Airtable</span>
          <span>Intercom</span>
          <span>Salesforce</span>
          <span>Figma</span>
          <span>Linear</span>
        </div>

        <div className="cw-extra-apps">
          <button>Jira</button>
          <button>Webflow</button>
        </div>
      </section>

      {/* FAQ Section */}

      <section id="cw-faq">
        <div className="cw-faq-left">
          <div className="cw-faq-tag">• FAQ</div>

          <h2 className="cw-faq-title">
            Questions,
            <br />
            <span>answered</span>
          </h2>

          <p className="cw-faq-text">
            Can't find what you're looking for?
            <br />
            Reach our team at hello@clearwave.io —
            <br />
            we reply within 2 hours.
          </p>

          <a href="#">+ Expand all</a>
        </div>

        <div className="cw-faq-right">
          <div className="cw-faq-item">
            <span>Is there a free trial?</span>
            <button>+</button>
          </div>

          <div className="cw-faq-item">
            <span>How does pricing work for larger teams?</span>
            <button>+</button>
          </div>

          <div className="cw-faq-item">
            <span>Can I migrate data from another tool?</span>
            <button>+</button>
          </div>

          <div className="cw-faq-item">
            <span>What does the 99.9% uptime SLA mean?</span>
            <button>+</button>
          </div>

          <div className="cw-faq-item">
            <span>Is my data secure?</span>
            <button>+</button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Integration;