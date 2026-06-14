"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: "var(--dark)",
      padding: "64px 48px 32px",
      marginTop: "40px",
    }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: "48px",
        flexWrap: "wrap",
        gap: "32px",
      }}>
        <div style={{ maxWidth: "300px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
            <div style={{
              width: "22px",
              height: "22px",
              borderRadius: "50%",
              border: "2px solid #fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#fff" }} />
            </div>
            <span style={{
              fontFamily: "var(--fontinter)",
              fontWeight: 600,
              fontSize: "15px",
              color: "#fff",
            }}>LuminisDigital</span>
          </div>
          <p style={{
            fontFamily: "var(--fontinter)",
            fontSize: "14px",
            color: "rgba(255,255,255,0.5)",
            lineHeight: 1.7,
          }}>
            We create connection that drives real world results. Turning bold ideas into interactive digital solutions.
          </p>
        </div>

        <div style={{ display: "flex", gap: "64px", flexWrap: "wrap" }}>
          {[
            {
              heading: "Company",
              links: ["About us", "Our work", "Our services", "Careers"],
            },
            {
              heading: "Services",
              links: ["UI/UX Design", "Development", "Marketing", "Branding"],
            },
            {
              heading: "Connect",
              links: ["Twitter", "LinkedIn", "Instagram", "Dribbble"],
            },
          ].map((col) => (
            <div key={col.heading}>
              <p style={{
                fontFamily: "var(--fontinter)",
                fontWeight: 600,
                fontSize: "13px",
                color: "#fff",
                marginBottom: "16px",
                letterSpacing: "0.05em",
              }}>{col.heading}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {col.links.map((link) => (
                  <Link
                    key={link}
                    href="#"
                    style={{
                      fontFamily: "var(--fontinter)",
                      fontSize: "14px",
                      color: "rgba(255,255,255,0.5)",
                      textDecoration: "none",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
                  >
                    {link}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        borderTop: "1px solid rgba(255,255,255,0.1)",
        paddingTop: "24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "12px",
      }}>
        <p style={{
          fontFamily: "var(--fontinter)",
          fontSize: "13px",
          color: "rgba(255,255,255,0.35)",
        }}>
          © 2024 LuminisDigital. All rights reserved.
        </p>
        <div style={{ display: "flex", gap: "24px" }}>
          {["Privacy Policy", "Terms of Service"].map((item) => (
            <Link
              key={item}
              href="#"
              style={{
                fontFamily: "var(--fontinter)",
                fontSize: "13px",
                color: "rgba(255,255,255,0.35)",
                textDecoration: "none",
              }}
            >
              {item}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
