"use client";
const projects = [
  {
    title: "Solo ecommerce app design",
    description: "Solo is a sleek and user friendly ecommerce app design that provides an intuitive shopping",
    color: "#F0E6D3",
    accent: "#1A4335",
    device: "mobile",
  },
  {
    title: "EagleGlide ecommerce website",
    description: "EagleGlide is a cutting edge ecommerce website designed for speed, ease of use",
    color: "#E8EFF5",
    accent: "#4A7FB5",
    device: "tablet",
  },
  {
    title: "Furtia ecommerce website",
    description: "Furtia is a dynamic ecommerce website built to deliver an engaging and efficient shopping experience",
    color: "#FFF3E8",
    accent: "#1A4335",
    device: "desktop",
  },
];

function DeviceMockup({ device, color, accent }: { device: string; color: string; accent: string }) {
  if (device === "mobile") {
    return (
      <div style={{
        width: "80px",
        height: "140px",
        backgroundColor: "#1A1A1A",
        borderRadius: "16px",
        padding: "8px",
        margin: "0 auto",
      }}>
        <div style={{
          width: "100%",
          height: "100%",
          backgroundColor: color,
          borderRadius: "10px",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}>
          <div style={{ height: "8px", backgroundColor: accent, opacity: 0.7 }} />
          <div style={{ flex: 1, padding: "4px", display: "flex", flexDirection: "column", gap: "3px" }}>
            {[1, 2, 3].map(i => (
              <div key={i} style={{ height: "20px", backgroundColor: accent, opacity: 0.15, borderRadius: "3px" }} />
            ))}
          </div>
        </div>
      </div>
    );
  }
  if (device === "tablet") {
    return (
      <div style={{
        width: "140px",
        height: "110px",
        backgroundColor: "#1A1A1A",
        borderRadius: "10px",
        padding: "6px",
        margin: "0 auto",
      }}>
        <div style={{
          width: "100%",
          height: "100%",
          backgroundColor: color,
          borderRadius: "6px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
          <p style={{
            fontFamily: "var(--fontplayfair)",
            fontSize: "9px",
            fontWeight: 700,
            color: accent,
            textAlign: "center",
            lineHeight: 1.3,
          }}>Outstanding golf<br />experience</p>
        </div>
      </div>
    );
  }
  return (
    <div style={{
      width: "160px",
      height: "110px",
      backgroundColor: "#1A1A1A",
      borderRadius: "8px",
      padding: "5px",
      margin: "0 auto",
      position: "relative",
    }}>
      <div style={{
        width: "100%",
        height: "100%",
        backgroundColor: color,
        borderRadius: "5px",
        display: "flex",
        flexDirection: "column",
        padding: "6px",
        gap: "4px",
      }}>
        <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
          <div style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: accent, opacity: 0.6 }} />
          <div style={{ flex: 1, height: "4px", backgroundColor: accent, opacity: 0.15, borderRadius: "2px" }} />
        </div>
        <p style={{
          fontFamily: "var(--fontplayfair)",
          fontSize: "8px",
          fontWeight: 700,
          color: accent,
        }}>Modern Furniture</p>
        <div style={{ width: "30px", height: "30px", backgroundColor: accent, opacity: 0.2, borderRadius: "4px" }} />
      </div>
      <div style={{
        position: "absolute",
        bottom: "-6px",
        left: "50%",
        transform: "translateX(-50%)",
        width: "40px",
        height: "4px",
        backgroundColor: "#1A1A1A",
        borderRadius: "2px",
      }} />
    </div>
  );
}

export default function Portfolio() {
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
        }}>Portfolio</p>
        <h2 style={{
          fontFamily: "var(--fontplayfair)",
          fontSize: "clamp(32px, 4vw, 52px)",
          fontWeight: 700,
          color: "var(--dark)",
          lineHeight: 1.15,
          maxWidth: "600px",
          margin: "0 auto 16px",
        }}>
          A legacy of success delivering impactful results
        </h2>
        <p style={{
          fontFamily: "var(--fontinter)",
          fontSize: "14px",
          color: "var(--graytext)",
          maxWidth: "440px",
          margin: "0 auto",
          lineHeight: 1.7,
        }}>
          Behind every project is a team committed to your growth and success in the digital world
        </p>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px",
        maxWidth: "1100px",
        margin: "0 auto",
      }}>
        {projects.map((project) => (
          <div
            key={project.title}
            style={{
              backgroundColor: "var(--cardbg)",
              border: "1px solid var(--border)",
              borderRadius: "16px",
              padding: "32px 24px 24px",
              position: "relative",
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
              position: "absolute",
              top: "16px",
              right: "16px",
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              backgroundColor: "var(--green)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: "12px",
              fontWeight: 700,
            }}>↗</div>

            <div style={{
              backgroundColor: project.color,
              borderRadius: "12px",
              padding: "32px 16px",
              marginBottom: "24px",
              minHeight: "160px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <DeviceMockup device={project.device} color={project.color} accent={project.accent} />
            </div>

            <h3 style={{
              fontFamily: "var(--fontinter)",
              fontSize: "14px",
              fontWeight: 600,
              color: "var(--dark)",
              marginBottom: "8px",
            }}>{project.title}</h3>
            <p style={{
              fontFamily: "var(--fontinter)",
              fontSize: "13px",
              color: "var(--graytext)",
              lineHeight: 1.6,
            }}>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
