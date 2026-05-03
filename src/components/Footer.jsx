import React from "react";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__logo">
          <span style={{ color: "var(--text-dim)" }}>&lt;</span>
          Shaheer<span style={{ color: "var(--accent)" }}>Haider</span>
          <span style={{ color: "var(--text-dim)" }}>/&gt;</span>
        </p>
        <p className="footer__copy">
          © {year} Shaheer Haider · Built with React &amp; ❤️
        </p>
        <div className="footer__socials">
          {[
            { label: "GitHub",   href: "https://github.com/hshaheer00" },
            { label: "LinkedIn", href: "#" },
            { label: "Twitter",  href: "#" },
          ].map(({ label, href }) => (
            <a key={label} href={href} className="footer__social">{label}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
