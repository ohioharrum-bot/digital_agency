"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 4 / 3, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(canvasRef.current.clientWidth, canvasRef.current.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    const geometry = new THREE.TorusKnotGeometry(10, 3, 100, 16);
    const material = new THREE.MeshStandardMaterial({
      color: 0x1A4335,
      roughness: 0.3,
      metalness: 0.8,
    });
    const torusKnot = new THREE.Mesh(geometry, material);
    scene.add(torusKnot);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(20, 20, 20);
    scene.add(pointLight);

    camera.position.z = 30;

    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      torusKnot.rotation.x += 0.01;
      torusKnot.rotation.y += 0.01;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!canvasRef.current) return;
      camera.aspect = canvasRef.current.clientWidth / canvasRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(canvasRef.current.clientWidth, canvasRef.current.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section style={{
      padding: "72px 48px 80px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      backgroundColor: "var(--cream)",
    }}>
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        marginBottom: "28px",
        padding: "6px 14px",
        backgroundColor: "#fff",
        borderRadius: "24px",
        border: "1px solid var(--border)",
      }}>
        <div style={{ display: "flex", gap: "-4px" }}>
          {["#1A4335", "#2D5A4C", "#064E3B"].map((color, i) => (
            <div key={i} style={{
              width: "22px",
              height: "22px",
              borderRadius: "50%",
              backgroundColor: color,
              border: "2px solid var(--cream)",
              marginLeft: i > 0 ? "-6px" : "0",
            }} />
          ))}
        </div>
        <span style={{
          fontFamily: "var(--fontinter)",
          fontSize: "13px",
          color: "var(--graytext)",
          fontWeight: 500,
        }}>100+ Happy Client</span>
      </div>

      <h1 style={{
        fontFamily: "var(--fontplayfair)",
        fontSize: "clamp(42px, 5vw, 64px)",
        fontWeight: 700,
        lineHeight: 1.1,
        color: "var(--dark)",
        maxWidth: "600px",
        marginBottom: "24px",
        letterSpacing: "-0.5px",
      }}>
        Turning ideas into digital success stories
      </h1>

      <p style={{
        fontFamily: "var(--fontinter)",
        fontSize: "15px",
        color: "var(--graytext)",
        maxWidth: "380px",
        lineHeight: 1.7,
        marginBottom: "56px",
      }}>
        We create connection that drive real world results. Turning bold ideas into interactive digital solutions
      </p>

      <div style={{
        width: "100%",
        maxWidth: "520px",
        borderRadius: "20px",
        overflow: "hidden",
        backgroundColor: "transparent",
        aspectRatio: "4/3",
        position: "relative",
        border: "1px solid var(--border)",
      }}>
        <canvas
          ref={canvasRef}
          style={{
            width: "100%",
            height: "100%",
            display: "block",
          }}
        />
        <div style={{
          position: "absolute",
          bottom: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          backgroundColor: "rgba(255,255,255,0.9)",
          borderRadius: "12px",
          padding: "10px 20px",
          backdropFilter: "blur(8px)",
        }}>
          <p style={{
            fontFamily: "var(--fontinter)",
            fontSize: "12px",
            fontWeight: 600,
            color: "var(--dark)",
          }}>Digital Creative Agency</p>
        </div>
      </div>
    </section>
  );
}
