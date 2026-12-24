import React from "react";
import "./Projects.css";

const projects = [
  {
    title: "Payroll SaaS Dashboard",
    tech: ["React.js", "Tailwind CSS"],
    number: "01",
    link: "#contact",
    description: "Role-based payroll management with organization controls, attendance, leave, payroll analytics, and employee payslip workflows.",
  },
  {
    title: "School ERP & Mobile App",
    tech: ["React", "React Native"],
    number: "02",
    link: "#contact",
    description: "A connected school management platform for web and mobile, supporting essential administrative and communication workflows.",
  },
  {
    title: "Multi-country Payroll & Document Automation",
    tech: ["Angular", "AWS", "TinyEditor"],
    number: "03",
    link: "https://azatecon.com/",
    description: "A payroll communication system for generating personalized offer, salary, and increment documents, with PDF/DOCX export and bulk email automation.",
  },
  {
    title: "Technoseyali Website",
    tech: ["React", "Framer Motion"],
    number: "04",
    link: "https://www.technoseyali.com/",
    description: "A fast, responsive company website with interactive UI, polished animations, and direct client-side email communication.",
  },
  {
    title: "TVOS Dental App",
    tech: ["React Native", "Firebase", "AWS"],
    number: "05",
    link: "#contact",
    description: "A dental application with authentication, real-time data, secure cloud storage, and URL-based document delivery.",
  },
];

const Projects = () => (
  <section id="projects" className="projects-section section">
    <div className="section-shell">
      <div className="section-heading project-heading">
        <div><p className="eyebrow">Selected work</p><h2>Projects</h2></div>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-top">
              <span>{project.number}</span>
              <div className="project-tags">
                {project.tech.map((item) => <small key={item}>{item}</small>)}
              </div>
            </div>
            <div className="project-body">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.link} target={project.link.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                View project <span>↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
