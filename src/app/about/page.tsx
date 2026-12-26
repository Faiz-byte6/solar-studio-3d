"use client";

import Link from "next/link";
import { Languages, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutPage() {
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
        {lang === "en" ? "About 3D Solar Rooftop Studio" : "3D सोलर रूफटॉप स्टूडियो के बारे में"}
      </h1>
      <p>
        {lang === "en"
          ? "3D Solar Rooftop Studio is an interactive educational engineering tool designed for Indian homeowners and students. It helps visualize solar panel placement, sun angles, shading loss, extra panel pricing by wattage, and accurate PM Surya Ghar subsidy estimates across all Indian state and UT capitals."
          : "3D सोलर रूफटॉप स्टूडियो भारतीय घर मालिकों और छात्रों के लिए बनाया गया एक इंटरैक्टिव इंजीनियरिंग टूल है। यह भारत की सभी राज्य और केंद्र शासित प्रदेश राजधानियों के लिए सोलर पैनल लेआउट, धूप के कोण, छाया नुकसान, अतिरिक्त पैनल की कीमत और सटीक पीएम सूर्य घर सब्सिडी लागत समझने में मदद करता है।"}
      </p>
    </main>
  );
}