"use client";
const stats = [
  {
    value: "200+",
    label: "Average yearly growth of our clients' businesses",
  },
  {
    value: "95%",
    label: "Client retention shows our strong client loyalty",
  },
  {
    value: "7.5",
    label: "Consistent, High Performing ROAS Across Our Accounts",
  },
];

export default function Stats() {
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
        }}>Story</p>
        <h2 style={{
          fontFamily: "var(--fontplayfair)",
          fontSize: "clamp(32px, 4vw, 52px)",
          fontWeight: 700,
          color: "var(--dark)",
          lineHeight: 1.15,
        }}>
          Success stories that inspire
        </h2>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "2px",
        maxWidth: "1100px",
        margin: "0 auto",
        backgroundColor: "var(--border)",
        borderRadius: "20px",
        overflow: "hidden",
      }}>
        {stats.map((stat, i) => (
          <div
            key={i}
            style={{
              backgroundColor: "var(--cardbg)",
              padding: "48px 40px",
              position: "relative",
            }}
          >
            <div style={{
              position: "absolute",
              top: "20px",
              right: "20px",
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              backgroundColor: "var(--green)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: "12px",
            }}>↗</div>

            <p style={{
              fontFamily: "var(--fontplayfair)",
              fontSize: "clamp(48px, 5vw, 72px)",
              fontWeight: 700,
              color: "var(--dark)",
              lineHeight: 1,
              marginBottom: "16px",
            }}>{stat.value}</p>
            <p style={{
              fontFamily: "var(--fontinter)",
              fontSize: "14px",
              color: "var(--graytext)",
              lineHeight: 1.6,
              maxWidth: "200px",
            }}>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
