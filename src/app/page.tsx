"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  Sun,
  Zap,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Compass,
  Download,
  Languages,
  BookOpen,
  Info,
  Shield,
  Mail,
  MapPin,
  Search,
  Plus,
  Minus,
  Camera,
  Share2,
  Home,
  CreditCard,
  Layers,
  Menu,
  X,
  Maximize2,
  AlertTriangle,
  Calculator,
  Eye,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface IndianCapital {
  name: string;
  nameHi: string;
  state: string;
  stateHi: string;
  peakSunHours: number;
  latitude: number;
  tariff: number;
  costPerKw: number;
  stateBonus: number;
  subsidyNoteEn: string;
  subsidyNoteHi: string;
}

interface PanelOption {
  wattage: number;
  labelEn: string;
  labelHi: string;
  ratePerWatt: number;
  sqftPerPanel: number;
}

const PANEL_OPTIONS: PanelOption[] = [
  { wattage: 330, labelEn: "330W Polycrystalline", labelHi: "330W पॉलीक्रिस्टलाइन", ratePerWatt: 24, sqftPerPanel: 21 },
  { wattage: 440, labelEn: "440W Mono PERC", labelHi: "440W मोनो PERC", ratePerWatt: 28, sqftPerPanel: 24 },
  { wattage: 550, labelEn: "550W Mono PERC (Popular)", labelHi: "550W मोनो PERC (लोकप्रिय)", ratePerWatt: 28, sqftPerPanel: 28 },
  { wattage: 590, labelEn: "590W N-Type TOPCon", labelHi: "590W N-टाइप TOPCon", ratePerWatt: 32, sqftPerPanel: 29 },
];

const INDIAN_CAPITALS: IndianCapital[] = [
  { name: "Lucknow", nameHi: "लखनऊ", state: "Uttar Pradesh", stateHi: "उत्तर प्रदेश", peakSunHours: 5.2, latitude: 26.8, tariff: 7.5, costPerKw: 56000, stateBonus: 30000, subsidyNoteEn: "PM Surya Ghar (up to ₹78,000) + UP state top-up up to ₹30,000.", subsidyNoteHi: "पीएम सूर्य घर (₹78,000 तक) + यूपी राज्य सब्सिडी ₹30,000 तक।" },
  { name: "New Delhi", nameHi: "नई दिल्ली", state: "Delhi (NCT)", stateHi: "दिल्ली", peakSunHours: 5.4, latitude: 28.6, tariff: 8.0, costPerKw: 58000, stateBonus: 0, subsidyNoteEn: "PM Surya Ghar (up to ₹78,000) + ₹3/unit Delhi GBI incentive for 5 years.", subsidyNoteHi: "पीएम सूर्य घर (₹78,000 तक) + दिल्ली सरकार की ₹3/यूनिट GBI।" },
  { name: "Mumbai", nameHi: "मुंबई", state: "Maharashtra", stateHi: "महाराष्ट्र", peakSunHours: 5.5, latitude: 19.1, tariff: 9.5, costPerKw: 60000, stateBonus: 0, subsidyNoteEn: "PM Surya Ghar central subsidy up to ₹78,000 for 3kW+ systems.", subsidyNoteHi: "3kW+ सिस्टम पर पीएम सूर्य घर के तहत ₹78,000 तक केंद्रीय सब्सिडी।" },
  { name: "Patna", nameHi: "पटना", state: "Bihar", stateHi: "बिहार", peakSunHours: 5.1, latitude: 25.6, tariff: 7.8, costPerKw: 57000, stateBonus: 0, subsidyNoteEn: "PM Surya Ghar central subsidy up to ₹78,000 via NBPDCL/SBPDCL.", subsidyNoteHi: "NBPDCL/SBPDCL के माध्यम से ₹78,000 तक केंद्रीय सब्सिडी।" },
  { name: "Jaipur", nameHi: "जयपुर", state: "Rajasthan", stateHi: "राजस्थान", peakSunHours: 5.9, latitude: 26.9, tariff: 8.2, costPerKw: 54000, stateBonus: 0, subsidyNoteEn: "Highest solar yield in India + up to ₹78,000 central subsidy.", subsidyNoteHi: "भारत में सर्वाधिक धूप + ₹78,000 तक केंद्रीय सब्सिडी।" },
  { name: "Gandhinagar", nameHi: "गांधीनगर", state: "Gujarat", stateHi: "गुजरात", peakSunHours: 5.8, latitude: 23.2, tariff: 6.5, costPerKw: 52000, stateBonus: 0, subsidyNoteEn: "Low installation rates + up to ₹78,000 PM Surya Ghar subsidy.", subsidyNoteHi: "सबसे कम इंस्टॉलेशन दर + ₹78,000 तक पीएम सूर्य घर सब्सिडी।" },
  { name: "Bhopal", nameHi: "भोपाल", state: "Madhya Pradesh", stateHi: "मध्य प्रदेश", peakSunHours: 5.5, latitude: 23.3, tariff: 7.2, costPerKw: 55000, stateBonus: 0, subsidyNoteEn: "PM Surya Ghar central subsidy up to ₹78,000.", subsidyNoteHi: "पीएम सूर्य घर के तहत ₹78,000 तक केंद्रीय सब्सिडी।" },
  { name: "Bengaluru", nameHi: "बेंगलुरु", state: "Karnataka", stateHi: "कर्नाटक", peakSunHours: 5.4, latitude: 13.0, tariff: 8.4, costPerKw: 59000, stateBonus: 0, subsidyNoteEn: "PM Surya Ghar central subsidy up to ₹78,000 via BESCOM.", subsidyNoteHi: "BESCOM के माध्यम से ₹78,000 तक केंद्रीय सब्सिडी।" },
  { name: "Chennai", nameHi: "चेन्नई", state: "Tamil Nadu", stateHi: "तमिलनाडु", peakSunHours: 5.6, latitude: 13.1, tariff: 7.0, costPerKw: 58000, stateBonus: 0, subsidyNoteEn: "PM Surya Ghar central subsidy up to ₹78,000 via TANGEDCO.", subsidyNoteHi: "TANGEDCO के माध्यम से ₹78,000 तक केंद्रीय सब्सिडी।" },
  { name: "Hyderabad", nameHi: "हैदराबाद", state: "Telangana", stateHi: "तेलंगाना", peakSunHours: 5.6, latitude: 17.4, tariff: 8.1, costPerKw: 56000, stateBonus: 0, subsidyNoteEn: "PM Surya Ghar central subsidy up to ₹78,000.", subsidyNoteHi: "पीएम सूर्य घर के तहत ₹78,000 तक केंद्रीय सब्सिडी।" },
  { name: "Amaravati", nameHi: "अमरावती", state: "Andhra Pradesh", stateHi: "आंध्र प्रदेश", peakSunHours: 5.6, latitude: 16.5, tariff: 7.4, costPerKw: 56000, stateBonus: 0, subsidyNoteEn: "PM Surya Ghar central subsidy up to ₹78,000.", subsidyNoteHi: "पीएम सूर्य घर के तहत ₹78,000 तक केंद्रीय सब्सिडी।" },
  { name: "Kolkata", nameHi: "कोलकाता", state: "West Bengal", stateHi: "पश्चिम बंगाल", peakSunHours: 4.8, latitude: 22.6, tariff: 8.2, costPerKw: 59000, stateBonus: 0, subsidyNoteEn: "PM Surya Ghar central subsidy up to ₹78,000.", subsidyNoteHi: "पीएम सूर्य घर के तहत ₹78,000 तक केंद्रीय सब्सिडी।" },
  { name: "Thiruvananthapuram", nameHi: "तिरुवनंतपुरम", state: "Kerala", stateHi: "केरल", peakSunHours: 5.2, latitude: 8.5, tariff: 7.6, costPerKw: 60000, stateBonus: 0, subsidyNoteEn: "PM Surya Ghar central subsidy up to ₹78,000 via KSEB.", subsidyNoteHi: "KSEB के माध्यम से ₹78,000 तक केंद्रीय सब्सिडी।" },
  { name: "Chandigarh", nameHi: "चंडीगढ़", state: "Punjab & Haryana", stateHi: "पंजाब और हरियाणा", peakSunHours: 5.3, latitude: 30.7, tariff: 7.1, costPerKw: 56000, stateBonus: 0, subsidyNoteEn: "PM Surya Ghar central subsidy up to ₹78,000.", subsidyNoteHi: "पीएम सूर्य घर के तहत ₹78,000 तक केंद्रीय सब्सिडी।" },
  { name: "Bhubaneswar", nameHi: "भुवनेश्वर", state: "Odisha", stateHi: "ओडिशा", peakSunHours: 5.1, latitude: 20.3, tariff: 6.2, costPerKw: 56000, stateBonus: 0, subsidyNoteEn: "PM Surya Ghar central subsidy up to ₹78,000.", subsidyNoteHi: "पीएम सूर्य घर के तहत ₹78,000 तक केंद्रीय सब्सिडी।" },
  { name: "Ranchi", nameHi: "रांची", state: "Jharkhand", stateHi: "झारखंड", peakSunHours: 5.2, latitude: 23.3, tariff: 6.8, costPerKw: 57000, stateBonus: 0, subsidyNoteEn: "PM Surya Ghar central subsidy up to ₹78,000.", subsidyNoteHi: "पीएम सूर्य घर के तहत ₹78,000 तक केंद्रीय सब्सिडी।" },
  { name: "Raipur", nameHi: "रायपुर", state: "Chhattisgarh", stateHi: "छत्तीसगढ़", peakSunHours: 5.4, latitude: 21.3, tariff: 6.9, costPerKw: 55000, stateBonus: 0, subsidyNoteEn: "PM Surya Ghar central subsidy up to ₹78,000.", subsidyNoteHi: "पीएम सूर्य घर के तहत ₹78,000 तक केंद्रीय सब्सिडी।" },
  { name: "Panaji", nameHi: "पणजी", state: "Goa", stateHi: "गोवा", peakSunHours: 5.4, latitude: 15.5, tariff: 5.8, costPerKw: 61000, stateBonus: 0, subsidyNoteEn: "PM Surya Ghar central subsidy up to ₹78,000.", subsidyNoteHi: "पीएम सूर्य घर के तहत ₹78,000 तक केंद्रीय सब्सिडी।" },
  { name: "Dehradun", nameHi: "देहरादून", state: "Uttarakhand", stateHi: "उत्तराखंड", peakSunHours: 5.0, latitude: 30.3, tariff: 6.4, costPerKw: 58000, stateBonus: 0, subsidyNoteEn: "Special category state: 10% higher PM Surya Ghar assistance.", subsidyNoteHi: "विशेष राज्य: पीएम सूर्य घर में 10% अतिरिक्त केंद्रीय सहायता।" },
  { name: "Shimla", nameHi: "शिमला", state: "Himachal Pradesh", stateHi: "हिमाचल प्रदेश", peakSunHours: 4.8, latitude: 31.1, tariff: 5.9, costPerKw: 62000, stateBonus: 0, subsidyNoteEn: "Special category state: 10% higher PM Surya Ghar assistance.", subsidyNoteHi: "विशेष राज्य: पीएम सूर्य घर में 10% अतिरिक्त केंद्रीय सहायता।" },
  { name: "Dispur", nameHi: "दिसपुर", state: "Assam", stateHi: "असम", peakSunHours: 4.5, latitude: 26.1, tariff: 7.4, costPerKw: 61000, stateBonus: 0, subsidyNoteEn: "Special category state: 10% higher PM Surya Ghar assistance.", subsidyNoteHi: "विशेष राज्य: पीएम सूर्य घर में 10% अतिरिक्त केंद्रीय सहायता।" },
  { name: "Itanagar", nameHi: "ईटानगर", state: "Arunachal Pradesh", stateHi: "अरुणाचल प्रदेश", peakSunHours: 4.2, latitude: 27.1, tariff: 5.8, costPerKw: 64000, stateBonus: 0, subsidyNoteEn: "Special category state: 10% higher PM Surya Ghar assistance.", subsidyNoteHi: "विशेष राज्य: पीएम सूर्य घर में 10% अतिरिक्त केंद्रीय सहायता।" },
  { name: "Imphal", nameHi: "इंफाल", state: "Manipur", stateHi: "मणिपुर", peakSunHours: 4.4, latitude: 24.8, tariff: 6.5, costPerKw: 63000, stateBonus: 0, subsidyNoteEn: "Special category state: 10% higher PM Surya Ghar assistance.", subsidyNoteHi: "विशेष राज्य: पीएम सूर्य घर में 10% अतिरिक्त केंद्रीय सहायता।" },
  { name: "Shillong", nameHi: "शिलांग", state: "Meghalaya", stateHi: "मेघालय", peakSunHours: 4.2, latitude: 25.6, tariff: 6.7, costPerKw: 63000, stateBonus: 0, subsidyNoteEn: "Special category state: 10% higher PM Surya Ghar assistance.", subsidyNoteHi: "विशेष राज्य: पीएम सूर्य घर में 10% अतिरिक्त केंद्रीय सहायता।" },
  { name: "Aizawl", nameHi: "आइजोल", state: "Mizoram", stateHi: "मिजोरम", peakSunHours: 4.4, latitude: 23.7, tariff: 6.4, costPerKw: 64000, stateBonus: 0, subsidyNoteEn: "Special category state: 10% higher PM Surya Ghar assistance.", subsidyNoteHi: "विशेष राज्य: पीएम सूर्य घर में 10% अतिरिक्त केंद्रीय सहायता।" },
  { name: "Kohima", nameHi: "कोहिमा", state: "Nagaland", stateHi: "नागालैंड", peakSunHours: 4.3, latitude: 25.7, tariff: 6.6, costPerKw: 64000, stateBonus: 0, subsidyNoteEn: "Special category state: 10% higher PM Surya Ghar assistance.", subsidyNoteHi: "विशेष राज्य: पीएम सूर्य घर में 10% अतिरिक्त केंद्रीय सहायता।" },
  { name: "Gangtok", nameHi: "गंगटोक", state: "Sikkim", stateHi: "सिक्किम", peakSunHours: 4.1, latitude: 27.3, tariff: 5.5, costPerKw: 65000, stateBonus: 0, subsidyNoteEn: "Special category state: 10% higher PM Surya Ghar assistance.", subsidyNoteHi: "विशेष राज्य: पीएम सूर्य घर में 10% अतिरिक्त केंद्रीय सहायता।" },
  { name: "Agartala", nameHi: "अगरतला", state: "Tripura", stateHi: "त्रिपुरा", peakSunHours: 4.5, latitude: 23.8, tariff: 7.1, costPerKw: 62000, stateBonus: 0, subsidyNoteEn: "Special category state: 10% higher PM Surya Ghar assistance.", subsidyNoteHi: "विशेष राज्य: पीएम सूर्य घर में 10% अतिरिक्त केंद्रीय सहायता।" },
  { name: "Srinagar / Jammu", nameHi: "श्रीनगर / जम्मू", state: "Jammu & Kashmir (UT)", stateHi: "जम्मू और कश्मीर", peakSunHours: 4.9, latitude: 34.1, tariff: 5.2, costPerKw: 62000, stateBonus: 0, subsidyNoteEn: "Special category UT: 10% higher PM Surya Ghar assistance.", subsidyNoteHi: "विशेष केंद्र शासित प्रदेश: 10% अतिरिक्त केंद्रीय सहायता।" },
  { name: "Leh", nameHi: "लेह", state: "Ladakh (UT)", stateHi: "लद्दाख", peakSunHours: 6.2, latitude: 34.2, tariff: 5.0, costPerKw: 68000, stateBonus: 0, subsidyNoteEn: "Extreme high-altitude irradiance + special category subsidy.", subsidyNoteHi: "अधिक ऊंचाई पर शानदार धूप + विशेष श्रेणी सब्सिडी।" },
  { name: "Puducherry", nameHi: "पुडुचेरी", state: "Puducherry (UT)", stateHi: "पुडुचेरी", peakSunHours: 5.5, latitude: 11.9, tariff: 6.1, costPerKw: 58000, stateBonus: 0, subsidyNoteEn: "PM Surya Ghar central subsidy up to ₹78,000.", subsidyNoteHi: "पीएम सूर्य घर के तहत ₹78,000 तक केंद्रीय सब्सिडी।" },
  { name: "Port Blair", nameHi: "पोर्ट ब्लेयर", state: "Andaman & Nicobar (UT)", stateHi: "अंडमान और निकोबार", peakSunHours: 4.9, latitude: 11.6, tariff: 7.2, costPerKw: 69000, stateBonus: 0, subsidyNoteEn: "Special category UT subsidy applicable.", subsidyNoteHi: "विशेष केंद्र शासित प्रदेश सब्सिडी लागू।" },
  { name: "Daman", nameHi: "दमन", state: "Dadra & Nagar Haveli and Daman & Diu (UT)", stateHi: "दादरा और नगर हवेली एवं दमन और दीव", peakSunHours: 5.7, latitude: 20.4, tariff: 5.4, costPerKw: 54000, stateBonus: 0, subsidyNoteEn: "PM Surya Ghar central subsidy up to ₹78,000.", subsidyNoteHi: "पीएम सूर्य घर के तहत ₹78,000 तक केंद्रीय सब्सिडी।" },
  { name: "Kavaratti", nameHi: "कवरत्ती", state: "Lakshadweep (UT)", stateHi: "लक्षद्वीप", peakSunHours: 5.4, latitude: 10.6, tariff: 6.0, costPerKw: 72000, stateBonus: 0, subsidyNoteEn: "Special category UT island solar assistance.", subsidyNoteHi: "विशेष द्वीप समूह सब्सिडी सहायता उपलब्ध।" },
];

