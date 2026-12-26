"use client";

import Link from "next/link";
import { Languages, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactPage() {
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
        {lang === "en" ? "Contact Us" : "हमसे संपर्क करें"}
      </h1>
      <p>
        {lang === "en"
          ? "Have feedback, city pricing updates, or collaboration ideas? Reach out anytime:"
          : "सुझाव, शहर के सोलर रेट अपडेट या किसी सहयोग के लिए हमसे कभी भी संपर्क करें:"}
      </p>
      <div
        style={{
          marginTop: "16px",
          padding: "18px",
          borderRadius: "14px",
          border: "1px solid rgba(255,255,255,0.12)",
          backgroundColor: "rgba(255,255,255,0.03)",
        }}
      >
        <h2 style={{ fontSize: "16px", color: "#fbbf24", margin: "0 0 6px" }}>
          {lang === "en" ? "Email" : "ईमेल"}
        </h2>
        <p style={{ margin: 0, fontSize: "14px" }}>
          <a href="mailto:khalidkaif317@gmail.com" style={{ color: "#38bdf8" }}>
            khalidkaif317@gmail.com
          </a>
        </p>
      </div>
    </main>
  );
}