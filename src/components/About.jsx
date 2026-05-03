import React from "react";
import "./About.css";

const highlights = [
  { icon: "🎓", title: "Education", text: "B.S. Computer Science, institute of Space and Technology, 2021" },
  { icon: "💼", title: "Current Role", text: "Frontend Developer." },
  { icon: "📍", title: "Location", text: "Pakistan,  · Open to Remote" },
  { icon: "🌐", title: "Languages", text: "Urdu (Native), English (Conversational)" },
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container about__grid">
        {/* Text side */}
        <div className="about__text">
          <p className="section-label">About Me</p>
          <h2 className="section-title">Building things<br />that matter</h2>
          <p className="about__para">
            I'm a full-stack developer with 1+ years of experience building
            scalable web apps. I love the intersection of engineering and design — 
            where clean code meets pixel-perfect interfaces.
          </p>
          <p className="about__para">
            When I'm not coding, you'll find me hiking, contributing to open
            source, or exploring the latest in web performance and accessibility.
          </p>
          <div className="about__tags">
            {["React", "TypeScript", "Node.js", "Python", "AWS", "Figma"].map(t => (
              <span key={t} className="about__tag">{t}</span>
            ))}
          </div>
        </div>

        {/* Cards side */}
        <div className="about__cards">
          {highlights.map(({ icon, title, text }) => (
            <div key={title} className="glass-card about__card">
              <span className="about__card-icon">{icon}</span>
              <div>
                <p className="about__card-title">{title}</p>
                <p className="about__card-text">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
