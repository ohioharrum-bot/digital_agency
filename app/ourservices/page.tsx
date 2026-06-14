"use client";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

const services = [
  {
    number: "01",
    title: "UI/UX Design",
    description: "We craft intuitive and engaging digital experiences that keep users coming back. From wireframes to polished interfaces, every decision is grounded in user research and visual craft.",
    features: ["User Research & Strategy", "Wireframing & Prototyping", "Visual Design Systems", "Usability Testing"],
    color: "#F0E6D3",
    accent: "#1A4335",
  },
  {
    number: "02",
    title: "Development",
    description: "We build performant, scalable web and mobile applications. Our engineering team works across modern stacks to deliver products that are fast, secure, and built to grow with you.",
    features: ["React / Next.js", "Mobile Apps (iOS & Android)", "API Integration", "Performance Optimization"],
    color: "#E8EFF5",
    accent: "#4A7FB5",
  },
  {
    number: "03",
    title: "Marketing",
    description: "We design data driven marketing strategies that connect brands with their audiences at every stage of the funnel — from awareness to retention.",
    features: ["SEO & Content Strategy", "Paid Media (PPC / Social)", "Email Campaigns", "Analytics & Reporting"],
    color: "#F0EFF5",
    accent: "#6A5AE8",
  },
  {
    number: "04",
    title: "Branding",
    description: "We help companies build brand identities that feel distinctive and authentic. From naming to visual systems, we build the foundations that make brands memorable.",
    features: ["Brand Strategy", "Logo & Identity Design", "Brand Guidelines", "Tone of Voice"],
    color: "#E8F5EF",
    accent: "#2A9D6E",
  },
];

export default function OurServices() {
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
        }}>Our services</p>

        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: "72px",
          flexWrap: "wrap",
          gap: "24px",
        }}>
          <h1 style={{
            fontFamily: "var(--fontplayfair)",
            fontSize: "clamp(36px, 4vw, 60px)",
            fontWeight: 700,
            color: "var(--dark)",
            lineHeight: 1.1,
            maxWidth: "500px",
          }}>
            Everything you need to grow digitally
          </h1>
          <Link
            href="/contact"
            style={{
              fontFamily: "var(--fontinter)",
              fontSize: "14px",
              fontWeight: 600,
              color: "#fff",
              textDecoration: "none",
              padding: "14px 28px",
              backgroundColor: "var(--green)",
              borderRadius: "24px",
              transition: "background-color 0.2s",
              display: "inline-block",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--greenlight)")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--green)")}
          >
            Work with us
          </Link>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {services.map((service) => (
            <div
              key={service.number}
              style={{
                backgroundColor: "var(--cardbg)",
                border: "1px solid var(--border)",
                borderRadius: "20px",
                padding: "48px",
                display: "grid",
                gridTemplateColumns: "80px 1fr 1fr",
                gap: "48px",
                alignItems: "start",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 24px rgba(0,0,0,0.06)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
              }}
            >
              <div style={{
                width: "56px",
                height: "56px",
                borderRadius: "50%",
                backgroundColor: service.color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}>
                <span style={{
                  fontFamily: "var(--fontinter)",
                  fontSize: "13px",
                  fontWeight: 700,
                  color: service.accent,
                }}>{service.number}</span>
              </div>
              <div>
                <h3 style={{
                  fontFamily: "var(--fontplayfair)",
                  fontSize: "28px",
                  fontWeight: 700,
                  color: "var(--dark)",
                  marginBottom: "16px",
                }}>{service.title}</h3>
                <p style={{
                  fontFamily: "var(--fontinter)",
                  fontSize: "15px",
                  color: "var(--graytext)",
                  lineHeight: 1.7,
                }}>{service.description}</p>
              </div>
              <div>
                <p style={{
                  fontFamily: "var(--fontinter)",
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "var(--graytext)",
                  letterSpacing: "0.07em",
                  textTransform: "uppercase",
                  marginBottom: "16px",
                }}>What's included</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {service.features.map((feature) => (
                    <div key={feature} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <div style={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "50%",
                        backgroundColor: service.accent,
                        flexShrink: 0,
                      }} />
                      <span style={{
                        fontFamily: "var(--fontinter)",
                        fontSize: "14px",
                        color: "var(--dark)",
                      }}>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
