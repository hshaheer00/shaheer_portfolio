import React, { useEffect, useRef } from "react";
import "./Hero.css";

export default function Hero() {
  const blobRef = useRef(null);

  useEffect(() => {
    const move = e => {
      if (!blobRef.current) return;
      const x = (e.clientX / window.innerWidth  - 0.5) * 40;
      const y = (e.clientY / window.innerHeight - 0.5) * 40;
      blobRef.current.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const scrollTo = id => document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="hero section" id="hero">
      {/* Animated blobs */}
      <div className="hero__blob hero__blob--1" ref={blobRef} />
      <div className="hero__blob hero__blob--2" />

      <div className="container hero__content">
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          Available for work
        </div>

        <h1 className="hero__title">
          Hi, I'm <span className="hero__name">Shaheer Haider</span>
          <br />
          <span className="hero__role">Full‑Stack Developer</span>
        </h1>

        <p className="hero__bio">
          I craft fast, accessible, and beautifully designed web applications.
          Passionate about clean code, great UX, and turning ideas into 
          real-world products.
        </p>

        <div className="hero__actions">
          <button className="btn btn-primary" onClick={() => scrollTo("#projects")}>
            View My Work →
          </button>
          <button className="btn btn-outline" onClick={() => scrollTo("#contact")}>
            Let's Talk
          </button>
        </div>

        <div className="hero__stats">
          {[
            { value: "1",  label: "Years Experience" },
            { value: "3", label: "Projects Shipped" },
            
          ].map(({ value, label }) => (
            <div key={label} className="hero__stat">
              <span className="hero__stat-value">{value}</span>
              <span className="hero__stat-label">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero__scroll-hint" onClick={() => scrollTo("#about")}>
        <span />
        Scroll
      </div>
    </section>
  );
}
