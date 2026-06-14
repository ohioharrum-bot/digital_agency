"use client";
import { useState } from "react";

const testimonials = [
  {
    quote:
      "Working with LuminisDigital has been a game changer for our brand. Their creative strategies and attention to detail helped us achieve a 200% increase in online engagement within six months. They truly understood our vision and brought it to life in ways we couldn't have imagined.",
    name: "Mike Tyson",
    role: "CEO of Morgan Stanley",
    initials: "MT",
    color: "#C8A882",
  },
  {
    quote:
      "LuminisDigital transformed our digital presence completely. Their team combined technical excellence with genuine creative insight to build something we're truly proud of. The results exceeded every metric we set.",
    name: "Sarah Chen",
    role: "Founder of NovaTech",
    initials: "SC",
    color: "#8BA8C3",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  return (
    <section style={{
      padding: "80px 48px",
      backgroundColor: "var(--cream)",
    }}>
      <div style={{ textAlign: "center", marginBottom: "56px" }}>
        <p style={{
          fontFamily: "var(--fontinter)",
          fontSize: "12px",
          fontWeight: 600,
          color: "var(--graytext)",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginBottom: "16px",
        }}>Testimonial</p>
        <h2 style={{
          fontFamily: "var(--fontplayfair)",
          fontSize: "clamp(32px, 4vw, 52px)",
          fontWeight: 700,
          color: "var(--dark)",
          lineHeight: 1.15,
        }}>
          Stories of impact and growth
        </h2>
        <p style={{
          fontFamily: "var(--fontinter)",
          fontSize: "14px",
          color: "var(--graytext)",
          marginTop: "12px",
        }}>
          We create connection that drive real world results. Turning bold ideas into interactive digital solutions
        </p>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "40px",
        maxWidth: "1100px",
        margin: "0 auto",
        alignItems: "center",
      }}>
        <div style={{
          backgroundColor: "var(--cardbg)",
          border: "1px solid var(--border)",
          borderRadius: "20px",
          padding: "40px",
        }}>
          <p style={{
            fontFamily: "var(--fontinter)",
            fontSize: "15px",
            color: "var(--dark)",
            lineHeight: 1.8,
            marginBottom: "32px",
            fontStyle: "italic",
          }}>
            "{testimonials[current].quote}"
          </p>

          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}>
            <div>
              <p style={{
                fontFamily: "var(--fontinter)",
                fontWeight: 600,
                fontSize: "14px",
                color: "var(--dark)",
              }}>{testimonials[current].name}</p>
              <p style={{
                fontFamily: "var(--fontinter)",
                fontSize: "13px",
                color: "var(--graytext)",
                marginTop: "2px",
              }}>{testimonials[current].role}</p>
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <button
                onClick={() => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)}
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  border: "1px solid var(--border)",
                  backgroundColor: "transparent",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "14px",
                  color: "var(--dark)",
                  transition: "background-color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--border)")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
              >←</button>
              <button
                onClick={() => setCurrent((c) => (c + 1) % testimonials.length)}
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  border: "none",
                  backgroundColor: "var(--green)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "14px",
                  color: "#fff",
                  transition: "background-color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--greenlight)")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--green)")}
              >→</button>
            </div>
          </div>
        </div>

        <div style={{
          borderRadius: "20px",
          overflow: "hidden",
          aspectRatio: "4/3",
          background: `linear-gradient(135deg, ${testimonials[current].color} 0%, #8B7060 100%)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
          <div style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            backgroundColor: "rgba(255,255,255,0.25)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--fontplayfair)",
            fontSize: "28px",
            fontWeight: 700,
            color: "#fff",
          }}>
            {testimonials[current].initials}
          </div>
        </div>
      </div>
    </section>
  );
}
