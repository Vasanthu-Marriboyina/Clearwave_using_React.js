import React from "react";
import "./Pricing.css";

const Pricing = () => {
  return (
    <section id="pricing-section">
      <div className="pricing-badge">• PRICING</div>

      <h1 className="pricing-title">
        Simple, <span>transparent</span> pricing
      </h1>

      <p className="pricing-subtitle">
        No hidden fees. No surprise overages. Cancel anytime.
      </p>

      <div className="pricing-toggle">
        <span>Monthly</span>

        <div className="pricing-switch"></div>

        <span>Annual</span>

        <small>Save 35%</small>
      </div>

      <div className="pricing-cards">
        {/* Starter */}

        <div className="pricing-card">
          <h5>STARTER</h5>

          <div className="pricing-price">
            <span>$</span>20<small>/mo</small>
          </div>

          <p className="pricing-text">
            For individuals and small teams getting started with structured
            workflows.
          </p>

          <hr />

          <ul>
            <li>
              <i className="fa-regular fa-circle-check"></i>
              Up to 5 team members
            </li>

            <li>
              <i className="fa-regular fa-circle-check"></i>
              10 active dashboards
            </li>

            <li>
              <i className="fa-regular fa-circle-check"></i>
              Basic automations (50/mo)
            </li>

            <li>
              <i className="fa-regular fa-circle-check"></i>
              7-day data history
            </li>

            <li>
              <i className="fa-regular fa-circle-check"></i>
              Email support
            </li>
          </ul>

          <button>Start Free Trial</button>
        </div>

        {/* Professional */}

        <div className="pricing-card pricing-featured">
          <div className="pricing-popular">
            MOST POPULAR
          </div>

          <h5>PROFESSIONAL</h5>

          <div className="pricing-price">
            <span>$</span>60<small>/mo</small>
          </div>

          <p className="pricing-text">
            For growing teams that need powerful automation and advanced
            reporting.
          </p>

          <hr />

          <ul>
            <li>
              <i className="fa-regular fa-circle-check"></i>
              Up to 25 team members
            </li>

            <li>
              <i className="fa-regular fa-circle-check"></i>
              Unlimited dashboards
            </li>

            <li>
              <i className="fa-regular fa-circle-check"></i>
              Advanced automations
            </li>

            <li>
              <i className="fa-regular fa-circle-check"></i>
              90-day data history
            </li>

            <li>
              <i className="fa-regular fa-circle-check"></i>
              Priority chat support
            </li>

            <li>
              <i className="fa-regular fa-circle-check"></i>
              Mobile app access
            </li>
          </ul>

          <button>Start Free Trial</button>
        </div>

        {/* Enterprise */}

        <div className="pricing-card">
          <h5>ENTERPRISE</h5>

          <div className="pricing-price">
            <span>$</span>150<small>/mo</small>
          </div>

          <p className="pricing-text">
            For large organizations with custom requirements and compliance
            needs.
          </p>

          <hr />

          <ul>
            <li>
              <i className="fa-regular fa-circle-check"></i>
              Unlimited members
            </li>

            <li>
              <i className="fa-regular fa-circle-check"></i>
              Custom integrations &amp; API
            </li>

            <li>
              <i className="fa-regular fa-circle-check"></i>
              SSO &amp; advanced permissions
            </li>

            <li>
              <i className="fa-regular fa-circle-check"></i>
              Unlimited data history
            </li>

            <li>
              <i className="fa-regular fa-circle-check"></i>
              Dedicated success manager
            </li>

            <li>
              <i className="fa-regular fa-circle-check"></i>
              SOC 2 compliance reports
            </li>
          </ul>

          <button>Contact Sales</button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;