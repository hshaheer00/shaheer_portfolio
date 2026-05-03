import React from "react";
import "./Skills.css";

const categories = [
  {
    label: "Frontend",
    color: "var(--accent)",
    skills: [
      { name: "React / Next.js", level: 80 },
      { name: "TypeScript",      level: 35 },
      { name: "CSS / Tailwind",  level: 90 },
      { name: "Framer Motion",   level: 40 },
    ],
  },
  {
    label: "Backend",
    color: "var(--accent2)",
    skills: [
      { name: "Node.js / Express", level: 55 },
      { name: "Python / Django",   level: 50 },
      { name: "PostgreSQL",        level: 60 },
      { name: "REST / GraphQL",    level: 30 },
    ],
  },
  {
    label: "Tools & Cloud",
    color: "var(--accent3)",
    skills: [
      { name: "AWS / Vercel",  level: 20 },
      { name: "Docker",        level: 30 },
      { name: "Git / GitHub",  level: 80 },
      
    ],
  },
];

export default function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="skills__bg-accent" />
      <div className="container">
        <div className="skills__header">
          <p className="section-label">Expertise</p>
          <h2 className="section-title">Skills & Tools</h2>
          <p className="section-subtitle">
            Technologies I work with daily to ship high-quality products.
          </p>
        </div>

        <div className="skills__grid">
          {categories.map(cat => (
            <div key={cat.label} className="glass-card skills__card">
              <h3 className="skills__cat-label" style={{ color: cat.color }}>
                {cat.label}
              </h3>
              <div className="skills__list">
                {cat.skills.map(s => (
                  <div key={s.name} className="skills__item">
                    <div className="skills__item-top">
                      <span className="skills__name">{s.name}</span>
                      <span className="skills__pct">{s.level}%</span>
                    </div>
                    <div className="skills__bar">
                      <div
                        className="skills__bar-fill"
                        style={{ "--w": `${s.level}%`, "--color": cat.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
