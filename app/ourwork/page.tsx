"use client";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const projects = [
  {
    title: "Solo — ecommerce App",
    category: "Mobile Design",
    year: "2024",
    color: "#F0E6D3",
    accent: "#1A4335",
    description: "A sleek mobile shopping experience designed for speed and conversion.",
  },
  {
    title: "EagleGlide — Website",
    category: "Web Development",
    year: "2024",
    color: "#E8EFF5",
    accent: "#4A7FB5",
    description: "A performance first ecommerce platform built to scale with enterprise needs.",
  },
  {
    title: "Furtia — Website",
    category: "UI/UX + Development",
    year: "2023",
    color: "#FFF3E8",
    accent: "#1A4335",
    description: "An elegant furniture brand experience that blends editorial design with commerce.",
  },
  {
    title: "Nova — Brand Identity",
    category: "Branding",
    year: "2023",
    color: "#F0EFF5",
    accent: "#6A5AE8",
    description: "Full brand identity system for an emerging fintech startup.",
  },
  {
    title: "Pulse — Dashboard",
    category: "Web Application",
    year: "2023",
    color: "#E8F5EF",
    accent: "#2A9D6E",
    description: "A real time analytics dashboard designed for marketing teams at scale.",
  },
  {
    title: "Bloom — App Design",
    category: "Mobile Design",
    year: "2022",
    color: "#F5E8EF",
    accent: "#D45A8E",
    description: "A wellness app with a focus on calm onboarding and daily habit tracking.",
  },
];

export default function OurWork() {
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
        }}>Our work</p>

        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: "56px",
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
            Projects that moved the needle
          </h1>
          <p style={{
            fontFamily: "var(--fontinter)",
            fontSize: "15px",
            color: "var(--graytext)",
            lineHeight: 1.7,
            maxWidth: "320px",
          }}>
            Every project is a collaboration built on trust, curiosity, and a commitment to craft.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "20px",
        }}>
          {projects.map((project, i) => (
            <div
              key={project.title}
              style={{
                backgroundColor: "var(--cardbg)",
                border: "1px solid var(--border)",
                borderRadius: "20px",
                overflow: "hidden",
                cursor: "pointer",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 12px 32px rgba(0,0,0,0.08)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
              }}
            >
              <div style={{
                height: "220px",
                backgroundColor: project.color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
              }}>
                <p style={{
                  fontFamily: "var(--fontplayfair)",
                  fontSize: "32px",
                  fontWeight: 700,
                  color: project.accent,
                  opacity: 0.4,
                }}>0{i + 1}</p>
                <div style={{
                  position: "absolute",
                  top: "16px",
                  right: "16px",
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  backgroundColor: project.accent,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: "14px",
                }}>↗</div>
              </div>
              <div style={{ padding: "28px" }}>
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "12px",
                }}>
                  <span style={{
                    fontFamily: "var(--fontinter)",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: project.accent,
                    backgroundColor: project.color,
                    padding: "4px 12px",
                    borderRadius: "20px",
                  }}>{project.category}</span>
                  <span style={{
                    fontFamily: "var(--fontinter)",
                    fontSize: "13px",
                    color: "var(--graytext)",
                  }}>{project.year}</span>
                </div>
                <h3 style={{
                  fontFamily: "var(--fontplayfair)",
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "var(--dark)",
                  marginBottom: "10px",
                }}>{project.title}</h3>
                <p style={{
                  fontFamily: "var(--fontinter)",
                  fontSize: "14px",
                  color: "var(--graytext)",
                  lineHeight: 1.6,
                }}>{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
