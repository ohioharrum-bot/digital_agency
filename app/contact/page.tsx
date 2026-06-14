"use client";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "", service: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (form.name && form.email && form.message) {
      setSubmitted(true);
    }
  };

  return (
    <main>
      <Navbar />

      <section style={{
        padding: "100px 48px 80px",
        maxWidth: "1100px",
        margin: "0 auto",
      }}>
        <p style={{
          fontFamily: "var(--fontinter)",
          fontSize: "12px",
          fontWeight: 600,
          color: "var(--graytext)",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginBottom: "20px",
        }}>Contact</p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
          alignItems: "start",
        }}>
          <div>
            <h1 style={{
              fontFamily: "var(--fontplayfair)",
              fontSize: "clamp(36px, 4vw, 56px)",
              fontWeight: 700,
              color: "var(--dark)",
              lineHeight: 1.1,
              marginBottom: "24px",
            }}>
              Let's build something great together
            </h1>
            <p style={{
              fontFamily: "var(--fontinter)",
              fontSize: "15px",
              color: "var(--graytext)",
              lineHeight: 1.8,
              marginBottom: "48px",
            }}>
              Whether you have a clear vision or are just starting to explore, we'd love to hear from you. Book a call or drop us a message below.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {[
                { label: "Email", value: "hello@luminisdigital.com" },
                { label: "Phone", value: "+1 (555) 000 0000" },
                { label: "Location", value: "New York, NY — Remote friendly" },
              ].map((item) => (
                <div key={item.label}>
                  <p style={{
                    fontFamily: "var(--fontinter)",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "var(--graytext)",
                    letterSpacing: "0.07em",
                    textTransform: "uppercase",
                    marginBottom: "6px",
                  }}>{item.label}</p>
                  <p style={{
                    fontFamily: "var(--fontinter)",
                    fontSize: "15px",
                    color: "var(--dark)",
                  }}>{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {submitted ? (
            <div style={{
              backgroundColor: "var(--cardbg)",
              border: "1px solid var(--border)",
              borderRadius: "20px",
              padding: "64px 40px",
              textAlign: "center",
            }}>
              <div style={{
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                backgroundColor: "var(--green)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 24px",
                fontSize: "24px",
                color: "#fff",
              }}>✓</div>
              <h3 style={{
                fontFamily: "var(--fontplayfair)",
                fontSize: "28px",
                fontWeight: 700,
                color: "var(--dark)",
                marginBottom: "12px",
              }}>Message sent!</h3>
              <p style={{
                fontFamily: "var(--fontinter)",
                fontSize: "15px",
                color: "var(--graytext)",
                lineHeight: 1.7,
              }}>
                Thanks for reaching out, {form.name}. We'll get back to you within 24 hours.
              </p>
            </div>
          ) : (
            <div style={{
              backgroundColor: "var(--cardbg)",
              border: "1px solid var(--border)",
              borderRadius: "20px",
              padding: "40px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}>
              {[
                { key: "name", label: "Your name", type: "text", placeholder: "Alex Rivera" },
                { key: "email", label: "Email address", type: "email", placeholder: "alex@company.com" },
                { key: "company", label: "Company (optional)", type: "text", placeholder: "Acme Inc." },
              ].map((field) => (
                <div key={field.key}>
                  <label style={{
                    fontFamily: "var(--fontinter)",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "var(--dark)",
                    display: "block",
                    marginBottom: "8px",
                  }}>{field.label}</label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    value={form[field.key as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      fontFamily: "var(--fontinter)",
                      fontSize: "14px",
                      color: "var(--dark)",
                      backgroundColor: "var(--cream)",
                      border: "1px solid var(--border)",
                      borderRadius: "10px",
                      outline: "none",
                    }}
                  />
                </div>
              ))}

              <div>
                <label style={{
                  fontFamily: "var(--fontinter)",
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "var(--dark)",
                  display: "block",
                  marginBottom: "8px",
                }}>Service needed</label>
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    fontFamily: "var(--fontinter)",
                    fontSize: "14px",
                    color: "var(--dark)",
                    backgroundColor: "var(--cream)",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    outline: "none",
                    appearance: "none",
                  }}
                >
                  <option value="">Select a service</option>
                  <option>UI/UX Design</option>
                  <option>Development</option>
                  <option>Marketing</option>
                  <option>Branding</option>
                  <option>Full project</option>
                </select>
              </div>

              <div>
                <label style={{
                  fontFamily: "var(--fontinter)",
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "var(--dark)",
                  display: "block",
                  marginBottom: "8px",
                }}>Your message</label>
                <textarea
                  rows={5}
                  placeholder="Tell us about your project..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    fontFamily: "var(--fontinter)",
                    fontSize: "14px",
                    color: "var(--dark)",
                    backgroundColor: "var(--cream)",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    outline: "none",
                    resize: "vertical",
                  }}
                />
              </div>

              <button
                onClick={handleSubmit}
                style={{
                  width: "100%",
                  padding: "14px",
                  fontFamily: "var(--fontinter)",
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#fff",
                  backgroundColor: "var(--dark)",
                  border: "none",
                  borderRadius: "10px",
                  cursor: "pointer",
                  transition: "background-color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--green)")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--dark)")}
              >
                Send message
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
