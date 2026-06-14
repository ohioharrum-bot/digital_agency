"use client";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AboutUs() {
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
        }}>About us</p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
          alignItems: "center",
          marginBottom: "100px",
        }}>
          <div>
            <h1 style={{
              fontFamily: "var(--fontplayfair)",
              fontSize: "clamp(36px, 4vw, 60px)",
              fontWeight: 700,
              color: "var(--dark)",
              lineHeight: 1.1,
              marginBottom: "28px",
            }}>
              We are a team of bold digital creators
            </h1>
            <p style={{
              fontFamily: "var(--fontinter)",
              fontSize: "15px",
              color: "var(--graytext)",
              lineHeight: 1.8,
              marginBottom: "20px",
            }}>
              LuminisDigital was founded with one mission: to bridge the gap between ideas and impactful digital experiences. We believe every brand deserves a digital presence that truly reflects its vision.
            </p>
            <p style={{
              fontFamily: "var(--fontinter)",
              fontSize: "15px",
              color: "var(--graytext)",
              lineHeight: 1.8,
            }}>
              Our multidisciplinary team brings together designers, developers, and strategists who share a passion for craft and a relentless drive for results.
            </p>
          </div>

          <div style={{
            backgroundColor: "#C8B8A2",
            borderRadius: "20px",
            aspectRatio: "4/3",
            background: "linear-gradient(135deg, #C8B8A2 0%, #8B7060 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <p style={{
              fontFamily: "var(--fontplayfair)",
              fontSize: "48px",
              fontWeight: 700,
              color: "rgba(255,255,255,0.6)",
            }}>LD</p>
          </div>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "2px",
          backgroundColor: "var(--border)",
          borderRadius: "20px",
          overflow: "hidden",
          marginBottom: "100px",
        }}>
          {[
            { value: "5+", label: "Years of experience" },
            { value: "100+", label: "Happy clients worldwide" },
            { value: "200+", label: "Projects delivered" },
          ].map((stat) => (
            <div key={stat.label} style={{
              backgroundColor: "var(--cardbg)",
              padding: "48px 40px",
            }}>
              <p style={{
                fontFamily: "var(--fontplayfair)",
                fontSize: "64px",
                fontWeight: 700,
                color: "var(--dark)",
                lineHeight: 1,
                marginBottom: "12px",
              }}>{stat.value}</p>
              <p style={{
                fontFamily: "var(--fontinter)",
                fontSize: "14px",
                color: "var(--graytext)",
                lineHeight: 1.6,
              }}>{stat.label}</p>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: "80px" }}>
          <h2 style={{
            fontFamily: "var(--fontplayfair)",
            fontSize: "clamp(28px, 3vw, 44px)",
            fontWeight: 700,
            color: "var(--dark)",
            marginBottom: "40px",
          }}>Meet the team</h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
          }}>
            {[
              { name: "Alex Rivera", role: "Creative Director", color: "#E8D5C4" },
              { name: "Jordan Kim", role: "Lead Developer", color: "#C4D5E8" },
              { name: "Sam Patel", role: "UX Designer", color: "#D5E8C4" },
              { name: "Taylor Obi", role: "Strategy Lead", color: "#E8C4D5" },
            ].map((member) => (
              <div key={member.name} style={{
                backgroundColor: "var(--cardbg)",
                border: "1px solid var(--border)",
                borderRadius: "16px",
                overflow: "hidden",
              }}>
                <div style={{
                  height: "200px",
                  backgroundColor: member.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "40px",
                }}>
                  {member.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div style={{ padding: "20px" }}>
                  <p style={{
                    fontFamily: "var(--fontinter)",
                    fontWeight: 600,
                    fontSize: "14px",
                    color: "var(--dark)",
                    marginBottom: "4px",
                  }}>{member.name}</p>
                  <p style={{
                    fontFamily: "var(--fontinter)",
                    fontSize: "13px",
                    color: "var(--graytext)",
                  }}>{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
