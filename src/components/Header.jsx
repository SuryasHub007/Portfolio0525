import React from "react";
import { FaGithub, FaLinkedin, FaArrowDown } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import "./Header.css";
import profileImg from "../assets/ss.jpg";

const Header = () => (
  <header id="home" className="hero">
    <div className="hero-grid">
      <div className="hero-copy">
        <p className="availability"><span /> Available for opportunities</p>
        <h1>
          <span className="name-line"><span className="name-gold">Surya</span> <em className="name-sankar">Sankar</em></span>
          <span className="name-line"><em className="name-paramasivam">Paramasivam</em></span>
        </h1>
        <p className="hero-role">Web Developer · Full Stack Developer · MCA Graduate</p>
        <p className="hero-desc">
          I’m Surya Sankar Paramasivam, a full stack developer specializing in React, React Native,
          Node.js, and .NET. I build scalable web and mobile experiences that feel fast,
          purposeful, and easy to use.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn primary">Explore my work <FaArrowDown /></a>
          <a href="mailto:suryasankarsivam786@gmail.com" className="btn secondary"><HiOutlineMail /> Email me</a>
        </div>
        <div className="hero-social">
          <a href="https://github.com/SuryasHub007" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/surya-sankar-paramasivam-85a8a5254/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
        </div>
      </div>
      <div className="hero-visual" aria-label="Portrait of Surya Sankar">
        <div className="portrait-frame">
          <div className="portrait-ring" />
          <img src={profileImg} alt="Surya Sankar Paramasivam" />
        </div>
        <div className="floating-card card-one"><strong>2+</strong><span>Years of<br />experience</span></div>
        <div className="floating-card card-two"><strong>5+</strong><span>Featured<br />projects</span></div>
      </div>
    </div>
  </header>
);

export default Header;
