import React from "react";
import profile from "../assets/images/profile.jpg"; 

const Hero = () => {
  return (
    <section className="hero" id="home">

      <div className="hero-left">
        <div className="img-box">
          <img src={profile} alt="profile" />
        </div>
      </div>

      <div className="hero-right">

        <p className="hello">HELLO THERE 👋</p>

        <h1>
          I'm <span>Antima</span><br />
          Fullstack Developer
        </h1>

        <p className="hero-text">
          Passionate B.Tech IoT student with a strong interest in
          Frontend Development. I love creating beautiful,
          responsive and user-friendly websites using React.
        </p>

        <div className="hero-btns">
          <button className="btn1">View Projects</button>
          <button className="btn2">Download CV</button>
        </div>

      </div>

    </section>
  );
};

export default Hero;