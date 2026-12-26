"use client";

import Link from "next/link";
import { Languages, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function PrivacyPage() {
  const { lang, toggleLang } = useLanguage();

  return (
    <main style={{ maxWidth: "760px", margin: "0 auto", padding: "40px 20px", lineHeight: 1.8, color: "#cbd5e1" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#38bdf8", textDecoration: "none", fontSize: "14px", fontWeight: 600 }}>
          <ArrowLeft size={15} /> {lang === "en" ? "Back to 3D Solar Studio" : "3D सोलर स्टूडियो पर वापस जाएं"}
        </Link>
        <button
          onClick={toggleLang}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "5px",
            borderRadius: "9999px",
            border: "1px solid rgba(56,189,248,0.5)",
            backgroundColor: "rgba(56,189,248,0.15)",
            color: "#7dd3fc",
            padding: "6px 12px",
            fontSize: "12px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          <Languages size={14} /> {lang === "en" ? "हिंदी" : "English"}
        </button>
      </div>

      <h1 style={{ fontSize: "28px", color: "#fff", marginBottom: "12px" }}>
        {lang === "en" ? "Privacy Policy" : "गोपनीयता नीति (Privacy Policy)"}
      </h1>
      <p>
        {lang === "en"
          ? "This site uses third-party advertising services (including Google AdSense) that may use cookies to serve relevant ads. All 3D solar calculations run directly in your browser—we do not store or share your personal electricity bill data. Your language preference (English/Hindi) is saved locally in your browser via localStorage."
          : "यह वेबसाइट Google AdSense जैसी विज्ञापन सेवाओं का उपयोग करती है जो कुकीज़ का उपयोग कर सकती हैं। सभी 3D सोलर गणनाएँ आपके ब्राउज़र में ही होती हैं—हम आपका कोई भी व्यक्तिगत बिजली बिल डेटा सेव या शेयर नहीं करते। आपकी भाषा की पसंद (हिंदी/English) केवल आपके ब्राउज़र में localStorage के ज़रिये सेव रहती है।"}
      </p>
    </main>
  );
}