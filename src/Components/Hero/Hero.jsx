import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <>
      <p id="trust_para">TRUSTED BY FORWARD-THINKING TEAMS AT</p>

      <div className="div_icon">
        <div className="serv_div">
          <div className="inside_div">
            <i className="fa-brands fa-windows"></i>
          </div>
          <p className="pgraph">Nexaflow</p>
        </div>

        <div className="serv_div">
          <div className="inside_div">
            <i className="fa-solid fa-clock"></i>
          </div>
          <p className="pgraph">Meridian</p>
        </div>

        <div className="serv_div">
          <div className="inside_div">
            <i className="fa-solid fa-caret-up"></i>
          </div>
          <p className="pgraph">Vanta Labs</p>
        </div>

        <div className="serv_div">
          <div className="inside_div">
            <i className="fa-solid fa-square"></i>
          </div>
          <p className="pgraph">Pulsar HQ</p>
        </div>

        <div className="serv_div">
          <div className="inside_div">
            <i className="fa-solid fa-user"></i>
          </div>
          <p className="pgraph">Arclight</p>
        </div>

        <div className="serv_div">
          <div className="inside_div">
            <i className="fa-solid fa-square-caret-up"></i>
          </div>
          <p className="pgraph">Korova Co.</p>
        </div>
      </div>

      <br />
      <br />
    </>
  );
};

export default Hero;