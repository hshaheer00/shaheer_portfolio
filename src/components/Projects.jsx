import React, { useState } from "react";
import "./Projects.css";

const projects = [
  {
    title: "ShopFlow",
    category: "Full-Stack",
    desc: "A modern e-commerce platform with real-time inventory, Stripe payments, and an admin dashboard. Handles 10k+ daily transactions.",
    tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
    color: "#6ee7b7",
    emoji: "🛒",
    github: "#",
    live: "#",
  },
  {
    title: "TaskHive",
    category: "SaaS",
    desc: "Team project management tool with AI-powered task assignment, Kanban boards, and Slack integration. Used by 500+ teams.",
    tags: ["Next.js", "TypeScript", "Prisma", "OpenAI"],
    color: "#818cf8",
    emoji: "🐝",
    github: "#",
    live: "#",
  },
  {
    title: "WeatherLens",
    category: "Frontend",
    desc: "Beautiful weather visualisation app with animated maps, 10-day forecasts, and location-based personalisation.",
    tags: ["React", "D3.js", "MapboxGL", "REST API"],
    color: "#f472b6",
    emoji: "🌤",
    github: "#",
    live: "#",
  },
  {
    title: "CodePulse",
    category: "Developer Tool",
    desc: "VS Code extension that tracks coding habits, generates productivity reports, and integrates with GitHub contributions.",
    tags: ["TypeScript", "VS Code API", "Chart.js"],
    color: "#fbbf24",
    emoji: "📊",
    github: "#",
    live: "#",
  },
  {
    title: "MindMap AI",
    category: "AI / ML",
    desc: "AI-powered mind-mapping tool that auto-generates knowledge graphs from documents and web pages.",
    tags: ["Python", "FastAPI", "React", "LangChain"],
    color: "#34d399",
    emoji: "🧠",
    github: "#",
    live: "#",
  },
  {
    title: "DevBlog",
    category: "Content",
    desc: "High-performance blog platform with MDX support, syntax highlighting, newsletter, and SEO optimisation built-in.",
    tags: ["Next.js", "MDX", "Tailwind", "Vercel"],
    color: "#60a5fa",
    emoji: "✍️",
    github: "#",
    live: "#",
  },
];

const filters = ["All", "Full-Stack", "Frontend", "SaaS", "AI / ML", "Developer Tool"];

export default function Projects() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter(p => p.category === active);

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="projects__header">
          <p className="section-label">Portfolio</p>
          <h2 className="section-title">Selected Projects</h2>
          <p className="section-subtitle">
            A collection of projects I've built — from solo side-projects to production apps.
          </p>
        </div>

        <div className="projects__filters">
          {filters.map(f => (
            <button
              key={f}
              className={`projects__filter ${active === f ? "projects__filter--active" : ""}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="projects__grid">
          {filtered.map(p => (
            <article key={p.title} className="glass-card project-card">
              <div className="project-card__top">
                <div className="project-card__emoji" style={{ background: `${p.color}18` }}>
                  {p.emoji}
                </div>
                <div className="project-card__links">
                  <a href={p.github} className="project-card__icon-link" aria-label="GitHub" title="GitHub">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.57v-2.2c-3.34.73-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.74-1.33-1.74-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23A11.5 11.5 0 0 1 12 5.8c1.02 0 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.69.82.57C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                  </a>
                  <a href={p.live} className="project-card__icon-link" aria-label="Live" title="Live site">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                      <polyline points="15 3 21 3 21 9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                  </a>
                </div>
              </div>

              <span className="project-card__cat" style={{ color: p.color }}>
                {p.category}
              </span>
              <h3 className="project-card__title">{p.title}</h3>
              <p className="project-card__desc">{p.desc}</p>

              <div className="project-card__tags">
                {p.tags.map(t => (
                  <span key={t} className="project-card__tag">{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
