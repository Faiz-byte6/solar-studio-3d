"use client";

import Link from "next/link";
import { ArrowLeft, Sun, Compass, Zap, ShieldCheck, BookOpen, ExternalLink } from "lucide-react";

export default function GuidePage() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#060913", color: "#f8fafc", padding: "24px 16px 64px" }}>
      <div style={{ maxWidth: "820px", margin: "0 auto" }}>
        <Link href="/" style={backBtnStyle}>
          <ArrowLeft size={16} /> Back to 3D Solar Studio
        </Link>

        <header style={{ marginBottom: "32px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "#fbbf24", fontSize: "13px", fontWeight: 700, marginBottom: "8px" }}>
            <BookOpen size={16} /> COMPLETE EDUCATIONAL GUIDE
          </div>
          <h1 style={{ fontSize: "clamp(26px, 5vw, 34px)", fontWeight: 800, margin: "0 0 10px" }}>
            Home Rooftop Solar Engineering Guide (India)
          </h1>
          <p style={{ color: "#94a3b8", fontSize: "15px", lineHeight: 1.6, margin: 0 }}>
            An independent, practical guide covering tilt angles, azimuth orientation, net metering, panel technologies, and how PM Surya Ghar subsidies work across Indian states.
          </p>
        </header>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <article style={cardStyle}>
            <h2 style={h2Style}><Compass size={18} color="#34d399" /> 1. Optimal Tilt Angle & Azimuth Direction</h2>
            <p style={pStyle}>
              Because India lies in the Northern Hemisphere, rooftop solar panels should almost always face <strong>true South (180° azimuth)</strong> to capture the maximum daily sunlight arc.
            </p>
            <ul style={ulStyle}>
              <li><strong>Latitude Rule for Fixed Tilt:</strong> Set your fixed mounting structure tilt close to your city&apos;s latitude (e.g., ~26°–28° in Uttar Pradesh/Bihar, ~19° in Mumbai, ~13° in Bengaluru/Chennai).</li>
              <li><strong>Seasonal Adjustment:</strong> If you have an adjustable structure, flatten the tilt by ~10°–15° in peak summer and steepen it by ~10°–15° in winter for an extra 5–8% annual yield.</li>
              <li><strong>Avoiding Shading:</strong> Even partial shading on one corner of a single solar panel can reduce output across the entire series string by 30–50%. Keep panels clear of parapet walls, overhead water tanks, and trees.</li>
            </ul>
          </article>

          <article style={cardStyle}>
            <h2 style={h2Style}><Zap size={18} color="#38bdf8" /> 2. Mono PERC vs. N-Type TOPCon vs. Polycrystalline</h2>
            <p style={pStyle}>
              Choosing the right panel technology depends on your roof space and budget:
            </p>
            <ul style={ulStyle}>
              <li><strong>Polycrystalline (330W):</strong> Lowest upfront cost, ~16–17% efficiency. Requires more roof area per kW.</li>
              <li><strong>Mono PERC (440W–550W):</strong> The most popular residential choice in India (~20–21% efficiency). Strong low-light performance and compact footprint.</li>
              <li><strong>N-Type TOPCon (590W+):</strong> Highest efficiency (~22–23%), lower temperature degradation during hot Indian summers, and longer 30-year performance warranties.</li>
            </ul>
          </article>

          <article style={cardStyle}>
            <h2 style={h2Style}><Sun size={18} color="#fbbf24" /> 3. How Net Metering Works in India</h2>
            <p style={pStyle}>
              With a grid-tied rooftop solar system, a <strong>bi-directional net meter</strong> tracks both the electricity you export to your DISCOM during sunny daytime hours and the electricity you import at night.
            </p>
            <p style={pStyle}>
              At the end of the billing cycle, you only pay for your <em>net consumption</em> (Imported Units − Exported Units). Surplus units are typically carried forward or settled annually depending on your state electricity regulatory commission (SERC) rules.
            </p>
          </article>

          <article style={cardStyle}>
            <h2 style={h2Style}><ShieldCheck size={18} color="#38bdf8" /> 4. Official Government Subsidy Sources (PM Surya Ghar)</h2>
            <p style={pStyle}>
              Under the Government of India&apos;s <strong>PM Surya Ghar: Muft Bijli Yojana</strong>, residential households installing grid-connected rooftop solar receive central financial assistance directly into their bank account after DISCOM inspection:
            </p>
            <ul style={ulStyle}>
              <li><strong>1 kW System:</strong> ₹30,000 central subsidy</li>
              <li><strong>2 kW System:</strong> ₹60,000 central subsidy</li>
              <li><strong>3 kW & above:</strong> ₹78,000 maximum central subsidy (capped)</li>
              <li><strong>State Top-Ups:</strong> Certain states (such as Uttar Pradesh) offer additional state-level subsidies on top of the central amount.</li>
            </ul>
            <div style={{ marginTop: "14px", padding: "12px", borderRadius: "10px", backgroundColor: "rgba(56,189,248,0.08)", border: "1px solid rgba(56,189,248,0.25)", fontSize: "13px", lineHeight: 1.7 }}>
              <strong>Official Sources (Verify current rules before purchase):</strong>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginTop: "6px" }}>
                <a href="https://pmsuryaghar.gov.in/" target="_blank" rel="noopener noreferrer" style={extLinkStyle}>
                  PM Surya Ghar Official Portal (pmsuryaghar.gov.in) <ExternalLink size={12} />
                </a>
                <a href="https://mnre.gov.in/" target="_blank" rel="noopener noreferrer" style={extLinkStyle}>
                  Ministry of New and Renewable Energy (mnre.gov.in) <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </article>
        </div>

        <div style={{ marginTop: "28px", display: "flex", flexWrap: "wrap", gap: "12px" }}>
          <Link href="/methodology" style={secondaryBtnStyle}>View Calculation Methodology →</Link>
          <Link href="/" style={primaryBtnStyle}>Open 3D Calculator</Link>
        </div>
      </div>
    </div>
  );
}

const backBtnStyle: React.CSSProperties = { display: "inline-flex", alignItems: "center", gap: "6px", color: "#38bdf8", textDecoration: "none", fontSize: "14px", fontWeight: 600, marginBottom: "20px" };
const cardStyle: React.CSSProperties = { backgroundColor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "22px" };
const h2Style: React.CSSProperties = { display: "flex", alignItems: "center", gap: "8px", fontSize: "18px", fontWeight: 700, margin: "0 0 12px" };
const pStyle: React.CSSProperties = { color: "#cbd5e1", fontSize: "14px", lineHeight: 1.7, margin: "0 0 10px" };
const ulStyle: React.CSSProperties = { color: "#cbd5e1", fontSize: "14px", lineHeight: 1.75, paddingLeft: "20px", margin: 0 };
const extLinkStyle: React.CSSProperties = { display: "inline-flex", alignItems: "center", gap: "6px", color: "#7dd3fc", textDecoration: "none" };
const primaryBtnStyle: React.CSSProperties = { display: "inline-flex", alignItems: "center", padding: "10px 18px", borderRadius: "10px", backgroundColor: "#f59e0b", color: "#000", fontWeight: 700, fontSize: "14px", textDecoration: "none" };
const secondaryBtnStyle: React.CSSProperties = { display: "inline-flex", alignItems: "center", padding: "10px 18px", borderRadius: "10px", backgroundColor: "rgba(56,189,248,0.14)", border: "1px solid rgba(56,189,248,0.4)", color: "#7dd3fc", fontWeight: 600, fontSize: "14px", textDecoration: "none" };