const TEXT = {
  en: {
    brand: "Solar Studio 3D",
    tagline: "India's interactive rooftop solar simulator, cost estimator & subsidy calculator.",
    sec3d: "3D Model",
    secPanels: "Panels",
    secCalc: "Calculator",
    secRoi: "ROI",
    secSubsidy: "Subsidy",
    navGuide: "Guide",
    navAbout: "About",
    navMethod: "Methodology",
    navPrivacy: "Privacy",
    navContact: "Contact",
    pdfBtn: "PDF",
    whatsappBtn: "WhatsApp",
    liteModeBtn: "Accessible 2D View",
    full3dBtn: "Switch to 3D View",
    selectCity: "City:",
    searchPlaceholder: "Search city or state...",
    noCityFound: "No matching Indian capital found.",
    liveOutput: "Live Output",
    arraySize: "Panels",
    shadingLoss: "Shade Loss",
    roofArea: "Roof Size",
    roofUsed: "Used",
    roofWidth: "Roof Width",
    roofLength: "Roof Length",
    roofWarning: "Selected panels need more space! Increase roof area or reduce panels.",
    roofFlat: "Flat RCC",
    roofSloped: "Sloped",
    floorsLabel: "Floors:",
    floorSuffix: "F",
    camTop: "Top",
    camSouth: "South",
    camReset: "Reset",
    capacity: "Base System",
    timeOfDay: "Time of Day",
    roofTilt: "Roof Tilt",
    azimuth: "Azimuth",
    extraTitle: "Add Extra Panels (Any Wattage)",
    panelType: "Panel Wattage",
    extraCount: "Extra Panels Added",
    extraPanelPrice: "1 Panel (incl. 5% GST)",
    extraTotalCost: "Extra Panels + Mounting",
    billHeading: "Monthly Electricity Bill",
    billSub: "Average monthly utility bill in",
    payCash: "Cash Purchase",
    payLoan: "7-Yr Bank Loan (EMI)",
    emiTitle: "Est. Monthly EMI (7 yrs @ 8.5%, 10% down)",
    downPayment: "Down Payment",
    netMonthlyBenefit: "Savings vs. EMI",
    totalPriceLabel: "Market Price (Pre-Subsidy)",
    monthlySave: "Monthly Savings",
    netCost: "Net Cost After Subsidy",
    payback: "Payback Period",
    netMeterTitle: "Monthly Net Metering Energy Flow",
    selfUse: "Day Self-Use (45%)",
    gridExport: "Grid Export (55%)",
    nightImport: "Night Import",
    roiChartTitle: "25-Year Cumulative Savings vs. Cost",
    roiChartSub: "Break-even occurs around Year",
    reportTitle: "Solar Engineering & Cost Report",
    years: "Years",
    unitsMo: "units/mo",
    includes: "Subsidy:",
    profit25: "25-yr profit:",
    pricePerSqFt: "Cost/sq.ft:",
    disclaimer: "Disclaimer: Solar Studio 3D is an independent estimation tool and is not affiliated with the Government of India, MNRE, or the official PM Surya Ghar portal. Solar prices, irradiance, and subsidies are indicative 2026 estimates based on public guidelines and Indian market averages. Final quotes may vary by site inspection and DISCOM.",
    ctaTitle: "Learn how tilt, azimuth & net metering maximize output",
    ctaLink: "Read the Complete Solar Guide →",
    footerSections: "Sections",
    footerCompany: "Resources",
    footerLegal: "Legal & Support",
  },
  hi: {
    brand: "सोलर स्टूडियो 3D",
    tagline: "भारत का इंटरैक्टिव रूफटॉप सोलर सिम्युलेटर, लागत और सब्सिडी कैलकुलेटर।",
    sec3d: "3D मॉडल",
    secPanels: "पैनल",
    secCalc: "कैलकुलेटर",
    secRoi: "लाभ (ROI)",
    secSubsidy: "सब्सिडी",
    navGuide: "गाइड",
    navAbout: "परिचय",
    navMethod: "गणना विधि",
    navPrivacy: "प्राइवेसी",
    navContact: "संपर्क",
    pdfBtn: "PDF",
    whatsappBtn: "WhatsApp",
    liteModeBtn: "आसान 2D व्यू",
    full3dBtn: "3D व्यू देखें",
    selectCity: "शहर:",
    searchPlaceholder: "शहर या राज्य खोजें...",
    noCityFound: "कोई शहर नहीं मिला।",
    liveOutput: "आउटपुट",
    arraySize: "कुल पैनल",
    shadingLoss: "छाया नुकसान",
    roofArea: "छत का आकार",
    roofUsed: "उपयोग",
    roofWidth: "छत की चौड़ाई",
    roofLength: "छत की लंबाई",
    roofWarning: "चुने गए पैनलों के लिए जगह कम है! छत का आकार बढ़ाएँ या पैनल कम करें।",
    roofFlat: "समतल RCC",
    roofSloped: "ढलान छत",
    floorsLabel: "मंजिल:",
    floorSuffix: "मं.",
    camTop: "ऊपर से",
    camSouth: "दक्षिण",
    camReset: "रीसेट",
    capacity: "बेस क्षमता",
    timeOfDay: "समय",
    roofTilt: "झुकाव",
    azimuth: "दिशा",
    extraTitle: "अतिरिक्त पैनल जोड़ें (किसी भी वाट के)",
    panelType: "पैनल वाट क्षमता",
    extraCount: "जोड़े गए अतिरिक्त पैनल",
    extraPanelPrice: "1 पैनल (5% GST सहित)",
    extraTotalCost: "अतिरिक्त पैनल + माउंटिंग",
    billHeading: "मासिक बिजली बिल",
    billSub: "आपका औसत मासिक बिल —",
    payCash: "नकद खरीद (Cash)",
    payLoan: "7-वर्षीय लोन (EMI)",
    emiTitle: "अनुमानित मासिक EMI (7 वर्ष @ 8.5%, 10% डाउन)",
    downPayment: "डाउन पेमेंट",
    netMonthlyBenefit: "बचत बनाम EMI",
    totalPriceLabel: "बाज़ार कीमत (सब्सिडी से पहले)",
    monthlySave: "मासिक बचत",
    netCost: "सब्सिडी के बाद लागत",
    payback: "लागत वसूली समय",
    netMeterTitle: "मासिक नेट मीटरिंग ऊर्जा प्रवाह",
    selfUse: "दिन स्व-उपयोग (45%)",
    gridExport: "ग्रिड निर्यात (55%)",
    nightImport: "रात्रि ग्रिड उपयोग",
    roiChartTitle: "25-वर्षीय कुल बचत बनाम लागत",
    roiChartSub: "लागत वसूली (Break-even) लगभग साल",
    reportTitle: "सोलर इंजीनियरिंग एवं लागत रिपोर्ट",
    years: "साल",
    unitsMo: "यूनिट/माह",
    includes: "सब्सिडी:",
    profit25: "25-वर्षीय लाभ:",
    pricePerSqFt: "लागत/वर्ग फुट:",
    disclaimer: "अस्वीकरण: सोलर स्टूडियो 3D एक स्वतंत्र अनुमान टूल है और यह भारत सरकार, MNRE या आधिकारिक पीएम सूर्य घर पोर्टल से संबद्ध नहीं है। सोलर कीमतें, धूप के घंटे और सब्सिडी 2026 के सार्वजनिक दिशानिर्देशों और औसत भारतीय बाज़ार दरों पर आधारित अनुमान हैं। अंतिम कोटेशन साइट निरीक्षण और DISCOM नियमों पर निर्भर करेगा।",
    ctaTitle: "जानें झुकाव, दिशा और नेट मीटरिंग से ज़्यादा बिजली कैसे बनाएं",
    ctaLink: "संपूर्ण सोलर गाइड पढ़ें →",
    footerSections: "सेक्शन",
    footerCompany: "संसाधन",
    footerLegal: "नियम और सहायता",
  },
};

