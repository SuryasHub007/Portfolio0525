import React from "react";
import "./About.css";
import profileImg from "../assets/ss.jpg";

const About = () => (
  <section id="about" className="about-section section">
    <div className="about-container">
      <div className="about-image-wrap">
        <img src={profileImg} alt="Surya Sankar Paramasivam" className="about-image" />
        <div className="about-badge">MCA</div>
      </div>
      <div className="about-text">
        <p className="eyebrow">About me</p>
        <h2>Turning complex problems into <span>simple experiences.</span></h2>
        <p className="about-para">
          I’m a full stack developer from Ettayapuram, Tamil Nadu, with experience across
          SaaS dashboards, school management platforms, enterprise websites, and mobile apps.
        </p>
        <p className="about-para">
          My approach combines thoughtful interface design with reliable engineering,
          using React and React Native on the frontend and Node.js, .NET, and SQL
          databases on the backend.
        </p>
        <div className="about-facts">
          <div><strong>2+</strong><span>Years experience</span></div>
          <div><strong>MCA</strong><span>2024 graduate</span></div>
          <div><strong>Full Stack</strong><span>Web & mobile</span></div>
        </div>
        <a href="#experience" className="text-link">View my experience <span>→</span></a>
      </div>
    </div>
  </section>
);

export default About;
