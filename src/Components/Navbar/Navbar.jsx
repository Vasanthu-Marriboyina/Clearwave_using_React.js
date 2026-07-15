import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <>
    <div id="header">
      <div className="heading">
        <ul id="logo">
          <li className="logo1">clear</li>
          <li className="logo2">wave</li>
        </ul>

        <div id="navbar">
          <a href="#">App</a>
          <a href="#">Features</a>
          <a href="#">Pricing</a>
          <a href="#">Reviews</a>
          <a href="#">FAQ</a>
        </div>

        <p id="signin">Sign in</p>

        <button>Start Free Trial</button>
      </div>
      <br />
      <div className="color">
        <div className="cir_cle red"></div>
        <div className="cir_cle yellow"></div>
        <div className="cir_cle green"></div>
      </div>

      <div id="workflow">
        <p id="para1">
          <i className="fa-solid fa-circle-chevron-up"></i> Rated{" "}
          <span id="span1">#1 Productivity SaaS</span> of 2004
        </p>

        <h1 id="head1">Your workflow,</h1>
        <h1 id="head2">Finally clear.</h1>

        <br />

        <p id="para2">
          clear wave unifies your teams projects,data and <br />
          communication into one calm,focused surface.Less noise,
          <br />
          more done.
        </p>

        <br />
        <br />

        <button id="btn1">
          Start Free - No Card{" "}
          <i className="fa-solid fa-arrow-right"></i>
        </button>

        <button id="btn2">
          <i className="fa-solid fa-caret-right"></i> see it in action
        </button>
      </div>

      <div id="team_card">
        <br />
        <p id="team">Team Performance</p>

        <div className="chart">
          <div className="bar empty e1"></div>
          <div className="bar empty e2"></div>
          <div className="bar empty e3"></div>
          <div className="bar filled h1"></div>
          <div className="bar empty e4"></div>
          <div className="bar filled h2"></div>
          <div className="bar empty e5"></div>
          <div className="bar filled h3"></div>
        </div>

        <div id="parentcard">
          <div className="ca_rd">
            <h3 className="card1">
              94<span className="sp">%</span>
            </h3>
            <p className="pg">Task Rate</p>
            <h4 className="si">+12%</h4>
          </div>

          <div className="ca_rd">
            <h3 className="card1">
              2.4<span className="sp">k</span>
            </h3>
            <p className="pg">Active Users</p>
            <h4 className="si">+8%</h4>
          </div>

          <div className="ca_rd">
            <h3 className="card1">
              18<span className="sp">h</span>
            </h3>
            <p className="pg">Saved /Week</p>
            <h4 className="si">+24%</h4>
          </div>
        </div>
      </div>

      <div className="output">
        <h3>
          <i className="fa-solid fa-arrow-up"></i> 34%
        </h3>
        <p>Output this week</p>
      </div>

      <div className="integration">
        <i className="fa-brands fa-bandcamp fa-3x"></i>

        <h5 className="integ int2">New Integration</h5>

        <p className="integ int1">Stack connected just now</p>
      </div>

      <div className="card_div">
        <div className="btncard">
          <p>
            <i className="fa-solid fa-shield-halved"></i> SOC 2 certified
          </p>
        </div>

        <div className="btncard">
          <p>
            <i className="fa-solid fa-bolt"></i> 99.9% upto SLA
          </p>
        </div>

        <div className="btncard">
          <p>
            <i className="fa-solid fa-user-tie"></i> 50 k Plus Teams
          </p>
        </div>
      </div>

    
      <br />
    </div>
    </>
  );
};

export default Navbar;