import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";

export default function ContactPage() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#060913", color: "#f8fafc", padding: "24px 16px 64px" }}>
      <div style={{ maxWidth: "720px", margin: "0 auto" }}>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#38bdf8", textDecoration: "none", fontSize: "14px", fontWeight: 600, marginBottom: "20px" }}>
          <ArrowLeft size={16} /> Back to 3D Solar Studio
        </Link>
        <h1 style={{ fontSize: "30px", fontWeight: 800, margin: "0 0 12px" }}>Contact Us</h1>
        <p style={{ color: "#cbd5e1", fontSize: "15px", lineHeight: 1.7, marginBottom: "20px" }}>
          Have feedback, found a city tariff update, or want to report a bug on Android or desktop? Reach out to the Solar Studio 3D team.
        </p>
        <div style={{ backgroundColor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "14px", padding: "20px", display: "flex", alignItems: "center", gap: "12px" }}>
          <Mail size={22} color="#38bdf8" />
          <div>
            <div style={{ fontSize: "12px", color: "#94a3b8" }}>Email</div>
            <div style={{ fontSize: "15px", fontWeight: 600, color: "#fff" }}>contact@solarstudio3d.in</div>
          </div>
        </div>
      </div>
    </div>
  );
}