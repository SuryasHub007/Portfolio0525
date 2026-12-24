import React from "react";
import "./Skills.css";
import { FaReact, FaNodeJs, FaGitAlt, FaAws, FaFigma, FaDatabase } from "react-icons/fa";
import { SiDotnet, SiMysql, SiPostgresql, SiFirebase, SiFlutter, SiJavascript } from "react-icons/si";

const skills = [
  { name: "React.js", icon: <FaReact /> },
  { name: "React Native", icon: <FaReact /> },
  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "Node.js", icon: <FaNodeJs /> },
  { name: ".NET", icon: <SiDotnet /> },
  { name: "MySQL", icon: <SiMysql /> },
  { name: "PostgreSQL", icon: <SiPostgresql /> },
  { name: "Firebase", icon: <SiFirebase /> },
  { name: "Flutter", icon: <SiFlutter /> },
  { name: "AWS", icon: <FaAws /> },
  { name: "Git", icon: <FaGitAlt /> },
  { name: "Figma", icon: <FaFigma /> },
];

const Skills = () => (
  <section id="skills" className="skills-section section">
    <div className="section-shell">
      <div className="section-heading">
        <p className="eyebrow">Technical toolkit</p>
        <h2>Skills & technologies</h2>
      </div>
      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <div className="skill-icon">{skill.icon}</div>
            <p>{skill.name}</p>
          </div>
        ))}
      </div>
      <div className="skill-summary">
        <div><FaDatabase /><span><strong>Databases</strong><small>MySQL · PostgreSQL</small></span></div>
        <div><FaFigma /><span><strong>Design</strong><small>Figma · UI/UX</small></span></div>
        <div><FaAws /><span><strong>Cloud</strong><small>AWS · Azure · Vercel</small></span></div>
      </div>
    </div>
  </section>
);

export default Skills;
