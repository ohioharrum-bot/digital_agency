"use client";
const services = [
  {
    icon: "A",
    title: "UI/UX design",
    description:
      "Crafting intuitive and engaging digital experiences, our UI/UX design services focus on seamless user journeys and visually stunning interfaces.",
  },
  {
    icon: "≋",
    title: "Development",
    description:
      "Our development services bring your ideas to life with robust, scalable, and high performance solutions. We ensure a smooth and secure experience every time.",
  },
  {
    icon: "◎",
    title: "Marketing",
    description:
      "Our marketing services are designed to boost your brand visibility and drive meaningful engagement; we craft data driven strategies that connect you with your target audience.",
  },
];

export default function Services() {
  return (
    <section style={{
      padding: "80px 48px",
      backgroundColor: "var(--cream)",
    }}>
      <div style={{
        textAlign: "center",
        marginBottom: "56px",
      }}>
        <p style={{
          fontFamily: "var(--fontinter)",
          fontSize: "12px",
          fontWeight: 600,
          color: "var(--graytext)",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginBottom: "16px",
        }}>Services</p>
        <h2 style={{
          fontFamily: "var(--fontplayfair)",
          fontSize: "clamp(32px, 4vw, 52px)",
          fontWeight: 700,
          color: "var(--dark)",
          lineHeight: 1.15,
          maxWidth: "500px",
          margin: "0 auto",
        }}>
          Redefining success in the digital space
        </h2>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "24px",
        maxWidth: "1100px",
        margin: "0 auto",
      }}>
        {services.map((service) => (
          <div
            key={service.title}
            style={{
              backgroundColor: "var(--cardbg)",
              border: "1px solid var(--border)",
              borderRadius: "16px",
              padding: "32px 28px",
              transition: "transform 0.2s, box-shadow 0.2s",
              cursor: "default",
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
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              backgroundColor: "var(--green)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "24px",
              color: "#fff",
              fontSize: "16px",
              fontWeight: 700,
              fontFamily: "var(--fontplayfair)",
            }}>
              {service.icon}
            </div>
            <h3 style={{
              fontFamily: "var(--fontplayfair)",
              fontSize: "22px",
              fontWeight: 700,
              color: "var(--dark)",
              marginBottom: "14px",
            }}>{service.title}</h3>
            <p style={{
              fontFamily: "var(--fontinter)",
              fontSize: "14px",
              color: "var(--graytext)",
              lineHeight: 1.7,
            }}>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
