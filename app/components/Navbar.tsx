"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "20px 48px",
      backgroundColor: "var(--cream)",
      borderBottom: "1px solid var(--border)",
      position: "sticky",
      top: 0,
      zIndex: 100,
    }}>
      <Link href="/" style={{ textDecoration: "none" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{
            width: "22px",
            height: "22px",
            borderRadius: "50%",
            border: "2px solid var(--dark)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <div style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              backgroundColor: "var(--dark)",
            }} />
          </div>
          <span style={{
            fontFamily: "var(--fontinter)",
            fontWeight: 600,
            fontSize: "15px",
            color: "var(--dark)",
          }}>LuminisDigital</span>
        </div>
      </Link>

      <div style={{ display: "flex", gap: "36px", alignItems: "center" }}>
        {["About us", "Our work", "Our services"].map((item) => (
          <Link
            key={item}
            href={`/${item.toLowerCase().replace(/ /g, "")}`}
            style={{
              fontFamily: "var(--fontinter)",
              fontSize: "14px",
              color: "var(--dark)",
              textDecoration: "none",
              opacity: 0.75,
              transition: "opacity 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.75")}
          >
            {item}
          </Link>
        ))}
      </div>

      <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
        <Link
          href="/contact"
          style={{
            fontFamily: "var(--fontinter)",
            fontSize: "14px",
            color: "var(--dark)",
            textDecoration: "none",
            padding: "10px 20px",
            opacity: 0.75,
          }}
        >
          Book a call
        </Link>
        <Link
          href="/contact"
          style={{
            fontFamily: "var(--fontinter)",
            fontSize: "14px",
            fontWeight: 600,
            color: "#fff",
            textDecoration: "none",
            padding: "10px 22px",
            backgroundColor: "var(--dark)",
            borderRadius: "24px",
            transition: "background-color 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--green)")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--dark)")}
        >
          Work with us
        </Link>
      </div>
    </nav>
  );
}