function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

function createSolarPanelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, "#07172e");
  grad.addColorStop(0.5, "#0c254a");
  grad.addColorStop(1, "#061326");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, 498, 498);
  const cols = 6;
  const rows = 10;
  const cellW = (512 - 28) / cols;
  const cellH = (512 - 28) / rows;
  ctx.strokeStyle = "rgba(226, 232, 240, 0.55)";
  ctx.lineWidth = 2;
  for (let c = 1; c < cols; c++) {
    ctx.beginPath();
    ctx.moveTo(14 + c * cellW, 14);
    ctx.lineTo(14 + c * cellW, 498);
    ctx.stroke();
  }
  for (let r = 1; r < rows; r++) {
    ctx.beginPath();
    ctx.moveTo(14, 14 + r * cellH);
    ctx.lineTo(498, 14 + r * cellH);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createStuccoTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#f1ece6";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4000; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.28)" : "rgba(120,113,108,0.12)";
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  return tex;
}

export default function SolarStudioPage() {
  const mountRef = useRef<HTMLDivElement>(null);
  const camControlRef = useRef<{
    setView: (mode: "top" | "south" | "reset") => void;
  } | null>(null);

  const { lang, toggleLang } = useLanguage();
  const t = TEXT[lang];

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [useLiteMode, setUseLiteMode] = useState(false);
  const [selectedCity, setSelectedCity] = useState<IndianCapital>(INDIAN_CAPITALS[0]);
  const [citySearch, setCitySearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const [floors, setFloors] = useState<1 | 2 | 3>(2);
  const [roofType, setRoofType] = useState<"flat" | "sloped">("flat");
  const [paymentMode, setPaymentMode] = useState<"cash" | "loan">("cash");

  const [roofWidthFt, setRoofWidthFt] = useState(32);
  const [roofLengthFt, setRoofLengthFt] = useState(24);

  const [systemKw, setSystemKw] = useState(5);
  const [panelWattage, setPanelWattage] = useState(550);
  const [extraPanels, setExtraPanels] = useState(0);

  const [monthlyBill, setMonthlyBill] = useState(4800);
  const [sunHour, setSunHour] = useState(11.5);
  const [tiltDeg, setTiltDeg] = useState(27);
  const [azimuthDeg, setAzimuthDeg] = useState(180);

  const activePanel = PANEL_OPTIONS.find((p) => p.wattage === panelWattage) || PANEL_OPTIONS[2];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const filteredCapitals = useMemo(() => {
    const q = citySearch.trim().toLowerCase();
    if (!q) return INDIAN_CAPITALS;
    return INDIAN_CAPITALS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.nameHi.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q) ||
        c.stateHi.toLowerCase().includes(q)
    );
  }, [citySearch]);

  const basePanelCount = Math.ceil((systemKw * 1000) / activePanel.wattage);
  const totalPanelCount = basePanelCount + extraPanels;
  const effectiveKw = Number(((totalPanelCount * activePanel.wattage) / 1000).toFixed(2));

  const requiredRoofSqFt = totalPanelCount * activePanel.sqftPerPanel;
  const availableRoofSqFt = roofWidthFt * roofLengthFt;
  const isRoofTooSmall = requiredRoofSqFt > availableRoofSqFt;
  const roofUsagePct = Math.min(100, Math.round((requiredRoofSqFt / Math.max(1, availableRoofSqFt)) * 100));

  const singlePanelPriceWithGst = Math.round(activePanel.wattage * activePanel.ratePerWatt * 1.05);
  const extraMountingPerPanel = 2200;
  const extraTotalCost = extraPanels * (singlePanelPriceWithGst + extraMountingPerPanel);

  const grossSystemCost = systemKw * selectedCity.costPerKw + extraTotalCost;
  const costPerSqFt = Math.round(grossSystemCost / Math.max(1, requiredRoofSqFt));

  const centralSubsidy = effectiveKw > 10 ? 0 : effectiveKw >= 3 ? 78000 : effectiveKw >= 2 ? 60000 : 30000;
  const stateBonus = effectiveKw >= 3 && effectiveKw <= 10 ? selectedCity.stateBonus : effectiveKw <= 10 ? Math.round((selectedCity.stateBonus / 3) * effectiveKw) : 0;
  const totalSubsidy = centralSubsidy + stateBonus;
  const netSystemCost = Math.max(0, grossSystemCost - totalSubsidy);

  const downPayment = Math.round(netSystemCost * 0.1);
  const principal = Math.max(0, netSystemCost - downPayment);
  const monthlyRate = 0.085 / 12;
  const tenureMonths = 84;
  const monthlyEmi = Math.round(
    principal > 0
      ? (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
          (Math.pow(1 + monthlyRate, tenureMonths) - 1)
      : 0
  );

  const tiltDiff = Math.abs(tiltDeg - selectedCity.latitude);
  const tiltEfficiency = Math.max(0.76, 1 - tiltDiff * 0.0045);
  const azimuthDiff = Math.abs(azimuthDeg - 180);
  const azimuthEfficiency = Math.max(0.72, 1 - azimuthDiff * 0.0028);

  const dayNorm = (sunHour - 6) / 12;
  const sunElevationFactor = Math.max(0, Math.sin(dayNorm * Math.PI));
  const shadingLossPct = sunElevationFactor < 0.35 ? Math.round((0.35 - sunElevationFactor) * 48) : 2;
  const liveOutputKw = Number(
    (effectiveKw * sunElevationFactor * tiltEfficiency * azimuthEfficiency * (1 - shadingLossPct / 100)).toFixed(2)
  );

  const performanceRatio = 0.81 * tiltEfficiency * azimuthEfficiency;
  const estMonthlyUnits = Math.round(effectiveKw * selectedCity.peakSunHours * 30 * performanceRatio);
  const selfUseUnits = Math.round(estMonthlyUnits * 0.45);
  const exportUnits = Math.max(0, estMonthlyUnits - selfUseUnits);
  const estBillUnits = Math.round(monthlyBill / Math.max(1, selectedCity.tariff));
  const nightImportUnits = Math.max(0, estBillUnits - selfUseUnits);

  const estMonthlySavings = Math.min(monthlyBill, Math.round(estMonthlyUnits * selectedCity.tariff));
  const estAnnualSavings = estMonthlySavings * 12;
  const paybackYears = estAnnualSavings > 0 ? (netSystemCost / estAnnualSavings).toFixed(1) : "—";
  const twentyFiveYearProfit = Math.max(0, estAnnualSavings * 25 - netSystemCost);

  const roiYears = [1, 3, 5, 10, 15, 20, 25];
  const maxRoiVal = Math.max(netSystemCost, estAnnualSavings * 25, 1);

  const stateRef = useRef({ totalPanelCount, sunHour, tiltDeg, azimuthDeg, roofType, floors, roofWidthFt, roofLengthFt });
  useEffect(() => {
    stateRef.current = { totalPanelCount, sunHour, tiltDeg, azimuthDeg, roofType, floors, roofWidthFt, roofLengthFt };
  }, [totalPanelCount, sunHour, tiltDeg, azimuthDeg, roofType, floors, roofWidthFt, roofLengthFt]);

  const handleSelectCity = (city: IndianCapital) => {
    setSelectedCity(city);
    setTiltDeg(Math.round(city.latitude));
    setCitySearch("");
    setShowDropdown(false);
  };

  const handleWhatsAppShare = () => {
    const cityLabel = lang === "hi" ? `${selectedCity.nameHi} (${selectedCity.stateHi})` : `${selectedCity.name} (${selectedCity.state})`;
    const msg =
      lang === "hi"
        ? `☀️ *3D सोलर रूफटॉप अनुमान*\n📍 शहर: ${cityLabel}\n🏢 मंजिलें: ${floors}\n📐 छत आकार: ${roofWidthFt}×${roofLengthFt} ft (${availableRoofSqFt} sq.ft)\n⚡ क्षमता: ${effectiveKw} kW (${totalPanelCount} × ${activePanel.wattage}W)\n💰 कुल कीमत: ${formatINR(grossSystemCost)}\n🎁 सब्सिडी: ${formatINR(totalSubsidy)}\n✅ सब्सिडी के बाद लागत: ${formatINR(netSystemCost)}\n📉 मासिक बचत: ${formatINR(estMonthlySavings)}\n⏱️ लागत वसूली: ${paybackYears} साल`
        : `☀️ *3D Rooftop Solar Estimate*\n📍 City: ${cityLabel}\n🏢 Floors: ${floors}\n📐 Roof Size: ${roofWidthFt}×${roofLengthFt} ft (${availableRoofSqFt} sq.ft)\n⚡ Capacity: ${effectiveKw} kW (${totalPanelCount} × ${activePanel.wattage}W)\n💰 Gross Cost: ${formatINR(grossSystemCost)}\n🎁 Subsidy: ${formatINR(totalSubsidy)}\n✅ Net Cost: ${formatINR(netSystemCost)}\n📉 Monthly Savings: ${formatINR(estMonthlySavings)}\n⏱️ Payback: ${paybackYears} Years`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    if (useLiteMode || !mountRef.current) return;
    const container = mountRef.current;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 440;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x38bdf8);
    scene.fog = new THREE.FogExp2(0x7dd3fc, 0.011);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 160);
    camera.position.set(14.5, 11.2, 16.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.minDistance = 8;
    controls.maxDistance = 42;
    controls.target.set(0, 3.6, 0);

    camControlRef.current = {
      setView: (mode) => {
        const f = stateRef.current.floors;
        const scaleW = stateRef.current.roofWidthFt / 32;
        const topY = 0.35 + f * 3.1;
        const distMult = Math.max(1, scaleW * 0.9);
        if (mode === "top") {
          camera.position.set(0, topY + 15 * distMult, 2.2);
          controls.target.set(0, topY, 0);
        } else if (mode === "south") {
          camera.position.set(0, topY * 0.75 + 2.5, (17 + f * 2) * distMult);
          controls.target.set(0, topY * 0.55, 0);
        } else {
          camera.position.set((13.5 + f * 1.4) * distMult, topY * 0.8 + 5.5, (15.5 + f * 1.8) * distMult);
          controls.target.set(0, topY * 0.5, 0);
        }
        controls.update();
      },
    };

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x365314, 0.8));

    const sunLight = new THREE.DirectionalLight(0xfffbeb, 3.1);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 65;
    sunLight.shadow.camera.left = -20;
    sunLight.shadow.camera.right = 20;
    sunLight.shadow.camera.top = 20;
    sunLight.shadow.camera.bottom = -20;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    const sunOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.95, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0xfef08a })
    );
    scene.add(sunOrb);

    const lawn = new THREE.Mesh(
      new THREE.PlaneGeometry(120, 120),
      new THREE.MeshStandardMaterial({ color: 0x3f6212, roughness: 0.92 })
    );
    lawn.rotation.x = -Math.PI / 2;
    lawn.receiveShadow = true;
    scene.add(lawn);

    const patio = new THREE.Mesh(
      new THREE.BoxGeometry(13.5, 0.14, 11.2),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.85 })
    );
    patio.position.y = 0.07;
    patio.receiveShadow = true;
    scene.add(patio);

    const compassRing = new THREE.Mesh(
      new THREE.RingGeometry(8.8, 9.0, 64),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.48, side: THREE.DoubleSide })
    );
    compassRing.rotation.x = -Math.PI / 2;
    compassRing.position.y = 0.09;
    scene.add(compassRing);

    const addTree = (tx: number, tz: number, scale: number) => {
      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18 * scale, 0.28 * scale, 2.0 * scale, 10),
        new THREE.MeshStandardMaterial({ color: 0x573319, roughness: 0.9 })
      );
      trunk.position.y = 1.0 * scale;
      trunk.castShadow = true;
      const foliage = new THREE.Mesh(
        new THREE.DodecahedronGeometry(1.45 * scale, 1),
        new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.8 })
      );
      foliage.position.y = 2.6 * scale;
      foliage.castShadow = true;
      foliage.receiveShadow = true;
      tree.add(trunk, foliage);
      tree.position.set(tx, 0, tz);
      scene.add(tree);
    };
    addTree(-10.8, -6.5, 1.25);
    addTree(11.2, -7.0, 1.35);
    addTree(-11.4, 6.4, 1.0);

    const houseRoot = new THREE.Group();
    const buildingScaleGroup = new THREE.Group();
    const stuccoTex = createStuccoTexture();
    const wallMat = new THREE.MeshStandardMaterial({ map: stuccoTex, roughness: 0.8 });
    const slabMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.78 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55 });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      emissive: 0xfef3c7,
      emissiveIntensity: 0.35,
      roughness: 0.14,
      metalness: 0.85,
    });
    const balconyGlassMat = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.38,
      roughness: 0.1,
      metalness: 0.6,
    });

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.38, 6.4), slabMat);
    plinth.position.y = 0.19;
    plinth.receiveShadow = true;
    plinth.castShadow = true;
    buildingScaleGroup.add(plinth);

    const floorGroups: THREE.Group[] = [];
    const floorHeight = 3.1;

    for (let f = 0; f < 3; f++) {
      const fg = new THREE.Group();
      const baseY = 0.38 + f * floorHeight;

      const walls = new THREE.Mesh(new THREE.BoxGeometry(8.4, floorHeight, 6.0), wallMat);
      walls.position.y = baseY + floorHeight / 2;
      walls.castShadow = true;
      walls.receiveShadow = true;
      fg.add(walls);

      const slab = new THREE.Mesh(new THREE.BoxGeometry(8.9, 0.24, 6.5), slabMat);
      slab.position.y = baseY + floorHeight;
      slab.castShadow = true;
      slab.receiveShadow = true;
      fg.add(slab);

      const accent = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, floorHeight - 0.15, 0.12),
        new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.6 })
      );
      accent.position.set(1.2, baseY + floorHeight / 2, 3.04);
      fg.add(accent);

      const winPositions =
        f === 0
          ? [[-2.5, 1.55, 3.03], [2.5, 1.55, 3.03], [-2.5, 1.55, -3.03], [2.5, 1.55, -3.03]]
          : [[-2.5, 1.5, 3.03], [0, 1.5, 3.03], [2.5, 1.5, 3.03], [-2.5, 1.5, -3.03], [2.5, 1.5, -3.03]];

      for (const [wx, wy, wz] of winPositions) {
        const frame = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.28, 0.12), trimMat);
        frame.position.set(wx, baseY + wy, wz);
        const glass = new THREE.Mesh(new THREE.BoxGeometry(1.38, 1.12, 0.14), glassMat);
        glass.position.set(wx, baseY + wy, wz);
        const sill = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.12, 0.32), slabMat);
        sill.position.set(wx, baseY + wy - 0.68, wz + (wz > 0 ? 0.08 : -0.08));
        fg.add(frame, glass, sill);
      }

      if (f === 0) {
        const door = new THREE.Mesh(
          new THREE.BoxGeometry(1.25, 2.25, 0.14),
          new THREE.MeshStandardMaterial({ color: 0x713f12, roughness: 0.5 })
        );
        door.position.set(0, baseY + 1.12, 3.03);
        const canopy = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.14, 1.1), slabMat);
        canopy.position.set(0, baseY + 2.45, 3.5);
        canopy.castShadow = true;
        fg.add(door, canopy);
      } else {
        const balSlab = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.16, 1.2), slabMat);
        balSlab.position.set(0, baseY + 0.08, 3.6);
        balSlab.castShadow = true;
        balSlab.receiveShadow = true;
        const balGlass = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.85, 0.06), balconyGlassMat);
        balGlass.position.set(0, baseY + 0.58, 4.16);
        const railTop = new THREE.Mesh(new THREE.BoxGeometry(3.56, 0.07, 0.1), trimMat);
        railTop.position.set(0, baseY + 1.02, 4.16);
        fg.add(balSlab, balGlass, railTop);
      }

      buildingScaleGroup.add(fg);
      floorGroups.push(fg);
    }

    const roofGroup = new THREE.Group();
    const roofDeck = new THREE.Mesh(
      new THREE.BoxGeometry(9.2, 0.24, 6.8),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.72 })
    );
    roofDeck.castShadow = true;
    roofDeck.receiveShadow = true;
    roofGroup.add(roofDeck);

    const parapetGroup = new THREE.Group();
    const pMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.85 });
    const pFront = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.65, 0.2), pMat);
    pFront.position.set(0, 0.42, 3.3);
    const pBack = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.65, 0.2), pMat);
    pBack.position.set(0, 0.42, -3.3);
    const pLeft = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.65, 6.6), pMat);
    pLeft.position.set(-4.5, 0.42, 0);
    const pRight = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.65, 6.6), pMat);
    pRight.position.set(4.5, 0.42, 0);
    parapetGroup.add(pFront, pBack, pLeft, pRight);
    roofGroup.add(parapetGroup);

    const tank = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.55, 1.1, 16),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 })
    );
    tank.position.set(-3.6, 0.75, -2.4);
    tank.castShadow = true;
    roofGroup.add(tank);

    buildingScaleGroup.add(roofGroup);
    houseRoot.add(buildingScaleGroup);

    const panelsContainer = new THREE.Group();
    const panelTex = createSolarPanelTexture();
    const panelGeo = new THREE.BoxGeometry(0.98, 0.06, 1.28);
    const panelMat = new THREE.MeshStandardMaterial({ map: panelTex, roughness: 0.18, metalness: 0.65 });

    const panelMeshes: THREE.Mesh[] = [];
    for (let i = 0; i < 32; i++) {
      const panel = new THREE.Mesh(panelGeo, panelMat);
      panel.castShadow = true;
      panel.receiveShadow = true;
      panelsContainer.add(panel);
      panelMeshes.push(panel);
    }
    houseRoot.add(panelsContainer);

    scene.add(houseRoot);

    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      controls.update();

      const {
        totalPanelCount: count,
        sunHour: hour,
        tiltDeg: tilt,
        azimuthDeg: az,
        roofType: rType,
        floors: fCount,
        roofWidthFt: rW,
        roofLengthFt: rL,
      } = stateRef.current;

      const sx = rW / 32;
      const sz = rL / 24;
      buildingScaleGroup.scale.set(sx, 1, sz);
      patio.scale.set(Math.max(1, sx * 0.95), 1, Math.max(1, sz * 0.95));

      floorGroups.forEach((fg, idx) => { fg.visible = idx < fCount; });
      const roofY = 0.38 + fCount * floorHeight + 0.12;
      roofGroup.position.y = roofY;
      panelsContainer.position.y = roofY;

      const usableW = 8.0 * sx;
      const usableL = 5.6 * sz;
      const cols = Math.max(2, Math.min(10, Math.floor(usableW / 1.08)));
      const rows = Math.max(1, Math.ceil(count / cols));
      const spacingX = 1.06;
      const spacingZ = Math.min(1.42, usableL / Math.max(1, rows));
      const startX = -((Math.min(count, cols) - 1) * spacingX) / 2;
      const startZ = -((rows - 1) * spacingZ) / 2;

      panelMeshes.forEach((m, i) => {
        m.visible = i < count;
        if (i < count) {
          const r = Math.floor(i / cols);
          const c = i % cols;
          m.position.set(startX + c * spacingX, 0.34, startZ + r * spacingZ);
        }
      });

      if (rType === "flat") {
        parapetGroup.visible = true;
        tank.visible = true;
        roofGroup.rotation.x = 0;
        panelsContainer.rotation.x = 0;
        panelMeshes.forEach((m) => { m.rotation.x = THREE.MathUtils.degToRad(tilt * 0.45); });
        (roofDeck.material as THREE.MeshStandardMaterial).color.setHex(0x475569);
      } else {
        parapetGroup.visible = false;
        tank.visible = false;
        const slopeRad = THREE.MathUtils.degToRad(tilt * 0.55);
        roofGroup.rotation.x = slopeRad;
        panelsContainer.rotation.x = slopeRad;
        panelMeshes.forEach((m) => { m.rotation.x = 0; });
        (roofDeck.material as THREE.MeshStandardMaterial).color.setHex(0x1e3a8a);
      }

      houseRoot.rotation.y = THREE.MathUtils.degToRad(az - 180);

      const norm = (hour - 6) / 12;
      const angle = Math.PI * (1 - norm);
      const dist = 24;
      const sxSun = Math.cos(angle) * dist;
      const sySun = Math.max(2.0, Math.sin(angle) * dist);
      const szSun = 9.5 * Math.sin(norm * Math.PI);

      sunLight.position.set(sxSun, sySun, szSun);
      sunOrb.position.set(sxSun, sySun, szSun);

      const elevation = Math.sin(norm * Math.PI);
      const skyColor = new THREE.Color().setHSL(0.56 - (1 - elevation) * 0.48, 0.72, 0.18 + elevation * 0.42);
      scene.background = skyColor;
      (scene.fog as THREE.FogExp2).color.copy(skyColor);
      sunLight.intensity = 1.15 + elevation * 2.25;

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      controls.dispose();
      renderer.dispose();
      panelTex.dispose();
      stuccoTex.dispose();
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
    };
  }, [useLiteMode]);

  const displayCityName = lang === "hi" ? `${selectedCity.nameHi} (${selectedCity.stateHi})` : `${selectedCity.name} (${selectedCity.state})`;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#060913", color: "#f8fafc", overflowX: "hidden" }}>
      {/* Print Header */}
      <div className="print-only" style={{ padding: "16px 20px", borderBottom: "2px solid #0f172a", marginBottom: "12px" }}>
        <h2 style={{ margin: 0, fontSize: "20px" }}>{t.brand}</h2>
        <div style={{ fontSize: "12px", color: "#475569" }}>{new Date().toLocaleDateString("en-IN")} · {displayCityName} · {floors}{t.floorSuffix} · {roofWidthFt}×{roofLengthFt} ft</div>
      </div>

      {/* Professional Sticky Header */}
      <header className="no-print" style={{ position: "sticky", top: 0, zIndex: 50, backgroundColor: "rgba(6,9,19,0.94)", backdropFilter: "blur(14px)", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "10px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "8px", textDecoration: "none", color: "#fff", flexShrink: 0 }}>
            <div style={{ width: "32px", height: "32px", borderRadius: "9px", background: "linear-gradient(135deg, #f59e0b, #fbbf24)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Sun size={18} color="#060913" strokeWidth={2.5} />
            </div>
            <span style={{ fontWeight: 800, fontSize: "15px", letterSpacing: "-0.02em" }}>{t.brand}</span>
          </Link>

          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <button onClick={toggleLang} style={langBtnStyle} aria-label="Toggle language">
              <Languages size={14} /> <span>{lang === "en" ? "हिंदी" : "EN"}</span>
            </button>
            <button onClick={handleWhatsAppShare} style={waBtnStyle} aria-label="Share on WhatsApp">
              <Share2 size={14} /> <span className="hide-xs">{t.whatsappBtn}</span>
            </button>
            <button onClick={() => window.print()} style={pdfBtnStyle} aria-label="Download PDF">
              <Download size={14} /> <span className="hide-xs">{t.pdfBtn}</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "36px", height: "36px", borderRadius: "9px", border: "1px solid rgba(255,255,255,0.16)", backgroundColor: "rgba(255,255,255,0.06)", color: "#fff", cursor: "pointer" }}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Scrollable Section Jump Bar */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", backgroundColor: "rgba(11,17,32,0.9)" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "6px 12px", display: "flex", alignItems: "center", gap: "6px", overflowX: "auto", WebkitOverflowScrolling: "touch", scrollbarWidth: "none" }}>
            <button onClick={() => scrollToSection("sec-3d")} style={sectionPillStyle}>{t.sec3d}</button>
            <button onClick={() => scrollToSection("sec-panels")} style={sectionPillStyle}>{t.secPanels}</button>
            <button onClick={() => scrollToSection("sec-calc")} style={sectionPillStyle}>{t.secCalc}</button>
            <button onClick={() => scrollToSection("sec-roi")} style={sectionPillStyle}>{t.secRoi}</button>
            <button onClick={() => scrollToSection("sec-subsidy")} style={sectionPillStyle}>{t.secSubsidy}</button>
          </div>
        </div>

        {/* Mobile/Desktop Navigation Drawer (Fixed: no synchronous unmount on tap) */}
        {mobileMenuOpen && (
          <div style={{ backgroundColor: "#0b1120", borderTop: "1px solid rgba(255,255,255,0.1)", padding: "12px 16px" }}>
            <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(125px, 1fr))", gap: "8px" }}>
              <Link href="/guide" style={drawerLinkStyle}><BookOpen size={14} /> {t.navGuide}</Link>
              <Link href="/about" style={drawerLinkStyle}><Info size={14} /> {t.navAbout}</Link>
              <Link href="/methodology" style={drawerLinkStyle}><Calculator size={14} /> {t.navMethod}</Link>
              <Link href="/privacy" style={drawerLinkStyle}><Shield size={14} /> {t.navPrivacy}</Link>
              <Link href="/contact" style={drawerLinkStyle}><Mail size={14} /> {t.navContact}</Link>
            </div>
          </div>
        )}
      </header>

      {/* City Selector Strip + Accessible 2D/3D Toggle */}
      <div className="no-print" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "10px", padding: "10px 14px", backgroundColor: "#0b1120", borderBottom: "1px solid rgba(255,255,255,0.08)", position: "relative", zIndex: 40 }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", fontSize: "12px", fontWeight: 600, color: "#cbd5e1" }}>
          <MapPin size={14} color="#38bdf8" /> {t.selectCity} <strong style={{ color: "#fff" }}>{displayCityName}</strong>
        </span>
        <div style={{ position: "relative", width: "100%", maxWidth: "280px" }}>
          <Search size={14} color="#94a3b8" style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)" }} />
          <input
            type="text"
            value={citySearch}
            onFocus={() => setShowDropdown(true)}
            onBlur={() => setTimeout(() => setShowDropdown(false), 180)}
            onChange={(e) => { setCitySearch(e.target.value); setShowDropdown(true); }}
            placeholder={t.searchPlaceholder}
            style={{ width: "100%", backgroundColor: "#0f172a", color: "#f8fafc", border: "1px solid rgba(56,189,248,0.45)", borderRadius: "9px", padding: "8px 10px 8px 32px", fontSize: "13px", outline: "none" }}
          />
          {showDropdown && (
            <div style={{ position: "absolute", top: "100%", left: 0, right: 0, marginTop: "4px", maxHeight: "240px", overflowY: "auto", backgroundColor: "#0f172a", border: "1px solid rgba(56,189,248,0.35)", borderRadius: "10px", boxShadow: "0 12px 30px rgba(0,0,0,0.65)", zIndex: 60 }}>
              {filteredCapitals.length === 0 ? (
                <div style={{ padding: "10px 14px", fontSize: "12px", color: "#94a3b8" }}>{t.noCityFound}</div>
              ) : (
                filteredCapitals.map((c) => (
                  <button key={c.name} type="button" onMouseDown={() => handleSelectCity(c)} style={{ width: "100%", textAlign: "left", padding: "10px 12px", background: c.name === selectedCity.name ? "rgba(56,189,248,0.18)" : "transparent", color: "#f8fafc", border: "none", borderBottom: "1px solid rgba(255,255,255,0.05)", fontSize: "13px", cursor: "pointer", display: "flex", justifyContent: "space-between", gap: "8px" }}>
                    <span>{lang === "hi" ? `${c.nameHi} — ${c.stateHi}` : `${c.name} — ${c.state}`}</span>
                    <span style={{ color: "#38bdf8", fontFamily: "monospace", fontSize: "12px", flexShrink: 0 }}>₹{(c.costPerKw / 1000).toFixed(0)}k/kW</span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
        <button onClick={() => setUseLiteMode((v) => !v)} style={{ display: "inline-flex", alignItems: "center", gap: "5px", borderRadius: "9px", border: "1px solid rgba(255,255,255,0.2)", backgroundColor: "rgba(255,255,255,0.07)", color: "#e2e8f0", padding: "7px 11px", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>
          <Eye size={13} /> {useLiteMode ? t.full3dBtn : t.liteModeBtn}
        </button>
      </div>

      {/* 3D Viewport Section OR Accessible 2D Lite View */}
      <section id="sec-3d" className="no-print" style={{ position: "relative", width: "100%", minHeight: useLiteMode ? "auto" : "clamp(360px, 56vh, 520px)", height: useLiteMode ? "auto" : "clamp(360px, 56vh, 520px)", borderBottom: "1px solid rgba(255,255,255,0.1)", scrollMarginTop: "110px", backgroundColor: "#090f1d" }}>
        {useLiteMode ? (
          <div role="region" aria-label="Accessible solar roof summary" style={{ maxWidth: "820px", margin: "0 auto", padding: "22px 16px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "12px", marginBottom: "14px" }}>
              <div style={liteCardStyle}><div style={liteLabelStyle}>{t.liveOutput}</div><div style={{ fontSize: "20px", fontWeight: 800, color: "#fde047" }}>{liveOutputKw} kW</div></div>
              <div style={liteCardStyle}><div style={liteLabelStyle}>{t.arraySize}</div><div style={{ fontSize: "20px", fontWeight: 800, color: "#38bdf8" }}>{totalPanelCount} × {activePanel.wattage}W</div></div>
              <div style={liteCardStyle}><div style={liteLabelStyle}>{t.roofArea}</div><div style={{ fontSize: "18px", fontWeight: 800, color: "#fff" }}>{roofWidthFt}×{roofLengthFt} ft</div></div>
              <div style={liteCardStyle}><div style={liteLabelStyle}>{t.roofUsed}</div><div style={{ fontSize: "18px", fontWeight: 800, color: isRoofTooSmall ? "#f87171" : "#34d399" }}>{roofUsagePct}%</div></div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center", justifyContent: "space-between", fontSize: "13px", color: "#cbd5e1" }}>
              <span>{t.floorsLabel} <strong>{floors}{t.floorSuffix}</strong> · {roofType === "flat" ? t.roofFlat : t.roofSloped}</span>
              <div style={{ display: "flex", gap: "6px" }}>
                {([1, 2, 3] as const).map((f) => (
                  <button key={f} onClick={() => setFloors(f)} style={{ padding: "5px 10px", borderRadius: "6px", border: "none", backgroundColor: floors === f ? "#fbbf24" : "rgba(255,255,255,0.1)", color: floors === f ? "#000" : "#fff", fontWeight: 700, cursor: "pointer" }}>{f}{t.floorSuffix}</button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <>
            <div ref={mountRef} style={{ width: "100%", height: "100%", cursor: "grab", touchAction: "none" }} />

            <div style={{ position: "absolute", top: "10px", left: "10px", display: "grid", gridTemplateColumns: "repeat(2, auto)", gap: "6px 12px", backgroundColor: "rgba(9,13,26,0.82)", border: "1px solid rgba(255,255,255,0.14)", borderRadius: "10px", padding: "8px 10px", backdropFilter: "blur(10px)", pointerEvents: "none" }}>
              <div><div style={{ fontSize: "9px", color: "#94a3b8", textTransform: "uppercase" }}>{t.liveOutput}</div><div style={{ fontSize: "13px", fontWeight: 700, fontFamily: "monospace", color: "#fde047" }}>{liveOutputKw} kW</div></div>
              <div><div style={{ fontSize: "9px", color: "#94a3b8", textTransform: "uppercase" }}>{t.arraySize}</div><div style={{ fontSize: "13px", fontWeight: 700, fontFamily: "monospace", color: "#38bdf8" }}>{totalPanelCount}</div></div>
              <div><div style={{ fontSize: "9px", color: "#94a3b8", textTransform: "uppercase" }}>{t.roofArea}</div><div style={{ fontSize: "11px", fontWeight: 600, fontFamily: "monospace", color: "#e2e8f0" }}>{availableRoofSqFt} ft²</div></div>
              <div><div style={{ fontSize: "9px", color: "#94a3b8", textTransform: "uppercase" }}>{t.roofUsed}</div><div style={{ fontSize: "11px", fontWeight: 700, fontFamily: "monospace", color: isRoofTooSmall ? "#f87171" : "#34d399" }}>{roofUsagePct}%</div></div>
            </div>

            <div style={{ position: "absolute", top: "10px", right: "10px", display: "flex", flexDirection: "column", gap: "5px", alignItems: "flex-end" }}>
              <div style={{ display: "flex", gap: "3px", backgroundColor: "rgba(9,13,26,0.82)", padding: "3px", borderRadius: "9px", border: "1px solid rgba(255,255,255,0.14)" }}>
                <button onClick={() => camControlRef.current?.setView("top")} style={hudBtnStyle}><Camera size={11} /> {t.camTop}</button>
                <button onClick={() => camControlRef.current?.setView("south")} style={hudBtnStyle}>{t.camSouth}</button>
                <button onClick={() => camControlRef.current?.setView("reset")} style={hudBtnStyle}>{t.camReset}</button>
              </div>
              <div style={{ display: "flex", gap: "3px", backgroundColor: "rgba(9,13,26,0.82)", padding: "3px", borderRadius: "9px", border: "1px solid rgba(255,255,255,0.14)" }}>
                <button onClick={() => setRoofType("flat")} style={{ ...hudBtnStyle, backgroundColor: roofType === "flat" ? "rgba(56,189,248,0.28)" : "transparent" }}><Home size={11} /> {t.roofFlat}</button>
                <button onClick={() => setRoofType("sloped")} style={{ ...hudBtnStyle, backgroundColor: roofType === "sloped" ? "rgba(56,189,248,0.28)" : "transparent" }}>{t.roofSloped}</button>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "3px", backgroundColor: "rgba(9,13,26,0.82)", padding: "3px 6px", borderRadius: "9px", border: "1px solid rgba(255,255,255,0.14)" }}>
                <Layers size={11} color="#fbbf24" />
                {([1, 2, 3] as const).map((f) => (
                  <button key={f} onClick={() => setFloors(f)} style={{ ...hudBtnStyle, backgroundColor: floors === f ? "#fbbf24" : "rgba(255,255,255,0.08)", color: floors === f ? "#000" : "#f8fafc", fontWeight: 700, padding: "4px 7px" }}>
                    {f}{t.floorSuffix}
                  </button>
                ))}
              </div>
            </div>

            {isRoofTooSmall && (
              <div style={{ position: "absolute", bottom: "10px", left: "10px", right: "10px", maxWidth: "520px", margin: "0 auto", backgroundColor: "rgba(127,29,29,0.92)", border: "1px solid #f87171", color: "#fecaca", borderRadius: "10px", padding: "8px 12px", fontSize: "12px", display: "flex", alignItems: "center", gap: "8px", backdropFilter: "blur(8px)" }}>
                <AlertTriangle size={16} color="#f87171" style={{ flexShrink: 0 }} />
                <span>{t.roofWarning} ({requiredRoofSqFt} / {availableRoofSqFt} ft²)</span>
              </div>
            )}
          </>
        )}
      </section>

      {/* Sliders Control Strip */}
      <div className="no-print" style={{ backgroundColor: "#0b1120", borderBottom: "1px solid rgba(255,255,255,0.08)", padding: "14px 16px" }}>
        <div style={{ maxWidth: "1040px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "12px 18px" }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "4px" }}>
              <span style={{ color: "#cbd5e1", display: "inline-flex", alignItems: "center", gap: "4px" }}><Maximize2 size={12} color="#f472b6" /> {t.roofWidth}</span>
              <span style={{ fontFamily: "monospace", color: "#f472b6", fontWeight: 700 }}>{roofWidthFt} ft</span>
            </div>
            <input type="range" min={16} max={60} step={2} value={roofWidthFt} onChange={(e) => setRoofWidthFt(Number(e.target.value))} style={{ width: "100%", accentColor: "#f472b6", cursor: "pointer" }} />
          </div>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "4px" }}>
              <span style={{ color: "#cbd5e1", display: "inline-flex", alignItems: "center", gap: "4px" }}><Maximize2 size={12} color="#fb7185" /> {t.roofLength}</span>
              <span style={{ fontFamily: "monospace", color: "#fb7185", fontWeight: 700 }}>{roofLengthFt} ft</span>
            </div>
            <input type="range" min={12} max={50} step={2} value={roofLengthFt} onChange={(e) => setRoofLengthFt(Number(e.target.value))} style={{ width: "100%", accentColor: "#fb7185", cursor: "pointer" }} />
          </div>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "4px" }}>
              <span style={{ color: "#cbd5e1", display: "inline-flex", alignItems: "center", gap: "4px" }}><Zap size={13} color="#38bdf8" /> {t.capacity}</span>
              <span style={{ fontFamily: "monospace", color: "#38bdf8", fontWeight: 700 }}>{systemKw} kW</span>
            </div>
            <input type="range" min={1} max={10} step={1} value={systemKw} onChange={(e) => setSystemKw(Number(e.target.value))} style={{ width: "100%", accentColor: "#38bdf8", cursor: "pointer" }} />
          </div>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "4px" }}>
              <span style={{ color: "#cbd5e1", display: "inline-flex", alignItems: "center", gap: "4px" }}><Sun size={13} color="#fbbf24" /> {t.timeOfDay}</span>
              <span style={{ fontFamily: "monospace", color: "#fbbf24", fontWeight: 700 }}>{Math.floor(sunHour)}:{sunHour % 1 >= 0.5 ? "30" : "00"}</span>
            </div>
            <input type="range" min={6} max={18} step={0.5} value={sunHour} onChange={(e) => setSunHour(Number(e.target.value))} style={{ width: "100%", accentColor: "#fbbf24", cursor: "pointer" }} />
          </div>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "4px" }}>
              <span style={{ color: "#cbd5e1", display: "inline-flex", alignItems: "center", gap: "4px" }}><Sparkles size={13} color="#a78bfa" /> {t.roofTilt}</span>
              <span style={{ fontFamily: "monospace", color: "#a78bfa", fontWeight: 700 }}>{tiltDeg}°</span>
            </div>
            <input type="range" min={5} max={42} step={1} value={tiltDeg} onChange={(e) => setTiltDeg(Number(e.target.value))} style={{ width: "100%", accentColor: "#a78bfa", cursor: "pointer" }} />
          </div>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "4px" }}>
              <span style={{ color: "#cbd5e1", display: "inline-flex", alignItems: "center", gap: "4px" }}><Compass size={13} color="#34d399" /> {t.azimuth}</span>
              <span style={{ fontFamily: "monospace", color: "#34d399", fontWeight: 700 }}>{azimuthDeg}° S</span>
            </div>
            <input type="range" min={110} max={250} step={5} value={azimuthDeg} onChange={(e) => setAzimuthDeg(Number(e.target.value))} style={{ width: "100%", accentColor: "#34d399", cursor: "pointer" }} />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main style={{ maxWidth: "960px", margin: "0 auto", padding: "26px 14px 48px" }}>
        <div style={{ marginBottom: "18px" }}>
          <h1 style={{ fontSize: "clamp(20px, 4vw, 26px)", fontWeight: 800, margin: 0 }}>{t.reportTitle}</h1>
          <p style={{ fontSize: "13px", color: "#94a3b8", margin: "4px 0 0", lineHeight: 1.5 }}>
            {displayCityName} · {floors}{t.floorSuffix} · {roofWidthFt}×{roofLengthFt} ft ({availableRoofSqFt} sq.ft) · {effectiveKw} kW ({totalPanelCount} × {activePanel.wattage}W) · {t.pricePerSqFt} {formatINR(costPerSqFt)}
          </p>
        </div>

        {/* Extra Panels Section */}
        <section id="sec-panels" className="print-card no-print" style={{ backgroundColor: "rgba(56,189,248,0.06)", border: "1px solid rgba(56,189,248,0.3)", borderRadius: "16px", padding: "18px", marginBottom: "18px", scrollMarginTop: "110px" }}>
          <h2 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 12px", color: "#7dd3fc" }}>{t.extraTitle}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "14px", alignItems: "center" }}>
            <div>
              <label style={{ display: "block", fontSize: "12px", color: "#cbd5e1", marginBottom: "6px" }}>{t.panelType}</label>
              <select value={panelWattage} onChange={(e) => setPanelWattage(Number(e.target.value))} style={{ width: "100%", backgroundColor: "#0f172a", color: "#f8fafc", border: "1px solid rgba(56,189,248,0.5)", borderRadius: "8px", padding: "10px", fontSize: "13px", fontWeight: 600 }}>
                {PANEL_OPTIONS.map((p) => (
                  <option key={p.wattage} value={p.wattage}>{lang === "hi" ? p.labelHi : p.labelEn} — ₹{p.ratePerWatt}/W</option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontSize: "12px", color: "#cbd5e1", marginBottom: "6px" }}>{t.extraCount}</label>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <button type="button" onClick={() => setExtraPanels(Math.max(0, extraPanels - 1))} style={stepBtnStyle}><Minus size={16} /></button>
                <span style={{ fontSize: "18px", fontWeight: 800, fontFamily: "monospace", minWidth: "36px", textAlign: "center" }}>+{extraPanels}</span>
                <button type="button" onClick={() => setExtraPanels(Math.min(12, extraPanels + 1))} style={stepBtnStyle}><Plus size={16} /></button>
              </div>
            </div>
            <div style={{ fontSize: "13px", lineHeight: 1.7 }}>
              <div><span style={{ color: "#94a3b8" }}>{t.extraPanelPrice}:</span> <strong>{formatINR(singlePanelPriceWithGst)}</strong></div>
              <div><span style={{ color: "#94a3b8" }}>{t.extraTotalCost}:</span> <strong style={{ color: "#fde047" }}>{formatINR(extraTotalCost)}</strong></div>
            </div>
          </div>
        </section>

        {/* Bill & Payment Calculator */}
        <section id="sec-calc" className="print-card no-print" style={{ backgroundColor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "18px", marginBottom: "18px", scrollMarginTop: "110px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
            <div>
              <h2 style={{ fontSize: "16px", fontWeight: 700, margin: 0 }}>{t.billHeading}</h2>
              <p style={{ fontSize: "12px", color: "#94a3b8", margin: "2px 0 0" }}>{t.billSub} <strong>{lang === "hi" ? selectedCity.nameHi : selectedCity.name}</strong></p>
            </div>
            <div style={{ fontSize: "20px", fontWeight: 800, fontFamily: "monospace", color: "#34d399" }}>{formatINR(monthlyBill)}/mo</div>
          </div>
          <input type="range" min={1000} max={25000} step={250} value={monthlyBill} onChange={(e) => setMonthlyBill(Number(e.target.value))} style={{ width: "100%", accentColor: "#34d399", cursor: "pointer", marginBottom: "14px" }} />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", padding: "4px", borderRadius: "10px", backgroundColor: "#0f172a", border: "1px solid rgba(255,255,255,0.12)", width: "fit-content" }}>
            <button onClick={() => setPaymentMode("cash")} style={{ ...hudBtnStyle, padding: "8px 14px", fontSize: "12px", backgroundColor: paymentMode === "cash" ? "#38bdf8" : "transparent", color: paymentMode === "cash" ? "#000" : "#cbd5e1", fontWeight: 700 }}>{t.payCash}</button>
            <button onClick={() => setPaymentMode("loan")} style={{ ...hudBtnStyle, padding: "8px 14px", fontSize: "12px", backgroundColor: paymentMode === "loan" ? "#38bdf8" : "transparent", color: paymentMode === "loan" ? "#000" : "#cbd5e1", fontWeight: 700 }}><CreditCard size={13} /> {t.payLoan}</button>
          </div>
          {paymentMode === "loan" && (
            <div style={{ marginTop: "12px", padding: "14px", borderRadius: "12px", backgroundColor: "rgba(56,189,248,0.08)", border: "1px solid rgba(56,189,248,0.28)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "12px", fontSize: "13px" }}>
              <div><div style={{ color: "#94a3b8", fontSize: "11px" }}>{t.emiTitle}</div><div style={{ fontSize: "18px", fontWeight: 800, color: "#fff", fontFamily: "monospace" }}>{formatINR(monthlyEmi)}/mo</div></div>
              <div><div style={{ color: "#94a3b8", fontSize: "11px" }}>{t.downPayment}</div><div style={{ fontSize: "16px", fontWeight: 700, color: "#fde047", fontFamily: "monospace" }}>{formatINR(downPayment)}</div></div>
              <div><div style={{ color: "#94a3b8", fontSize: "11px" }}>{t.netMonthlyBenefit}</div><div style={{ fontSize: "16px", fontWeight: 700, color: estMonthlySavings >= monthlyEmi ? "#34d399" : "#fb923c", fontFamily: "monospace" }}>{formatINR(estMonthlySavings - monthlyEmi)}/mo</div></div>
            </div>
          )}
        </section>

        {/* KPI Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "12px", marginBottom: "18px" }}>
          <div className="print-card" style={{ padding: "16px", borderRadius: "14px", backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.14)" }}>
            <div style={{ fontSize: "10px", color: "#cbd5e1", textTransform: "uppercase", fontWeight: 600 }}>{t.totalPriceLabel}</div>
            <div style={{ fontSize: "20px", fontWeight: 800, fontFamily: "monospace", marginTop: "6px" }}>{formatINR(grossSystemCost)}</div>
            <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "4px" }}>{formatINR(selectedCity.costPerKw)}/kW</div>
          </div>
          <div className="print-card" style={{ padding: "16px", borderRadius: "14px", backgroundColor: "rgba(56,189,248,0.08)", border: "1px solid rgba(56,189,248,0.3)" }}>
            <div style={{ fontSize: "10px", color: "#7dd3fc", textTransform: "uppercase", fontWeight: 600 }}>{t.netCost}</div>
            <div style={{ fontSize: "20px", fontWeight: 800, fontFamily: "monospace", marginTop: "6px" }}>{formatINR(netSystemCost)}</div>
            <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "4px" }}>{t.includes} {formatINR(totalSubsidy)}</div>
          </div>
          <div className="print-card" style={{ padding: "16px", borderRadius: "14px", backgroundColor: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.3)" }}>
            <div style={{ fontSize: "10px", color: "#6ee7b7", textTransform: "uppercase", fontWeight: 600 }}>{t.monthlySave}</div>
            <div style={{ fontSize: "20px", fontWeight: 800, fontFamily: "monospace", marginTop: "6px" }}>{formatINR(estMonthlySavings)}</div>
            <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "4px" }}>~{estMonthlyUnits} {t.unitsMo}</div>
          </div>
          <div className="print-card" style={{ padding: "16px", borderRadius: "14px", backgroundColor: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.3)" }}>
            <div style={{ fontSize: "10px", color: "#fcd34d", textTransform: "uppercase", fontWeight: 600 }}>{t.payback}</div>
            <div style={{ fontSize: "20px", fontWeight: 800, fontFamily: "monospace", marginTop: "6px" }}>{paybackYears} {t.years}</div>
            <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "4px" }}>{t.profit25} {formatINR(twentyFiveYearProfit)}</div>
          </div>
        </div>

        {/* Net Metering */}
        <div className="print-card" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: "12px", padding: "16px", borderRadius: "14px", backgroundColor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.1)", marginBottom: "18px" }}>
          <div style={{ gridColumn: "1 / -1", fontSize: "14px", fontWeight: 700, color: "#e2e8f0" }}>{t.netMeterTitle}</div>
          <div><div style={{ fontSize: "11px", color: "#94a3b8" }}>{t.selfUse}</div><div style={{ fontSize: "16px", fontWeight: 700, fontFamily: "monospace", color: "#34d399" }}>{selfUseUnits} {t.unitsMo}</div></div>
          <div><div style={{ fontSize: "11px", color: "#94a3b8" }}>{t.gridExport}</div><div style={{ fontSize: "16px", fontWeight: 700, fontFamily: "monospace", color: "#38bdf8" }}>{exportUnits} {t.unitsMo}</div></div>
          <div><div style={{ fontSize: "11px", color: "#94a3b8" }}>{t.nightImport}</div><div style={{ fontSize: "16px", fontWeight: 700, fontFamily: "monospace", color: "#fbbf24" }}>{nightImportUnits} {t.unitsMo}</div></div>
        </div>

        {/* ROI Chart */}
        <section id="sec-roi" className="print-card" style={{ padding: "18px", borderRadius: "16px", backgroundColor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.1)", marginBottom: "18px", scrollMarginTop: "110px" }}>
          <h3 style={{ margin: "0 0 4px", fontSize: "16px" }}>{t.roiChartTitle}</h3>
          <p style={{ margin: "0 0 14px", fontSize: "12px", color: "#94a3b8" }}>{t.roiChartSub} <strong>{paybackYears}</strong></p>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {roiYears.map((yr) => {
              const cumSave = estAnnualSavings * yr;
              const pct = Math.min(100, (cumSave / maxRoiVal) * 100);
              const costPct = Math.min(100, (netSystemCost / maxRoiVal) * 100);
              const profitable = cumSave >= netSystemCost;
              return (
                <div key={yr} style={{ display: "grid", gridTemplateColumns: "46px 1fr 92px", alignItems: "center", gap: "8px", fontSize: "12px" }}>
                  <span style={{ color: "#cbd5e1", fontFamily: "monospace" }}>Yr {yr}</span>
                  <div style={{ position: "relative", height: "14px", backgroundColor: "rgba(255,255,255,0.08)", borderRadius: "999px", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${pct}%`, backgroundColor: profitable ? "#10b981" : "#f59e0b", borderRadius: "999px", transition: "width 0.3s ease" }} />
                    <div style={{ position: "absolute", top: 0, bottom: 0, left: `${costPct}%`, width: "2px", backgroundColor: "#ffffff" }} title="Net Cost" />
                  </div>
                  <span style={{ textAlign: "right", fontFamily: "monospace", color: profitable ? "#34d399" : "#fde047", fontWeight: 700 }}>{formatINR(cumSave)}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Subsidy Info */}
        <section id="sec-subsidy" className="print-card" style={{ display: "flex", alignItems: "flex-start", gap: "12px", padding: "16px", borderRadius: "12px", backgroundColor: "rgba(56,189,248,0.08)", border: "1px solid rgba(56,189,248,0.25)", marginBottom: "20px", scrollMarginTop: "110px" }}>
          <ShieldCheck size={20} color="#38bdf8" style={{ flexShrink: 0, marginTop: "2px" }} />
          <div style={{ fontSize: "13px", lineHeight: 1.6 }}>
            <strong>{displayCityName}:</strong> {lang === "en" ? selectedCity.subsidyNoteEn : selectedCity.subsidyNoteHi}
          </div>
        </section>

        {/* Guide CTA */}
        <div className="no-print" style={{ textAlign: "center", padding: "22px 16px", borderRadius: "14px", backgroundColor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.1)" }}>
          <TrendingUp size={22} color="#34d399" style={{ marginBottom: "8px" }} />
          <h3 style={{ margin: "0 0 6px", fontSize: "16px" }}>{t.ctaTitle}</h3>
          <Link href="/guide" style={{ color: "#38bdf8", fontWeight: 600, fontSize: "14px", textDecoration: "none" }}>{t.ctaLink}</Link>
        </div>
      </main>

      {/* Professional 4-Column Footer */}
      <footer style={{ backgroundColor: "#04070f", borderTop: "1px solid rgba(255,255,255,0.1)", color: "#94a3b8", padding: "40px 18px 28px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "28px", marginBottom: "28px" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#fff", marginBottom: "10px" }}>
                <div style={{ width: "28px", height: "28px", borderRadius: "8px", background: "linear-gradient(135deg, #f59e0b, #fbbf24)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Sun size={16} color="#060913" strokeWidth={2.5} />
                </div>
                <strong style={{ fontSize: "15px" }}>{t.brand}</strong>
              </div>
              <p style={{ fontSize: "12px", lineHeight: 1.6, margin: 0 }}>{t.tagline}</p>
            </div>

            <div>
              <div style={{ color: "#fff", fontSize: "13px", fontWeight: 700, marginBottom: "10px" }}>{t.footerSections}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "12px" }}>
                <button onClick={() => scrollToSection("sec-3d")} style={footerBtnLink}>{t.sec3d}</button>
                <button onClick={() => scrollToSection("sec-panels")} style={footerBtnLink}>{t.secPanels}</button>
                <button onClick={() => scrollToSection("sec-calc")} style={footerBtnLink}>{t.secCalc}</button>
                <button onClick={() => scrollToSection("sec-roi")} style={footerBtnLink}>{t.secRoi}</button>
              </div>
            </div>

            <div>
              <div style={{ color: "#fff", fontSize: "13px", fontWeight: 700, marginBottom: "10px" }}>{t.footerCompany}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "12px" }}>
                <Link href="/guide" style={footerLink}>{t.navGuide}</Link>
                <Link href="/methodology" style={footerLink}>{t.navMethod}</Link>
                <Link href="/about" style={footerLink}>{t.navAbout}</Link>
                <button onClick={() => scrollToSection("sec-subsidy")} style={footerBtnLink}>{t.secSubsidy}</button>
              </div>
            </div>

            <div>
              <div style={{ color: "#fff", fontSize: "13px", fontWeight: 700, marginBottom: "10px" }}>{t.footerLegal}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "12px" }}>
                <Link href="/privacy" style={footerLink}>{t.navPrivacy}</Link>
                <Link href="/contact" style={footerLink}>{t.navContact}</Link>
              </div>
            </div>
          </div>

          <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "18px", fontSize: "11px", lineHeight: 1.6 }}>
            <p style={{ margin: "0 0 10px" }}>{t.disclaimer}</p>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px", color: "#cbd5e1" }}>
              <span>© {new Date().getFullYear()} {t.brand}. All rights reserved.</span>
              <span>Based on PM Surya Ghar Guidelines · Independent Tool</span>
            </div>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @media (max-width: 480px) {
          .hide-xs { display: none; }
        }
      `}</style>
    </div>
  );
}

const liteCardStyle: React.CSSProperties = { backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "12px", padding: "14px" };
const liteLabelStyle: React.CSSProperties = { fontSize: "11px", color: "#94a3b8", textTransform: "uppercase", marginBottom: "4px" };
const sectionPillStyle: React.CSSProperties = { flexShrink: 0, borderRadius: "9999px", border: "1px solid rgba(255,255,255,0.14)", backgroundColor: "rgba(255,255,255,0.05)", color: "#e2e8f0", padding: "6px 12px", fontSize: "12px", fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" };
const drawerLinkStyle: React.CSSProperties = { display: "inline-flex", alignItems: "center", gap: "6px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.12)", backgroundColor: "rgba(255,255,255,0.05)", color: "#f8fafc", padding: "10px 12px", fontSize: "13px", fontWeight: 600, textDecoration: "none" };
const langBtnStyle: React.CSSProperties = { display: "inline-flex", alignItems: "center", gap: "4px", borderRadius: "9px", border: "1px solid rgba(56,189,248,0.45)", backgroundColor: "rgba(56,189,248,0.14)", color: "#7dd3fc", padding: "0 10px", height: "36px", fontSize: "12px", fontWeight: 700, cursor: "pointer" };
const waBtnStyle: React.CSSProperties = { display: "inline-flex", alignItems: "center", gap: "4px", borderRadius: "9px", border: "none", backgroundColor: "#22c55e", color: "#000", padding: "0 11px", height: "36px", fontSize: "12px", fontWeight: 700, cursor: "pointer" };
const pdfBtnStyle: React.CSSProperties = { display: "inline-flex", alignItems: "center", gap: "4px", borderRadius: "9px", border: "none", backgroundColor: "#f59e0b", color: "#000", padding: "0 11px", height: "36px", fontSize: "12px", fontWeight: 700, cursor: "pointer" };
const hudBtnStyle: React.CSSProperties = { display: "inline-flex", alignItems: "center", gap: "4px", borderRadius: "6px", border: "none", backgroundColor: "transparent", color: "#f8fafc", padding: "5px 7px", fontSize: "11px", fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" };
const stepBtnStyle: React.CSSProperties = { display: "inline-flex", alignItems: "center", justifyContent: "center", width: "38px", height: "38px", borderRadius: "9px", border: "1px solid rgba(56,189,248,0.5)", backgroundColor: "rgba(56,189,248,0.15)", color: "#fff", cursor: "pointer" };
const footerLink: React.CSSProperties = { color: "#cbd5e1", textDecoration: "none", width: "fit-content" };
const footerBtnLink: React.CSSProperties = { background: "none", border: "none", color: "#cbd5e1", padding: 0, textAlign: "left", fontSize: "12px", cursor: "pointer", width: "fit-content" };