import React, { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handle = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    setLoading(true);
    // Replace with your real API / EmailJS / Formspree endpoint
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    setSent(true);
  };

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="contact__grid">
          {/* Left */}
          <div className="contact__left">
            <p className="section-label">Get In Touch</p>
            <h2 className="section-title">Let's work<br />together</h2>
            <p className="contact__text">
              I'm currently open to freelance projects and full-time roles.
              Drop me a message — I reply within 24 hours.
            </p>

            <div className="contact__links">
              {[
                { label: "Email", value: "hshaheer061@gmail.com", href: "mailto:hshaheer061@gmail.com", icon: "✉️" },
                { label: "LinkedIn", value: "/hshaheer00", href: "#", icon: "💼" },
                { label: "GitHub", value: "https://github.com/hshaheer00", href: "https://github.com/hshaheer00#", icon: "🐙" },
                { label: "Twitter / X", value: "@shaheer", href: "#", icon: "𝕏" },
              ].map(({ label, value, href, icon }) => (
                <a key={label} href={href} className="contact__link">
                  <span className="contact__link-icon">{icon}</span>
                  <div>
                    <p className="contact__link-label">{label}</p>
                    <p className="contact__link-value">{value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="glass-card contact__form-wrap">
            {sent ? (
              <div className="contact__success">
                <span>🎉</span>
                <h3>Message Sent!</h3>
                <p>Thanks for reaching out. I'll get back to you soon.</p>
                <button className="btn btn-primary" onClick={() => setSent(false)}>
                  Send Another
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={submit}>
                <div className="contact__row">
                  <div className="contact__field">
                    <label>Name</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your name"
                      value={form.name}
                      onChange={handle}
                      required
                    />
                  </div>
                  <div className="contact__field">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={handle}
                      required
                    />
                  </div>
                </div>
                <div className="contact__field">
                  <label>Message</label>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project…"
                    value={form.message}
                    onChange={handle}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary contact__submit" disabled={loading}>
                  {loading ? "Sending…" : "Send Message →"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
