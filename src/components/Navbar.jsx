import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const snowballs = [
    [4, 4, 2.1], [9, 11, 3.4], [14, 8, 2.7], [18, 14, 4.1],
    [24, 5, 2.4], [29, 12, 3.8], [36, 7, 2.3], [42, 15, 4.6],
    [48, 4, 3.1], [54, 10, 2.5], [60, 6, 4.3], [66, 13, 2.8],
    [72, 8, 3.6], [78, 4, 2.2], [84, 13, 4.8], [91, 7, 3.2],
    [96, 11, 2.6],
  ];

  return (
    <nav className="navbar">
      <div className="snow-layer" aria-hidden="true">
        {snowballs.map(([left, delay, duration], index) => (
          <span
            key={index}
            style={{
              "--left": `${left}%`,
              "--delay": `-${delay}s`,
              "--duration": `${duration + 5}s`,
              "--size": `${4 + (index % 4)}px`,
            }}
          />
        ))}
      </div>
      <div className="nav-container">
        <a href="#home" className="nav-logo">
          P. Surya <span>Sankar</span>
        </a>
        <ul className="nav-menu">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact" className="nav-btn">Let's talk</a></li>
        </ul>
        <button className="menu-icon" type="button" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>
      <ul className={`mobile-menu ${open ? "show" : ""}`}>
        <li onClick={() => setOpen(false)}><a href="#home">Home</a></li>
        <li onClick={() => setOpen(false)}><a href="#about">About</a></li>
        <li onClick={() => setOpen(false)}><a href="#skills">Skills</a></li>
        <li onClick={() => setOpen(false)}><a href="#experience">Experience</a></li>
        <li onClick={() => setOpen(false)}><a href="#projects">Projects</a></li>
        <li onClick={() => setOpen(false)}><a href="#contact" className="mobile-btn">Let's talk</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
