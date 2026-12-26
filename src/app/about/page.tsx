"use client";

import Link from "next/link";
import { ArrowLeft, User, Sun, Code2, Target } from "lucide-react";

export default function AboutPage() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#060913", color: "#f8fafc", padding: "24px 16px 64px" }}>
      <div style={{ maxWidth: "780px", margin: "0 auto" }}>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#38bdf8", textDecoration: "none", fontSize: "14px", fontWeight: 600, marginBottom: "20px" }}>
          <ArrowLeft size={16} /> Back to 3D Solar Studio
        </Link>

        <h1 style={{ fontSize: "clamp(26px, 5vw, 34px)", fontWeight: 800, margin: "0 0 12px" }}>About Solar Studio 3D</h1>
        <p style={{ color: "#94a3b8", fontSize: "15px", lineHeight: 1.7, margin: "0 0 28px" }}>
          Solar Studio 3D is an independent, free-to-use interactive rooftop solar simulator built to help Indian homeowners visualize panel layouts, compare costs, and understand PM Surya Ghar subsidies before speaking with vendors.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <section style={cardStyle}>
            <h2 style={h2Style}><User size={18} color="#fbbf24" /> Who Developed This Tool</h2>
            <p style={pStyle}>
              Solar Studio 3D was designed and developed by <strong>Md Faizal Khalid</strong>, an independent frontend developer and data analyst based in India. The project combines modern web technologies (Next.js, React, Three.js) with practical Indian solar market data to make clean-energy planning visual, transparent, and accessible on both desktop and Android devices.
            </p>
          </section>

          <section style={cardStyle}>
            <h2 style={h2Style}><Target size={18} color="#34d399" /> Our Mission</h2>
            <p style={pStyle}>
              Many homeowners receive confusing vendor quotes without knowing how roof dimensions, tilt angle, shading, or net metering affect real savings. Our goal is to provide an unbiased, educational calculator with zero forced sign-ups and zero hidden vendor lead fees.
            </p>
          </section>

          <section style={cardStyle}>
            <h2 style={h2Style}><Code2 size={18} color="#38bdf8" /> Independence Notice</h2>
            <p style={pStyle}>
              Solar Studio 3D is an independent educational project. It is <strong>not</strong> affiliated with, endorsed by, or operated by the Government of India, MNRE, any state DISCOM, or the official PM Surya Ghar portal.
            </p>
          </section>
        </div>

        <div style={{ marginTop: "28px", display: "flex", flexWrap: "wrap", gap: "12px" }}>
          <Link href="/methodology" style={{ padding: "10px 16px", borderRadius: "10px", backgroundColor: "rgba(56,189,248,0.14)", border: "1px solid rgba(56,189,248,0.4)", color: "#7dd3fc", textDecoration: "none", fontSize: "14px", fontWeight: 600 }}>
            How Our Calculations Work →
          </Link>
          <Link href="/guide" style={{ padding: "10px 16px", borderRadius: "10px", backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", textDecoration: "none", fontSize: "14px", fontWeight: 600 }}>
            Read Solar Guide
          </Link>
        </div>
      </div>
    </div>
  );
}

const cardStyle: React.CSSProperties = { backgroundColor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "22px" };
const h2Style: React.CSSProperties = { display: "flex", alignItems: "center", gap: "8px", fontSize: "18px", fontWeight: 700, margin: "0 0 10px" };
const pStyle: React.CSSProperties = { color: "#cbd5e1", fontSize: "14px", lineHeight: 1.7, margin: 0 };