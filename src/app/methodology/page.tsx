"use client";

import Link from "next/link";
import { ArrowLeft, Calculator, ExternalLink } from "lucide-react";

export default function MethodologyPage() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#060913", color: "#f8fafc", padding: "24px 16px 64px" }}>
      <div style={{ maxWidth: "820px", margin: "0 auto" }}>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#38bdf8", textDecoration: "none", fontSize: "14px", fontWeight: 600, marginBottom: "20px" }}>
          <ArrowLeft size={16} /> Back to 3D Solar Studio
        </Link>

        <header style={{ marginBottom: "28px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#38bdf8", fontSize: "13px", fontWeight: 700, marginBottom: "8px" }}>
            <Calculator size={16} /> TRANSPARENT FORMULAS
          </div>
          <h1 style={{ fontSize: "clamp(26px, 5vw, 34px)", fontWeight: 800, margin: "0 0 10px" }}>Calculation Methodology</h1>
          <p style={{ color: "#94a3b8", fontSize: "15px", lineHeight: 1.6, margin: 0 }}>
            Every number displayed inside Solar Studio 3D is calculated transparently in your browser using the formulas below.
          </p>
        </header>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <section style={cardStyle}>
            <h2 style={h2Style}>1. Panel Count & System Capacity</h2>
            <p style={codeStyle}>Base Panels = ceil((System kW × 1000) / Panel Wattage)</p>
            <p style={codeStyle}>Effective kW = ((Base Panels + Extra Panels) × Panel Wattage) / 1000</p>
            <p style={pStyle}>Each panel type uses an approximate mounting footprint (21 sq.ft for 330W, 24 sq.ft for 440W, 28 sq.ft for 550W, and 29 sq.ft for 590W) including row spacing.</p>
          </section>

          <section style={cardStyle}>
            <h2 style={h2Style}>2. Tilt, Azimuth & Efficiency Losses</h2>
            <p style={codeStyle}>Tilt Efficiency = max(0.76, 1 − |Tilt° − City Latitude°| × 0.0045)</p>
            <p style={codeStyle}>Azimuth Efficiency = max(0.72, 1 − |Azimuth° − 180°| × 0.0028)</p>
            <p style={codeStyle}>Performance Ratio (PR) = 0.81 × Tilt Efficiency × Azimuth Efficiency</p>
            <p style={pStyle}>The baseline factor of 0.81 accounts for real-world inverter losses, DC wiring drop, dust soiling, and high ambient temperatures common in India.</p>
          </section>

          <section style={cardStyle}>
            <h2 style={h2Style}>3. Monthly Generation & Net Metering</h2>
            <p style={codeStyle}>Monthly Units (kWh) = Effective kW × Peak Sun Hours × 30 × PR</p>
            <p style={pStyle}>We model a typical residential load split of <strong>45% daytime self-consumption</strong> and <strong>55% exported to the grid</strong>.</p>
          </section>

          <section style={cardStyle}>
            <h2 style={h2Style}>4. Gross Cost, Subsidy & EMI Loan</h2>
            <p style={codeStyle}>Single Extra Panel Cost = Wattage × Rate/W × 1.05 (5% GST)</p>
            <p style={codeStyle}>Net Cost = max(0, Gross Cost − Central Subsidy − State Bonus)</p>
            <p style={pStyle}>For the 7-year bank loan option, we assume a <strong>10% down payment</strong>, <strong>8.5% p.a. reducing interest rate</strong>, and 84 monthly installments using the standard EMI formula.</p>
            <p style={{ ...pStyle, marginTop: "10px" }}>
              Official subsidy slabs are sourced from{" "}
              <a href="https://pmsuryaghar.gov.in/" target="_blank" rel="noopener noreferrer" style={{ color: "#7dd3fc", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                pmsuryaghar.gov.in <ExternalLink size={12} />
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

const cardStyle: React.CSSProperties = { backgroundColor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "20px" };
const h2Style: React.CSSProperties = { fontSize: "17px", fontWeight: 700, margin: "0 0 10px", color: "#fff" };
const codeStyle: React.CSSProperties = { backgroundColor: "#0f172a", border: "1px solid rgba(56,189,248,0.25)", color: "#7dd3fc", padding: "8px 12px", borderRadius: "8px", fontFamily: "monospace", fontSize: "12px", margin: "0 0 8px", overflowX: "auto" };
const pStyle: React.CSSProperties = { color: "#cbd5e1", fontSize: "14px", lineHeight: 1.7, margin: 0 };