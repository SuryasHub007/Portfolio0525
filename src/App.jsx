import React from "react";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Snowfall from "./components/Snowfall";
import "./App.css";

function App() {
  return (
    <div className="portfolio">
      <Snowfall />
      <Navbar />
      <Header />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </div>
  );
}

const Experience = () => {
  const roles = [
    {
      period: "Mar 2026 - Present",
      company: "Kanvorax Private Limited",
      location: "Chennai",
      role: "Full Stack Developer",
      detail: "Building and maintaining web and mobile features for a School Management ERP.",
    },
    {
      period: "Nov 2025 - Mar 2026",
      company: "Jeka Innovation",
      location: "Kovilpatti",
      role: "Full Stack Developer",
      detail: "Designed and developed a role-based SaaS payroll dashboard in React.js.",
    },
    {
      period: "Aug 2024 - Jul 2025",
      company: "Technoseyali Software",
      location: "Trichy",
      role: "Software Developer",
      detail: "Built React applications, React Native experiences, and Firebase/AWS integrations.",
    },
    {
      period: "Dec 2023 - Jun 2024",
      company: "TSmartiApps Technology",
      location: "Chennai",
      role: "Junior Angular Developer · Final Year Project",
      detail: "Worked on a multi-country payroll system, developing an email module and automated document generation workflows.",
    },
  ];

  return (
    <section id="experience" className="experience-section section">
      <div className="section-shell">
        <div className="section-heading">
          <p className="eyebrow">Career journey</p>
          <h2>Experience</h2>
        </div>
        <div className="timeline">
          {roles.map((item) => (
            <article className="timeline-item" key={`${item.company}-${item.period}`}>
              <div className="timeline-marker" />
              <div className="timeline-period">{item.period}</div>
              <div className="timeline-card">
                <p className="timeline-company">{item.company} · {item.location}</p>
                <h3>{item.role}</h3>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default App;
