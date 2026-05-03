import React, { useState } from "react";
import "./Experience.css";

const experience = [
  {
    company: "Kodware Inc.",
    role: " Frontend Developer",
    period: "2025-2026",
    location: "Pakistan",
    color: "#6ee7b7",
    bullets: [
      "Led migration of legacy jQuery codebase to React 18, cutting bundle size by 42%.",
      "Built design system used by 12 product teams with 200+ components.",
      
    ],
  },
  
];

export default function Experience() {
  const [active, setActive] = useState(0);
  const job = experience[active];

  return (
    <section className="section experience" id="experience">
      <div className="experience__bg" />
      <div className="container">
        <div className="experience__header">
          <p className="section-label">Career</p>
          <h2 className="section-title">Work Experience</h2>
        </div>

        <div className="experience__layout">
          {/* Tabs */}
          <div className="experience__tabs">
            {experience.map((e, i) => (
              <button
                key={e.company}
                className={`experience__tab ${active === i ? "experience__tab--active" : ""}`}
                style={active === i ? { borderColor: e.color, color: e.color } : {}}
                onClick={() => setActive(i)}
              >
                <span className="experience__tab-company">{e.company}</span>
                <span className="experience__tab-period">{e.period}</span>
              </button>
            ))}
          </div>

          {/* Detail */}
          <div className="glass-card experience__detail">
            <div className="experience__detail-top">
              <div>
                <h3 className="experience__role">{job.role}</h3>
                <p className="experience__company-name" style={{ color: job.color }}>
                  {job.company}
                </p>
              </div>
              <div className="experience__meta">
                <span>📅 {job.period}</span>
                <span>📍 {job.location}</span>
              </div>
            </div>
            <ul className="experience__bullets">
              {job.bullets.map(b => (
                <li key={b} className="experience__bullet">
                  <span className="experience__bullet-dot" style={{ background: job.color }} />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
