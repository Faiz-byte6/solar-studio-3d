"use client";

import Link from "next/link";
import { useState } from "react";
import { Languages, ArrowLeft } from "lucide-react";

export default function SolarGuidePage() {
  const [lang, setLang] = useState<"en" | "hi">("hi");

  return (
    <main style={{ maxWidth: "820px", margin: "0 auto", padding: "40px 20px", lineHeight: 1.8, color: "#cbd5e1" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#38bdf8", textDecoration: "none", fontSize: "14px", fontWeight: 600 }}>
          <ArrowLeft size={15} /> {lang === "en" ? "Back to 3D Solar Studio" : "3D सोलर स्टूडियो पर वापस जाएं"}
        </Link>
        <button
          onClick={() => setLang(lang === "en" ? "hi" : "en")}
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

      {lang === "en" ? (
        <>
          <h1 style={{ fontSize: "30px", color: "#fff", marginBottom: "12px" }}>Complete Rooftop Solar Sizing &amp; Engineering Guide</h1>
          <p>Choosing the right rooftop solar system in India requires balancing your monthly electricity bill, shadow-free roof area, geographic latitude, and PM Surya Ghar subsidy rules.</p>
          <h2 style={{ fontSize: "20px", color: "#fbbf24", marginTop: "24px" }}>1. Optimal Roof Tilt Angle</h2>
          <p>For maximum annual output, tilt fixed solar panels close to your city&apos;s latitude (e.g., 26°–28° in Lucknow/Delhi, 19° in Mumbai) facing true South (180° azimuth).</p>
          <h2 style={{ fontSize: "20px", color: "#fbbf24", marginTop: "24px" }}>2. PM Surya Ghar Subsidy Slabs</h2>
          <p>Eligible Indian households receive ₹30,000 for 1 kW, ₹60,000 for 2 kW, and ₹78,000 maximum central subsidy for 3 kW and above. States like Uttar Pradesh also offer additional state subsidies.</p>
          <h2 style={{ fontSize: "20px", color: "#fbbf24", marginTop: "24px" }}>3. On-Grid vs. Hybrid Solar Systems</h2>
          <p><strong>On-Grid systems</strong> export extra daytime electricity to the grid via net metering for fast 3–4 year payback. <strong>Hybrid systems</strong> add battery backup for power cuts at extra upfront cost.</p>
        </>
      ) : (
        <>
          <h1 style={{ fontSize: "30px", color: "#fff", marginBottom: "12px" }}>संपूर्ण रूफटॉप सोलर साइजिंग और इंजीनियरिंग गाइड</h1>
          <p>भारत में सही सोलर सिस्टम चुनने के लिए आपके मासिक बिजली बिल, बिना छाया वाली छत के क्षेत्रफल, शहर के अक्षांश (latitude) और पीएम सूर्य घर सब्सिडी नियमों का सही हिसाब ज़रूरी है।</p>
          <h2 style={{ fontSize: "20px", color: "#fbbf24", marginTop: "24px" }}>1. छत का सही झुकाव (Tilt Angle)</h2>
          <p>पूरे साल अधिकतम बिजली बनाने के लिए सोलर पैनल को दक्षिण दिशा (180° Azimuth) की ओर अपने शहर के अक्षांश के बराबर झुकाकर लगाएं (जैसे लखनऊ/दिल्ली में 26°–28°, मुंबई में 19°)।</p>
          <h2 style={{ fontSize: "20px", color: "#fbbf24", marginTop: "24px" }}>2. पीएम सूर्य घर सब्सिडी कितनी मिलती है?</h2>
          <p>घरेलू उपभोक्ताओं को 1 kW पर ₹30,000, 2 kW पर ₹60,000 और 3 kW या उससे बड़े सिस्टम पर अधिकतम ₹78,000 की केंद्रीय सब्सिडी मिलती है। उत्तर प्रदेश जैसे राज्यों में राज्य सरकार की अतिरिक्त सब्सिडी भी मिलती है।</p>
          <h2 style={{ fontSize: "20px", color: "#fbbf24", marginTop: "24px" }}>3. ऑन-ग्रिड बनाम हाइब्रिड सोलर सिस्टम</h2>
          <p><strong>ऑन-ग्रिड सिस्टम</strong> में अतिरिक्त बिजली नेट मीटर के ज़रिये ग्रिड में जाती है और लागत 3 से 4 साल में वसूल हो जाती है। <strong>हाइब्रिड सिस्टम</strong> बिजली कटौती के लिए बैटरी बैकअप देता है, लेकिन इसकी कीमत ज़्यादा होती है।</p>
        </>
      )}
    </main>
  );
}