import React from "react";
import "./Ratings.css";

const Ratings = () => {
  return (
    <section id="testimonial-section">
      <h1 className="testimonial-title">
        Teams that <span>love</span> Clearwave
      </h1>

      <p className="testimonial-subtitle">
        Don't take our word for it — here's what real teams say after 90
        <br />
        days.
      </p>

      <div className="testimonial-top-row">
        {/* Large Card */}
        <div className="testimonial-card testimonial-large">
          <div className="testimonial-stars">
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
          </div>

          <p className="testimonial-text">
            "We replaced three separate tools with ClearWave and actually have
            fewer meetings now. The automation flows handle the handoffs our
            team used to spend mornings sorting out. It's the calmest our
            workflow has ever felt."
          </p>

          <div className="testimonial-user">
            <div className="testimonial-avatar">SL</div>

            <div>
              <h4>Sarah Lindqvist</h4>
              <p>Head of Operations - Stratum IO</p>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="testimonial-card test_card">
          <div className="testimonial-stars">
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
          </div>

          <p className="testimonial-text">
            "Onboarding our 30-person team took one afternoon. The learning
            curve is genuinely flat."
          </p>

          <div className="testimonial-user">
            <div className="testimonial-avatar">PK</div>

            <div>
              <h4>Priya Kapoor</h4>
              <p>Engineering Lead - Vanta Labs</p>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="testimonial-card test_card">
          <div className="testimonial-stars">
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
          </div>

          <p className="testimonial-text">
            "The mobile app alone justified the switch. I can review dashboards
            and approve tasks between meetings without opening my laptop."
          </p>

          <div className="testimonial-user">
            <div className="testimonial-avatar">MR</div>

            <div>
              <h4>Marcus Reyes</h4>
              <p>Product Director - Meridian</p>
            </div>
          </div>
        </div>
      </div>

      <div className="testimonial-bottom-row">
        {/* Card 4 */}
        <div className="testimonial-card testimonial-small">
          <p className="testimonial-text">
            "...ahead of what we had. We can finally show stakeholders live
            data instead of preparing decks."
          </p>

          <div className="testimonial-user">
            <div className="testimonial-avatar">TW</div>

            <div>
              <h4>Tom Wainwright</h4>
              <p>CFO - Pulsar HQ</p>
            </div>
          </div>
        </div>

        {/* Card 5 */}
        <div className="testimonial-card testimonial-small">
          <p className="testimonial-text">
            "Had a custom integration question answered in under two hours."
          </p>

          <div className="testimonial-user">
            <div className="testimonial-avatar">AN</div>

            <div>
              <h4>Aiko Nakamura</h4>
              <p>CTO - Nexaflow</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Ratings;