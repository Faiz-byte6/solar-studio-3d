import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#060913", color: "#f8fafc", padding: "24px 16px 64px" }}>
      <div style={{ maxWidth: "780px", margin: "0 auto" }}>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#38bdf8", textDecoration: "none", fontSize: "14px", fontWeight: 600, marginBottom: "20px" }}>
          <ArrowLeft size={16} /> Back to 3D Solar Studio
        </Link>
        <h1 style={{ fontSize: "30px", fontWeight: 800, margin: "0 0 12px" }}>Privacy Policy</h1>
        <p style={{ color: "#94a3b8", fontSize: "13px", marginBottom: "24px" }}>Last updated: December 2026</p>
        <div style={{ color: "#cbd5e1", fontSize: "14px", lineHeight: 1.75, display: "flex", flexDirection: "column", gap: "14px" }}>
          <p><strong>1. Local Processing:</strong> All solar calculations, roof dimensions, electricity bill values, and 3D rendering happen directly in your browser. We do not store your personal electricity bills on any backend server.</p>
          <p><strong>2. Cookies & Advertising:</strong> We may use standard browser storage for language preferences (English/Hindi) and third-party advertising partners (such as Google AdSense) that use cookies to serve relevant ads in accordance with their privacy policies.</p>
          <p><strong>3. External Links:</strong> Our guides link to official government portals (such as pmsuryaghar.gov.in and mnre.gov.in). We are not responsible for the content or privacy practices of external websites.</p>
        </div>
      </div>
    </div>
  );
}