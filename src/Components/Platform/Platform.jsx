import React from "react";
import "./Platform.css";

const Platform = () => {
  return (
    <div id="section">
      <div className="sec_div1">
        <br />

        <p id="sec_para1">Platform Features</p>

        <h1 className="sec_h1">
          Built for <span className="sec_span">clarity</span>
        </h1>

        <h1 className="sec_h1">at every scale</h1>

        <p className="sec_para">
          Every feature is designed to reduce friction and surface what
        </p>

        <p className="sec_para2">
          matters. No bloat, no configuration maze
        </p>
      </div>

      <br />
      <br />

      <div className="sectionb">
        <p className="sectionb_p">01 - UNIFIED DASHBOARD</p>

        <h1 className="sectionb_h1">
          Every metric, one calm surface
        </h1>

        <p className="sectionb_para1">
          Pull data from any source into single, composable view. Share live
          <br />
          dashboards with stakeholders - no exports, no screenshots.
        </p>

        <div className="sectionb_paradiv">
          <p className="sectionb_para">
            <i className="fa-regular fa-circle-check"></i> Real-time data sync
            across all sources
          </p>

          <p className="sectionb_para">
            <i className="fa-regular fa-circle-check"></i> Role-based sharing
            with granular permissions
          </p>

          <p className="sectionb_para">
            <i className="fa-regular fa-circle-check"></i> Drag-and-drop widget
            builder
          </p>
        </div>
      </div>

      <div className="sectionc">
        <div className="sectionc_div">
          <div className="sect_div">
            <p
              style={{
                color: "rgb(67,183,144)",
                marginTop: "5px",
              }}
            >
              Monthly Revenue
            </p>

            <h4
              style={{
                marginTop: "10px",
                fontWeight: "bold",
              }}
            >
              $84.2k
            </h4>

            <div className="out_div">
              <div className="in_div"></div>
            </div>
          </div>

          <div className="sect_div">
            <p
              style={{
                color: "rgb(67,183,144)",
                marginTop: "5px",
              }}
            >
              Active Users
            </p>

            <h4
              style={{
                marginTop: "10px",
                fontWeight: "bold",
              }}
            >
              12,481
            </h4>

            <div className="out_div">
              <div className="in_div inchange"></div>
            </div>
          </div>
        </div>

        <div className="s_div" style={{padding:"10px",height:"32vh"}}>
          <p
            style={{
              color: "rgb(34,88,70)",
              fontSize: "15px",
            }}
          >
            Recent Activity
          </p>

          <br />

          <div className="sec_div">
            <p className="sectionc_para">Q3 Report Synced</p>

            <p className="sectionc_pgraph done"style={{marginLeft:"45px",height:"4vh"}}>Done</p>
          </div>

          <br />

          <div className="sec_div">
            <p className="sectionc_para">
              Team Review Pending
            </p>

            <p className="sectionc_pgraph active"style={{height:"4vh",position:"relative",bottom:"3px"}}>
              Active
            </p>
          </div>

          <br />

          <div className="sec_div">
            <p className="sectionc_para">
              Analytics Export
            </p>

            <p className="sectionc_pgraph"style={{height:"4vh",position:"relative",bottom:"2px",left:"2px", padding:"2px"}}>
              Queued
            </p>
          </div>
        </div>
      </div>

      <br />
      <br />
      <br />
      <br />
      <br />
      <br />

      <div className="sectiond">
        <div className="sectiond_div1">
          <div className="secd">
            <p className="secd_para">
              Weekly digest{" "}
              <i className="fa-solid fa-arrow-right"></i>{" "}
              Slack
            </p>

            <button className="secdbtn run">
              Running
            </button>
          </div>

          <br />

          <div className="secd">
            <p className="secd_para">
              Load Scored{" "}
              <i className="fa-solid fa-arrow-right"></i>{" "}
              Notify sales
            </p>

            <button className="secdbtn">
              Running
            </button>
          </div>

          <br />

          <div className="secd">
            <p className="secd_para">
              Invoice due{" "}
              <i className="fa-solid fa-arrow-right"></i>{" "}
              Alert CFO
            </p>

            <button className="secdbtn actbtn">
              Active
            </button>
          </div>

          <br />

          <div className="secd">
            <p className="secd_para">
              Report sync{" "}
              <i className="fa-solid fa-arrow-right"></i>{" "}
              Drive
            </p>

            <button className="secdbtn pausedbtn">
              Paused
            </button>
          </div>
        </div>

        <br />

        <div className="secd2 sd2">
          <p
            style={{
              color: "rgb(102,220,179)",
            }}
          >
            Hours Saved This Month
          </p>

          <h3>148h</h3>

          <div className="sd_parent">
            <div className="sd_child"></div>
          </div>
        </div>

        <br />

        <div className="secd2 sd3">
          <p
            style={{
              color: "rgb(102,220,179)",
            }}
          >
            Flows
          </p>

          <h3>24</h3>
        </div>
      </div>

      <div className="dsdiv">
        <h1>
          Routines that run
          <br />
          <span className="h1_span">
            themselves
          </span>
        </h1>

        <br />

        <p className="dsdivpg">
          Build automation flows with natural language.
          Clearwave
          <br />
          understands your intent and suggests the
          next step – no flowchart
          <br />
          diagrams needed.
        </p>

        <br />

        <div className="dspoints">
          <p className="dspara">
            <i className="fa-regular fa-circle-check"></i>{" "}
            Natural language automation builder
          </p>

          <p className="dspara">
            <i className="fa-regular fa-circle-check"></i>{" "}
            500+ pre-built trigger templates
          </p>

          <p className="dspara">
            <i className="fa-regular fa-circle-check"></i>{" "}
            Full audit trail for every action
          </p>
        </div>
      </div>
    </div>
  );
};

export default Platform;