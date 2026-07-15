import React from "react";
import "./Collaboration.css";

const Collaboration = () => {
  return (
    <div id="sect-ion">
      <br />
      <br />
      <br />

      <div className="sect-ion_div1">
        <p
          style={{
            color: "rgb(74, 148, 148)",
            fontWeight: "bold",
          }}
        >
          03 - TEAM COLLABORATION
        </p>

        <br />

        <h1>
          Comments, context,
          <br />
          and <span style={{ fontStyle: "italic", fontWeight: "600" }}>clarity</span>
        </h1>

        <br />

        <p
          style={{
            color: "rgb(9,74,59)",
            lineHeight: "2",
          }}
        >
          Annotate anything, assign tasks inline, and resolve conversations
          <br />
          without switching tabs. The work and the discussion stay together.
        </p>

        <br />

        <div className="sect-ion_para">
          <p className="dspara">
            <i className="fa-regular fa-circle-check"></i> Inline comments on any
            data point
          </p>

          <p className="dspara">
            <i className="fa-regular fa-circle-check"></i> Threaded task
            assignments
          </p>

          <p className="dspara">
            <i className="fa-regular fa-circle-check"></i> Real-time presence and
            live cursors
          </p>
        </div>
      </div>

      <div className="card">
        <div className="card_online">
          <p style={{ color: "rgb(5,69,58)" }}>Online now</p>

          <div className="circle_div">
            <div className="circle a">A</div>
            <div className="circle b">K</div>
            <div className="circle c">M</div>
            <div className="circle d">+5</div>
          </div>
        </div>

        <div className="card_task">
          <p style={{ color: "rgb(5,69,58)" }}>Open tasks</p>
          <h2>37</h2>
        </div>

        <div className="card-comments">
          <p>Recent comments</p>

          <br />
          <br />

          <p className="card_p">
            Alex <i className="fa-solid fa-arrow-right-long"></i> Q3 chart updated
            <button className="resolve">Resolved</button>
          </p>

          <br />

          <p className="card_p">
            Kim <i className="fa-solid fa-arrow-right-long"></i> Review needed
            <button className="open">Open</button>
          </p>

          <br />

          <p className="card_p">
            Maya <i className="fa-solid fa-arrow-right-long"></i> Approved &
            shipped
            <button className="done_btn">Done</button>
          </p>

          <br />
        </div>
      </div>

      <br />

      <hr />

      <section className="stats">
        <div className="stat-box">
          <div className="line"></div>

          <h2>
            17<span>k+</span>
          </h2>

          <h4>Teams Worldwide</h4>

          <p>Across 80+ countries</p>
        </div>

        <div className="stat-box">
          <div className="line"></div>

          <h2>
            11<span>%</span>
          </h2>

          <h4>Avg. Productivity Gain</h4>

          <p>Measured in first 30 days</p>
        </div>

        <div className="stat-box">
          <div className="line"></div>

          <h2>
            34.3<span>%</span>
          </h2>

          <h4>Uptime SLA</h4>

          <p>Guaranteed and monitored</p>
        </div>

        <div className="stat-box">
          <div className="line"></div>

          <h2>
            6<span>h</span>
          </h2>

          <h4>Saved Per Team Weekly</h4>

          <p>On average across all plans</p>
        </div>
      </section>
    </div>
  );
};

export default Collaboration;