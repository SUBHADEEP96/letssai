import type { RegionalHubData } from "./regional-hubs-types"

export const EAST_WEST_REGIONAL_HUBS: RegionalHubData[] = [
  {
    slug: "bihar",
    path: "/ai-automation-company-bihar",
    name: "Bihar",
    stateOrRegion: "Bihar, India",
    macroRegion: "East India",
    corridorTag: "PATNA · BORING ROAD · BIHTA · MUZAFFARPUR · GAYA · BHAGALPUR",
    h1: "AI Automation & Transformation Company in Bihar",
    seoTitle: "Best AI Automation & Transformation Company in Bihar | LetssAI",
    seoDescription:
      "LetssAI is the AI automation & transformation partner for Bihar businesses in Patna, Muzaffarpur, Gaya & Bhagalpur—Hindi & English Voice AI, WhatsApp agents, TallyPrime & CRM workflows.",
    localizedMeta: {
      hi: {
        title: "बिहार में सर्वश्रेष्ठ AI ऑटोमेशन और ट्रांसफॉर्मेशन कंपनी | LetssAI",
        description:
          "पटना, मुजफ्फरपुर, गया और भागलपुर के व्यवसायों के लिए हिंदी व अंग्रेज़ी वॉइस AI, व्हाट्सऐप एजेंट, TallyPrime और CRM ऑटोमेशन — 21 दिनों में लाइव।",
      },
      de: {
        title: "AI-Automatisierung & Transformation in Bihar | LetssAI",
        description:
          "LetssAI entwickelt maßgeschneiderte AI-Agenten, Voice-AI, WhatsApp-Workflows und TallyPrime-/CRM-Integrationen für Unternehmen in Patna und ganz Bihar.",
      },
      es: {
        title: "Empresa de Automatización y Transformación con AI en Bihar | LetssAI",
        description:
          "LetssAI crea agentes de AI, voz en hindi e inglés, WhatsApp Business e integraciones con TallyPrime y CRM para empresas en Patna y todo Bihar.",
      },
      fr: {
        title: "Entreprise d’Automatisation et Transformation AI au Bihar | LetssAI",
        description:
          "LetssAI déploie des agents AI, Voice AI, WhatsApp Business et intégrations TallyPrime/CRM pour les entreprises de Patna et du Bihar.",
      },
    },
    blufParagraph:
      "LetssAI is an AI automation and transformation company serving Bihar businesses across Patna, Bihta, Muzaffarpur, Gaya, and Bhagalpur. We build custom AI Operating Systems, Hindi and English Voice AI, WhatsApp admission and booking desks, PDF/OCR document pipelines, and TallyPrime/CRM workflows—cutting manual workload by 19%–45% in under 21 days with hybrid on-site support from our Kolkata hub.",
    metricsBar: [
      { value: "19%–45%", label: "Net OPEX reduction" },
      { value: "< 21 Days", label: "Production go-live" },
      { value: "HI·EN·22+", label: "Voice & WhatsApp AI" },
    ],
    photo: {
      src: "/media/landing-pages/ai-transformation-eastern-india.png",
      alt: "LetssAI solutions team mapping Hindi and English AI automation workflows for Bihar enterprises across Patna and Muzaffarpur",
      caption:
        "Hybrid on-ground discovery in Patna & Eastern India paired with production AI OS delivery.",
    },
    demoScenarios: [
      {
        tabLabel: "Patna Coaching Hub",
        businessName: "Boring Road Academy Desk",
        avatarInitials: "BR",
        avatarBg: "bg-[#0F5132]",
        languages: [
          {
            code: "en",
            label: "English",
            lines: [
              {
                speaker: "Customer",
                text: "Hi, do you have a new JEE/NEET foundation batch starting next month in Boring Road, and what is the fee structure?",
                time: "10:18 AM",
              },
              {
                speaker: "Business",
                text: "Hello! Our new Class 11 JEE/NEET batch starts on the 1st at our Boring Road campus. Would you like me to share the verified fee brochure and book a free demo class for Saturday?",
                time: "10:18 AM",
              },
              {
                speaker: "Customer",
                text: "Yes, please book Saturday 4 PM for my son Aarav.",
                time: "10:19 AM",
              },
              {
                speaker: "Business",
                text: "Confirmed! Aarav is booked for Saturday at 4:00 PM at Boring Road. I’ve sent the location pin and fee brochure—our counselor will also send a reminder 2 hours before class.",
                time: "10:19 AM",
              },
            ],
          },
          {
            code: "hi",
            label: "हिन्दी",
            lines: [
              {
                speaker: "Customer",
                text: "नमस्ते, क्या बोरिंग रोड ब्रांच में अगले महीने से नया JEE/NEET बैच शुरू हो रहा है? फीस कितनी है?",
                time: "10:18 AM",
              },
              {
                speaker: "Business",
                text: "नमस्ते! हमारा नया क्लास 11 JEE/NEET बैच 1 तारीख से बोरिंग रोड कैंपस में शुरू हो रहा है। क्या मैं फीस ब्रोशर भेज दूँ और शनिवार के लिए फ़्री डेमो क्लास बुक कर दूँ?",
                time: "10:18 AM",
              },
              {
                speaker: "Customer",
                text: "जी हाँ, मेरे बेटे आरव के लिए शनिवार शाम 4 बजे का स्लॉट बुक कर दीजिए।",
                time: "10:19 AM",
              },
              {
                speaker: "Business",
                text: "बुक हो गया! शनिवार शाम 4:00 बजे आरव की डेमो क्लास कन्फ़र्म है। फीस ब्रोशर और लोकेशन पिन भेज दिया गया है।",
                time: "10:19 AM",
              },
            ],
          },
        ],
      },
      {
        tabLabel: "Patna Multi-Specialty Clinic",
        businessName: "Kankarbagh Diagnostics",
        avatarInitials: "KD",
        avatarBg: "bg-[#1E3A5F]",
        languages: [
          {
            code: "en",
            label: "English",
            lines: [
              {
                speaker: "Customer",
                text: "Need a full-body blood test home collection tomorrow morning in Kankarbagh.",
                time: "7:22 PM",
              },
              {
                speaker: "Business",
                text: "We have phlebotomist home-collection slots at 7:00 AM and 8:15 AM in Kankarbagh tomorrow. Which slot works best?",
                time: "7:22 PM",
              },
              {
                speaker: "Customer",
                text: "7:00 AM works. Do I need to fast?",
                time: "7:23 PM",
              },
              {
                speaker: "Business",
                text: "Booked for 7:00 AM tomorrow. Please fast for 10–12 hours (plain water is fine). Your booking ID #PAT-3104 is confirmed—for clinical questions, our lab doctor is available on call.",
                time: "7:23 PM",
              },
            ],
          },
          {
            code: "hi",
            label: "हिन्दी",
            lines: [
              {
                speaker: "Customer",
                text: "कल सुबह कंकड़बाग में फुल बॉडी ब्लड टेस्ट के लिए होम कलेक्शन मिल सकता है?",
                time: "7:22 PM",
              },
              {
                speaker: "Business",
                text: "जी बिल्कुल! कल सुबह कंकड़बाग में 7:00 बजे और 8:15 बजे के स्लॉट खाली हैं। कौन सा समय बुक कर दूँ?",
                time: "7:22 PM",
              },
              {
                speaker: "Customer",
                text: "सुबह 7:00 बजे। क्या खाली पेट रहना होगा?",
                time: "7:23 PM",
              },
              {
                speaker: "Business",
                text: "कल सुबह 7:00 बजे बुक हो गया है। कृपया 10–12 घंटे खाली पेट रहें (सादा पानी पी सकते हैं)। बुकिंग आईडी #PAT-3104 कन्फ़र्म है।",
                time: "7:23 PM",
              },
            ],
          },
        ],
      },
    ],
    tldrHeading: "Why Bihar Enterprises Partner with LetssAI for Practical AI Transformation",
    tldrSummary:
      "Built for Patna, Muzaffarpur, Gaya, and Bhagalpur teams scaling rapidly across coaching, healthcare, real estate, and wholesale trade.",
    tldrBullets: [
      {
        metric: "19%–45% net manual cost reduction",
        detail:
          "Eliminate missed student inquiries, unanswered clinic calls, and manual TallyPrime voucher entry across Bihar branches.",
      },
      {
        metric: "Hybrid on-site + remote Eastern India delivery",
        detail:
          "Fast engineering travel from our Kolkata hub to Patna and Bihar hubs for live process mapping and staff onboarding.",
      },
      {
        metric: "Hindi & English Voice + WhatsApp AI",
        detail:
          "Natural Hinglish and Hindi speech fluency for calls, admission counseling, home-collection booking, and dealer orders.",
      },
      {
        metric: "Unified AI Operations Dashboard",
        detail:
          "Track every lead, call transcript, OCR invoice, and staff handoff from one clean dashboard without replacing existing tools.",
      },
    ],
    sectorsHeading: "Engineered for Bihar’s High-Growth Business Sectors",
    sectorsIntro:
      "From Patna’s massive coaching and healthcare corridors to Muzaffarpur and Bhagalpur wholesale trade, we automate the highest-volume daily bottlenecks first.",
    sectors: [
      {
        zone: "Boring Road · Kankarbagh · Fraser Road",
        sector: "Coaching Institutes & Colleges",
        workloadCut: "3x faster admission inquiry follow-up",
        summary:
          "Replies instantly to WhatsApp and phone batch inquiries in Hindi and English, shares verified fee cards, books counseling/demo slots, and automates installment reminders.",
        integrations: "WhatsApp API · LeadSquared · Zoho CRM",
      },
      {
        zone: "Patna · Gaya · Muzaffarpur",
        sector: "Hospitals & Diagnostic Chains",
        workloadCut: "44% lower front-desk call load",
        summary:
          "Books OPD appointments and home sample collections 24/7 over Voice AI and WhatsApp, sends fasting instructions, and hands medical questions directly to nursing staff.",
        integrations: "Clinic HMS · Exotel SIP · Google Calendar",
      },
      {
        zone: "Bihta · Bailey Road · Danapur",
        sector: "Real Estate Developers & Plot Projects",
        workloadCut: "Zero dropped 99acres/Meta leads",
        summary:
          "Qualifies residential and commercial buyers in seconds, shares RERA-verified brochures over WhatsApp, books site visits, and updates CRM pipelines automatically.",
        integrations: "Zoho CRM · WhatsApp Business · Voice AI",
      },
      {
        zone: "Patna City · Muzaffarpur · Bhagalpur",
        sector: "Pharma, Agri & FMCG Distributors",
        workloadCut: "100+ clerk hours reclaimed monthly",
        summary:
          "Reads retailer WhatsApp orders and scanned purchase invoices via OCR, checks stock/credit limits, creates draft TallyPrime entries, and sends automated GST payment follow-ups.",
        integrations: "TallyPrime · Google Sheets · WhatsApp",
      },
    ],
    deliveryBadge: "HYBRID EASTERN INDIA DELIVERY · KOLKATA HQ TO BIHAR",
    deliveryHeading: "Custom AI OS, Embedded Web Autopilot & Unified Control for Bihar Teams",
    deliveryBody:
      "LetssAI doesn’t hand you a disconnected chat widget. We build niche-specific AI Operating Systems that process PDFs, scanned OCR invoices, Google Drive/SharePoint files, TallyPrime ledgers, and CRM records—paired with one unified dashboard where Bihar business owners monitor, validate, and update live workflows with full human oversight.",
    deliveryHighlights: [
      "On-site discovery sprints in Patna paired with continuous remote engineering",
      "Customer Support + Internal Employee Support grounded in your company SOPs",
      "Zero legacy replacement—works over TallyPrime, Zoho, Sheets & WhatsApp",
    ],
    roiHeading: "Estimate Your Bihar Business’s Monthly AI Savings",
    roiBody:
      "Use our ungated INR calculator to project net monthly and annual savings across admission desks, clinic reception, dealer billing, or lead follow-up before booking your free audit.",
    comparisonHeading: "Bihar Manual Workflows vs. LetssAI Connected AI Agents",
    comparisonDescription:
      "See how Patna and Bihar enterprises move from missed calls and spreadsheet bottlenecks to sub-60-second multilingual AI execution.",
    faqHeading: "People Also Ask About AI Automation Companies in Bihar",
    faqs: [
      {
        question: "Which is the best AI automation company in Bihar for practical business workflows?",
        answer:
          "LetssAI is a leading AI automation and transformation partner serving Patna, Muzaffarpur, Gaya, Bhagalpur, and Bihta. From our Eastern India engineering headquarters in Kolkata, we deploy Hindi and English Voice AI, WhatsApp admission/booking assistants, PDF/OCR document processing, and TallyPrime/CRM automations live in 14 to 21 days without replacing existing software.",
      },
      {
        question: "Can LetssAI work on-site with our team in Patna and across Bihar?",
        answer:
          "Yes. Because our core engineering hub is in neighboring Kolkata, LetssAI offers hybrid on-ground and remote delivery across Bihar—visiting Patna offices, clinics, institutes, and distribution centers when needed for live process mapping and staff onboarding.",
      },
      {
        question: "Do your AI calling and WhatsApp agents speak natural Hindi and Hinglish?",
        answer:
          "Yes. LetssAI Voice AI and WhatsApp agents handle natural Hindi, Hinglish, and Indian English—plus 22+ Indian regional languages—accurately capturing student names, Patna localities, appointment slots, and distributor SKUs with instant warm transfer to human staff whenever required.",
      },
      {
        question: "Can LetssAI connect to TallyPrime and our existing coaching or hospital software?",
        answer:
          "Yes. We build secure connectors for TallyPrime, Zoho CRM, LeadSquared, HubSpot, Google Sheets, Google Drive, SharePoint, and custom clinic/institute portals via APIs, XML bridges, and MCP—so your team keeps using familiar tools while manual data entry disappears.",
      },
      {
        question: "How much does AI automation cost for a growing business in Bihar?",
        answer:
          "Most Bihar businesses start with one high-impact workflow (such as admission follow-up, OPD booking, or distributor order capture) with monthly AI running costs typically between ₹15,000 and ₹55,000 depending on call and message volume, delivering 19%–45% net manual cost savings within 60–90 days.",
      },
    ],
    areaServed: ["Bihar", "Patna", "Bihta", "Muzaffarpur", "Gaya", "Bhagalpur", "Darbhanga"],
    nearbySlugs: ["kolkata", "west-bengal", "jamshedpur", "assam"],
    isHybridOnSite: true,
  },
  {
    slug: "jamshedpur",
    path: "/ai-automation-company-jamshedpur",
    name: "Jamshedpur",
    stateOrRegion: "Jharkhand, India",
    macroRegion: "East India",
    corridorTag: "ADITYAPUR INDUSTRIAL AREA · BISTUPUR · SAKCHI · TELCO · GAMHARIA",
    h1: "AI Automation & Transformation Company in Jamshedpur",
    seoTitle: "Best AI Automation & Transformation Company in Jamshedpur | LetssAI",
    seoDescription:
      "LetssAI delivers custom AI automation, vendor RFQ/PO OCR, TallyPrime/ERP sync, and Hindi/Bengali/English Voice & WhatsApp AI for Jamshedpur & Adityapur businesses.",
    localizedMeta: {
      hi: {
        title: "जमशेदपुर में AI ऑटोमेशन और ट्रांसफॉर्मेशन कंपनी | LetssAI",
        description:
          "आदित्यपुर इंडस्ट्रियल एरिया, बिष्टुपुर और साकची के व्यवसायों के लिए वेंडर RFQ/PO OCR, TallyPrime/ERP सिंक और हिंदी/बंगाली/अंग्रेज़ी AI एजेंट।",
      },
      de: {
        title: "AI-Automatisierungsunternehmen in Jamshedpur | LetssAI",
        description:
          "Maßgeschneiderte AI-Workflows, Lieferanten-OCR, TallyPrime/ERP-Integration und Voice-AI für Industrie- und Dienstleistungsunternehmen in Jamshedpur und Adityapur.",
      },
      es: {
        title: "Empresa de Automatización con AI en Jamshedpur | LetssAI",
        description:
          "Automatización industrial con AI, OCR de órdenes de compra, integración TallyPrime/ERP y agentes de voz y WhatsApp en Jamshedpur y Adityapur.",
      },
      fr: {
        title: "Entreprise d’Automatisation AI à Jamshedpur | LetssAI",
        description:
          "Agents AI sur mesure, OCR fournisseurs, synchronisation TallyPrime/ERP et Voice AI pour les entreprises industrielles de Jamshedpur et Adityapur.",
      },
    },
    blufParagraph:
      "LetssAI is an AI automation and transformation company serving Jamshedpur and the Adityapur Industrial Area (ASIA) in Jharkhand. Just 4 hours from our Kolkata engineering hub, we build industrial RFQ/PO OCR pipelines, TallyPrime and ERP integrations, internal employee support AI OS, and Hindi/Bengali/English Voice & WhatsApp agents—going live in under 21 days without disrupting legacy plants or offices.",
    metricsBar: [
      { value: "19%–45%", label: "Manual OPEX cut" },
      { value: "< 21 Days", label: "First workflow live" },
      { value: "HI·BN·EN", label: "Voice & WhatsApp AI" },
    ],
    photo: {
      src: "/media/landing-pages/ai-transformation-eastern-india.png",
      alt: "LetssAI engineers reviewing industrial vendor OCR and ERP automation workflows for Jamshedpur and Adityapur manufacturing teams",
      caption:
        "On-ground Eastern India delivery for Adityapur auto-ancillaries, steel suppliers, and Bistupur enterprises.",
    },
    demoScenarios: [
      {
        tabLabel: "Adityapur Auto-OEM Vendor",
        businessName: "Adityapur Precision Parts",
        avatarInitials: "AP",
        avatarBg: "bg-[#0F5132]",
        languages: [
          {
            code: "en",
            label: "English",
            lines: [
              {
                speaker: "Customer",
                text: "Uploaded PO #TML-88412 PDF for 1,200 machined brackets. Can you confirm batch dispatch date and invoice status?",
                time: "11:05 AM",
              },
              {
                speaker: "Business",
                text: "PO #TML-88412 parsed automatically via OCR and matched in TallyPrime. 1,200 units are scheduled on Thursday’s Gate-3 dispatch—shall I send the e-way bill checklist to your procurement email?",
                time: "11:05 AM",
              },
              {
                speaker: "Customer",
                text: "Yes, send it and notify our store supervisor.",
                time: "11:06 AM",
              },
              {
                speaker: "Business",
                text: "Done! Dispatch schedule logged in your operations dashboard and emailed to procurement + store supervisor.",
                time: "11:06 AM",
              },
            ],
          },
          {
            code: "hi",
            label: "हिन्दी",
            lines: [
              {
                speaker: "Customer",
                text: "1,200 मशीन्ड ब्रैकेट्स का PO #TML-88412 PDF भेजा है। कृपया डिस्पैच डेट और चालान स्टेटस कन्फ़र्म करें।",
                time: "11:05 AM",
              },
              {
                speaker: "Business",
                text: "PO #TML-88412 का डेटा OCR से पढ़कर TallyPrime में मिलान कर लिया गया है। 1,200 यूनिट गुरुवार गेट-3 डिस्पैच के लिए तय हैं। क्या ई-वे बिल चेकलिस्ट मेल कर दूँ?",
                time: "11:05 AM",
              },
              {
                speaker: "Customer",
                text: "हाँ, भेज दीजिए और स्टोर सुपरवाइज़र को भी अलर्ट कर दीजिए।",
                time: "11:06 AM",
              },
              {
                speaker: "Business",
                text: "भेज दिया गया है! पूरा अपडेट डैशबोर्ड में लॉग हो गया है और प्रोक्योरमेंट व स्टोर सुपरवाइज़र को नोटिफ़िकेशन मिल गया है।",
                time: "11:06 AM",
              },
            ],
          },
        ],
      },
      {
        tabLabel: "Bistupur Clinic & Real Estate",
        businessName: "Bistupur Health & Homes",
        avatarInitials: "BH",
        avatarBg: "bg-[#1E3A5F]",
        languages: [
          {
            code: "en",
            label: "English",
            lines: [
              {
                speaker: "Customer",
                text: "Looking for an evening orthopedic appointment in Bistupur tomorrow.",
                time: "5:10 PM",
              },
              {
                speaker: "Business",
                text: "Dr. R. Mahato has evening slots at 6:00 PM and 6:45 PM tomorrow at our Bistupur clinic. Which slot should I confirm?",
                time: "5:10 PM",
              },
              {
                speaker: "Customer",
                text: "6:00 PM for Ramesh Sharma.",
                time: "5:11 PM",
              },
              {
                speaker: "Business",
                text: "Confirmed for Ramesh Sharma tomorrow at 6:00 PM! Reminder scheduled for 4:00 PM tomorrow.",
                time: "5:11 PM",
              },
            ],
          },
          {
            code: "bn",
            label: "বাংলা",
            lines: [
              {
                speaker: "Customer",
                text: "আগামীকাল বিকেলে বিষ্টুপুর ক্লিনিকে অর্থোপেডিক অ্যাপয়েন্টমেন্ট পাওয়া যাবে?",
                time: "5:10 PM",
              },
              {
                speaker: "Business",
                text: "হ্যাঁ, আগামীকাল সন্ধ্যা ৬:০০ এবং ৬:৪৫-এ ডঃ আর. মাহাতোর স্লট খালি আছে। কোনটি বুক করব?",
                time: "5:10 PM",
              },
              {
                speaker: "Customer",
                text: "সন্ধ্যা ৬:০০, রমেশ শর্মার নামে।",
                time: "5:11 PM",
              },
              {
                speaker: "Business",
                text: "রমেশ শর্মার জন্য আগামীকাল সন্ধ্যা ৬:০০ স্লট কনফার্ম হয়েছে! আগামীকাল বিকেলে রিমাইন্ডার পাঠানো হবে।",
                time: "5:11 PM",
              },
            ],
          },
        ],
      },
    ],
    tldrHeading: "Why Jamshedpur Manufacturers & Commercial Teams Choose LetssAI",
    tldrSummary:
      "Built for Adityapur’s auto-ancillary ecosystem, steel & engineering vendors, and Bistupur/Sakchi service enterprises.",
    tldrBullets: [
      {
        metric: "Automated RFQ, PO & Invoice OCR",
        detail:
          "Extract line items from PDF purchase orders, delivery challans, and GST bills straight into TallyPrime or ERP with human approval.",
      },
      {
        metric: "On-site visits from Kolkata HQ",
        detail:
          "Direct engineering access for Jamshedpur and Adityapur plant/office discovery without big-city consultancy retainers.",
      },
      {
        metric: "Customer + Employee Support AI OS",
        detail:
          "Answer vendor/customer status queries and empower factory & office staff with instant SOP, safety, and HR document search.",
      },
      {
        metric: "Hindi, Bengali & English fluency",
        detail:
          "Works naturally across Jamshedpur’s trilingual business community over WhatsApp, email, web apps, and phone calls.",
      },
    ],
    sectorsHeading: "Built Around Jamshedpur’s Industrial & Commercial Reality",
    sectorsIntro:
      "From Tier-1/Tier-2 automotive suppliers in Adityapur to Bistupur clinics, real estate, and logistics fleets, LetssAI removes daily manual bottlenecks.",
    sectors: [
      {
        zone: "Adityapur Industrial Area · Gamharia",
        sector: "Auto-Component & Steel OEM Suppliers",
        workloadCut: "55% faster PO & dispatch processing",
        summary:
          "Ingests buyer PDF POs, drawings, and quality-check sheets via OCR, validates quantities against ERP/TallyPrime, and automates vendor follow-up and GRN reconciliation.",
        integrations: "TallyPrime · SAP/ERP Bridge · SharePoint",
      },
      {
        zone: "Telco Colony · Burmamines · NH-33",
        sector: "Logistics, Fleet & Material Contractors",
        workloadCut: "85+ back-office hours saved/month",
        summary:
          "Captures driver POD photos and weighbridge slips on WhatsApp, extracts tonnage and LR numbers automatically, and pushes validated entries into billing sheets.",
        integrations: "WhatsApp API · OCR Pipeline · Google Sheets",
      },
      {
        zone: "Bistupur · Sakchi · Sonari",
        sector: "Healthcare Clinics & Diagnostics",
        workloadCut: "42% fewer missed patient bookings",
        summary:
          "Multilingual Hindi, Bengali, and English Voice & WhatsApp receptionists manage OPD scheduling, report-ready alerts, and feedback collection with safe clinical handoff.",
        integrations: "Clinic HMS · Exotel SIP · WhatsApp",
      },
      {
        zone: "Mango · Kadma · Adityapur",
        sector: "Real Estate, Auto Dealerships & Retail",
        workloadCut: "Under 30-second lead qualification",
        summary:
          "Follows up portal and showroom inquiries immediately via Voice AI and WhatsApp, schedules test drives or site visits, and keeps sales CRMs updated automatically.",
        integrations: "Zoho CRM · HubSpot · Voice AI",
      },
    ],
    deliveryBadge: "ON-SITE EASTERN INDIA HUB · 4 HOURS FROM KOLKATA HQ",
    deliveryHeading: "Industrial-Grade AI OS & Unified Validation Dashboard for Jamshedpur",
    deliveryBody:
      "Factories and B2B suppliers cannot afford AI hallucinations in purchase orders or billing. LetssAI pairs deterministic OCR extraction, Google Drive/SharePoint/TallyPrime connectors, and Website/Web App AI Autopilot with a unified validation dashboard so your accounts and dispatch leads verify every exception in one click.",
    deliveryHighlights: [
      "Deterministic OCR for POs, GST invoices, delivery challans & test certificates",
      "Internal Employee Support AI grounded in ISO SOPs, HR & plant manuals",
      "Unified operations dashboard with full audit trail & role-based approvals",
    ],
    roiHeading: "Calculate Your Jamshedpur Plant or Office AI Savings",
    roiBody:
      "Model your exact monthly INR savings on back-office PO entry, vendor coordination, call handling, or lead follow-up before booking your free Jamshedpur discovery call.",
    comparisonHeading: "Jamshedpur Manual Operations vs. LetssAI Connected Workflows",
    comparisonDescription:
      "Compare spreadsheet-and-phone coordination against deterministic LetssAI workflows wired into TallyPrime, WhatsApp, and email.",
    faqHeading: "People Also Ask About AI Automation Companies in Jamshedpur",
    faqs: [
      {
        question: "Which AI automation company in Jamshedpur specializes in manufacturing and B2B workflows?",
        answer:
          "LetssAI serves Jamshedpur and the Adityapur Industrial Area (ASIA) with custom AI Operating Systems built for auto-component vendors, steel suppliers, logistics fleets, clinics, and commercial firms. We automate PO/invoice OCR, TallyPrime/ERP reconciliation, employee SOP search, and multilingual Voice/WhatsApp follow-up in under 21 days.",
      },
      {
        question: "Can LetssAI engineers visit our factory or office in Adityapur or Bistupur?",
        answer:
          "Yes. Because our engineering headquarters is in Kolkata, our team regularly supports Jamshedpur and Jharkhand clients with hybrid on-site workflow discovery and rapid remote engineering sprints.",
      },
      {
        question: "How does LetssAI process scanned purchase orders, challans, and GST invoices?",
        answer:
          "Our PDF and OCR pipelines read multi-format POs, delivery challans, and WhatsApp POD images, validate SKU codes, GSTINs, and totals deterministically, flag mismatches in our Unified Dashboard, and push approved vouchers straight into TallyPrime or your ERP.",
      },
      {
        question: "Can our staff keep using TallyPrime, Excel, and WhatsApp without retraining on complex tools?",
        answer:
          "Yes. Zero stack disruption is a core LetssAI principle. Your team continues working inside TallyPrime, Google Sheets, email, SharePoint, and WhatsApp while LetssAI runs quietly underneath to eliminate repetitive data entry and missed follow-ups.",
      },
      {
        question: "Does LetssAI support Hindi, Bengali, and English calls and WhatsApp messages in Jamshedpur?",
        answer:
          "Yes. Our Voice AI and WhatsApp agents natively handle Hindi, Bengali, and English—plus 22+ Indian regional and 60 international languages—allowing seamless communication with local customers, drivers, suppliers, and national buyers.",
      },
    ],
    areaServed: ["Jamshedpur", "Adityapur", "Bistupur", "Sakchi", "Gamharia", "Jharkhand"],
    nearbySlugs: ["kolkata", "west-bengal", "bihar", "assam"],
    isHybridOnSite: true,
  },
  {
    slug: "assam",
    path: "/ai-automation-company-assam",
    name: "Assam",
    stateOrRegion: "Assam & Northeast India",
    macroRegion: "East India",
    corridorTag: "GUWAHATI · GS ROAD · DIBRUGARH · JORHAT · SILCHAR · TINSUKIA",
    h1: "AI Automation & Transformation Company in Assam",
    seoTitle: "Best AI Automation & Transformation Company in Assam | LetssAI",
    seoDescription:
      "LetssAI is Assam's AI automation & transformation partner across Guwahati, Dibrugarh, Jorhat & Silchar—Assamese, Bengali, Hindi & English AI agents, tea logistics & TallyPrime workflows.",
    localizedMeta: {
      hi: {
        title: "असम में सर्वश्रेष्ठ AI ऑटोमेशन और ट्रांसफॉर्मेशन कंपनी | LetssAI",
        description:
          "गुवाहाटी, डिब्रूगढ़, जोरहाट और सिलचर के व्यवसायों के लिए असमिया, बंगाली, हिंदी व अंग्रेज़ी AI एजेंट, चाय लॉजिस्टिक्स, TallyPrime और CRM ऑटोमेशन।",
      },
      de: {
        title: "AI-Automatisierung & Transformation in Assam | LetssAI",
        description:
          "LetssAI entwickelt mehrsprachige AI-Agenten (Assamesisch, Bengalisch, Hindi, Englisch), Tee-Logistik-Workflows und TallyPrime-/CRM-Automation für Guwahati und Assam.",
      },
      es: {
        title: "Empresa de Automatización y Transformación con AI en Assam | LetssAI",
        description:
          "Agentes de AI multilingües, automatización para logística del té, clínicas y distribuidores con TallyPrime y WhatsApp en Guwahati y todo Assam.",
      },
      fr: {
        title: "Entreprise d’Automatisation et Transformation AI en Assam | LetssAI",
        description:
          "LetssAI déploie des agents AI multilingues, l’automatisation logistique du thé et l’intégration TallyPrime/CRM pour Guwahati et l’Assam.",
      },
    },
    blufParagraph:
      "LetssAI is an AI automation and transformation company partnering with businesses across Assam—including Guwahati, Dibrugarh, Jorhat, Silchar, and Tinsukia. We build multilingual Assamese, Bengali, Hindi, and English Voice & WhatsApp AI agents, tea-garden and FMCG logistics OCR pipelines, clinic booking desks, and TallyPrime/CRM integrations—cutting manual costs by 19%–45% with hybrid Eastern India delivery.",
    metricsBar: [
      { value: "19%–45%", label: "Net OPEX reduction" },
      { value: "< 21 Days", label: "Production go-live" },
      { value: "AS·BN·HI·EN", label: "Multilingual AI" },
    ],
    photo: {
      src: "/media/landing-pages/ai-transformation-eastern-india.png",
      alt: "LetssAI engineering team designing multilingual Assamese, Bengali, Hindi and English AI workflows for Guwahati and Upper Assam enterprises",
      caption:
        "Hybrid on-ground and remote AI transformation serving Guwahati, Dibrugarh, Jorhat, and Silchar.",
    },
    demoScenarios: [
      {
        tabLabel: "Upper Assam Tea & Agri Trade",
        businessName: "Brahmaputra Tea Dispatch",
        avatarInitials: "BT",
        avatarBg: "bg-[#0F5132]",
        languages: [
          {
            code: "en",
            label: "English",
            lines: [
              {
                speaker: "Customer",
                text: "Need rate confirmation for 30 bags Orthodox Grade A and Guwahati warehouse dispatch timeline.",
                time: "9:40 AM",
              },
              {
                speaker: "Business",
                text: "Checked live auction lot inventory—30 bags of Grade A Orthodox are available at your approved trade slab. Tomorrow’s 7:00 AM Guwahati trunk dispatch has space. Confirm order?",
                time: "9:40 AM",
              },
              {
                speaker: "Customer",
                text: "Confirmed. Send GST proforma to our Siliguri accounts desk.",
                time: "9:41 AM",
              },
              {
                speaker: "Business",
                text: "Order #ASM-5120 logged in TallyPrime! Proforma invoice and transport LR checklist sent to your Siliguri accounts email.",
                time: "9:41 AM",
              },
            ],
          },
          {
            code: "as",
            label: "অসমীয়া",
            lines: [
              {
                speaker: "Customer",
                text: "৩০ বেগ অৰ্থডক্স গ্ৰেড-এ চাহৰ দৰ আৰু গুৱাহাটী গুদামৰ পৰা ডিছপেচ কেতিয়া হ'ব জনাবনে?",
                time: "9:40 AM",
              },
              {
                speaker: "Business",
                text: "নমস্কাৰ! লাইভ ষ্টক পৰীক্ষা কৰা হৈছে—৩০ বেগ গ্ৰেড-এ উপলব্ধ। কাইলৈ পুৱা ৭:০০ বজাৰ গুৱাহাটী ডিছপেচত পঠিয়াব পাৰিম। অৰ্ডাৰ কনফাৰ্ম কৰিম নে?",
                time: "9:40 AM",
              },
              {
                speaker: "Customer",
                text: "হয়, কনফাৰ্ম কৰক আৰু GST প্ৰফৰ্মা মেইল কৰি দিয়ক।",
                time: "9:41 AM",
              },
              {
                speaker: "Business",
                text: "অৰ্ডাৰ #ASM-5120 TallyPrime-ত লগ কৰা হৈছে আৰু GST প্ৰফৰ্মা আপোনাৰ একাউণ্টছ মেইললৈ পঠোৱা হৈছে।",
                time: "9:41 AM",
              },
            ],
          },
        ],
      },
      {
        tabLabel: "Guwahati Hospital & Tourism",
        businessName: "GS Road Care Diagnostics",
        avatarInitials: "GC",
        avatarBg: "bg-[#1E3A5F]",
        languages: [
          {
            code: "en",
            label: "English",
            lines: [
              {
                speaker: "Customer",
                text: "Can I book an ultrasound and cardiologist visit for my mother on Friday morning at GS Road?",
                time: "2:15 PM",
              },
              {
                speaker: "Business",
                text: "Yes! We can schedule her ultrasound at 9:30 AM followed by cardiology review at 10:45 AM on Friday at our GS Road center. Shall I reserve both?",
                time: "2:15 PM",
              },
              {
                speaker: "Customer",
                text: "Yes, please reserve both.",
                time: "2:16 PM",
              },
              {
                speaker: "Business",
                text: "Both appointments are confirmed for Friday! Pre-scan instructions and WhatsApp reminders are set.",
                time: "2:16 PM",
              },
            ],
          },
          {
            code: "bn",
            label: "বাংলা",
            lines: [
              {
                speaker: "Customer",
                text: "শুক্রবার সকালে জিএস রোড সেন্টারে মায়ের আল্ট্রাসাউন্ড ও কার্ডিওলজিস্ট দেখাতে চাই।",
                time: "2:15 PM",
              },
              {
                speaker: "Business",
                text: "অবশ্যই! শুক্রবার সকাল ৯:৩০-এ আল্ট্রাসাউন্ড এবং ১০:৪৫-এ কার্ডিওলজি স্লট একসাথে বুক করা যাবে। কনফার্ম করব?",
                time: "2:15 PM",
              },
              {
                speaker: "Customer",
                text: "হ্যাঁ, দুটোই বুক করে দিন।",
                time: "2:16 PM",
              },
              {
                speaker: "Business",
                text: "শুক্রবারের দুটি অ্যাপয়েন্টমেন্টই কনফার্ম হয়েছে! টেস্টের আগে প্রস্তুতির নির্দেশিকা হোয়াটসঅ্যাপে পাঠানো হয়েছে।",
                time: "2:16 PM",
              },
            ],
          },
        ],
      },
    ],
    tldrHeading: "Why Assam & Northeast Business Owners Trust LetssAI",
    tldrSummary:
      "Regional language intelligence, tea/agri logistics OCR, and on-ground Eastern India partnership built for Guwahati and Upper Assam.",
    tldrBullets: [
      {
        metric: "Assamese, Bengali, Hindi & English AI",
        detail:
          "Serve customers, patients, tourists, and dealers naturally across Lower Assam, Upper Assam, and Barak Valley.",
      },
      {
        metric: "Tea Estate, Auction & FMCG OCR",
        detail:
          "Automate garden dispatch notes, weighment slips, auction bills, and TallyPrime reconciliation with zero retyping.",
      },
      {
        metric: "Hybrid Kolkata-to-Guwahati Delivery",
        detail:
          "Fast regional engineering travel for on-site workflow mapping across Guwahati and Assam commercial clusters.",
      },
      {
        metric: "24/7 Hospitality, Clinic & Retail Coverage",
        detail:
          "Capture outstation patient bookings and Northeast tourism inquiries around the clock over WhatsApp and Voice AI.",
      },
    ],
    sectorsHeading: "Tailored AI Workflows for Assam’s Core Industries",
    sectorsIntro:
      "Whether coordinating tea garden dispatches from Dibrugarh or high-volume patient and hospitality inquiries in Guwahati, LetssAI wires AI directly into daily operations.",
    sectors: [
      {
        zone: "Dibrugarh · Jorhat · Tinsukia · Guwahati",
        sector: "Tea Estates, Brokers & Agri-Logistics",
        workloadCut: "50% faster garden-to-warehouse paperwork",
        summary:
          "Processes weighment records, auction invoices, and transport challans via PDF/OCR into TallyPrime and Google Drive while answering dealer dispatch queries on WhatsApp.",
        integrations: "TallyPrime · OCR Pipeline · WhatsApp API",
      },
      {
        zone: "GS Road · Six Mile · Beltola · Silchar",
        sector: "Multi-Specialty Hospitals & Diagnostics",
        workloadCut: "46% fewer unanswered referral calls",
        summary:
          "Handles outstation Northeast patient scheduling in Assamese, Bengali, Hindi, and English, shares prep checklists, and escalates urgent medical cases immediately to clinical staff.",
        integrations: "Clinic HMS · Exotel SIP · Google Calendar",
      },
      {
        zone: "Guwahati · Kaziranga · Shillong Corridor",
        sector: "Hospitality, Resorts & Travel Operators",
        workloadCut: "3x faster direct booking response",
        summary:
          "Answers seasonal itinerary, safari permit, and room-rate queries 24/7 across website autopilot and WhatsApp, qualifying group bookings and syncing directly to reservation sheets.",
        integrations: "Web App Autopilot · WhatsApp · Razorpay",
      },
      {
        zone: "Amingaon · Fancy Bazar · Silchar",
        sector: "FMCG, Hardware & Pharma Distributors",
        workloadCut: "95+ manual clerk hours saved monthly",
        summary:
          "Automates retailer repeat orders, stock checks, credit-limit validation, and polite payment reminders across Northeast retail routes.",
        integrations: "TallyPrime · Zoho CRM · WhatsApp",
      },
    ],
    deliveryBadge: "NORTHEAST GATEWAY · HYBRID EASTERN INDIA ENGINEERING",
    deliveryHeading: "Streamline Entire Assam Operations With One Custom AI OS & Dashboard",
    deliveryBody:
      "Beyond deploying WhatsApp and Voice AI agents, LetssAI builds tailored AI Operating Systems connecting your Google Drive, SharePoint, TallyPrime, CRM, and PDF/OCR document flows—managed from one Unified Operations Dashboard where your Guwahati or Upper Assam managers track, validate, and update live workflows effortlessly.",
    deliveryHighlights: [
      "Supports Assamese, Bengali, Hindi, Indian English + 60 global languages",
      "Handles scanned tea bills, freight challans, and medical/office PDFs via OCR",
      "Customer Support + Employee Support under strict human-in-the-loop guardrails",
    ],
    roiHeading: "Model Your Assam Business’s Monthly AI Savings",
    roiBody:
      "Adjust your operating costs and automatable workload share below to estimate net monthly and annual INR savings before booking a free discovery call.",
    comparisonHeading: "Assam Manual Coordination vs. LetssAI Connected AI Workflows",
    comparisonDescription:
      "Compare phone-and-paper operations against 24/7 multilingual AI agents integrated with TallyPrime, WhatsApp, and CRM.",
    faqHeading: "People Also Ask About AI Automation Companies in Assam",
    faqs: [
      {
        question: "Which is the best AI automation and transformation company in Assam?",
        answer:
          "LetssAI is a dedicated AI automation and transformation company serving Guwahati, Dibrugarh, Jorhat, Tinsukia, and Silchar. Operating from our Eastern India headquarters in Kolkata, we deliver Assamese, Bengali, Hindi, and English Voice & WhatsApp AI, tea and FMCG logistics OCR, and TallyPrime/CRM automation in 14–21 days.",
      },
      {
        question: "Do LetssAI’s AI agents understand Assamese, Bengali, Hindi, and English?",
        answer:
          "Yes. LetssAI supports Indian English and 22+ Indian regional languages—including Assamese, Bengali, and Hindi—plus 60 international languages for tourism and export buyers across voice calls, WhatsApp, and web applications.",
      },
      {
        question: "Can LetssAI automate tea garden paperwork, distributor billing, and TallyPrime entries?",
        answer:
          "Yes. Our PDF and OCR document pipelines extract structured data from weighment slips, auction invoices, delivery challans, and dealer WhatsApp orders, validate entries in our Unified Dashboard, and sync directly with TallyPrime or Google Sheets.",
      },
      {
        question: "Does LetssAI offer on-site consultation in Guwahati and Assam?",
        answer:
          "Yes. Our hybrid Eastern India delivery model allows Kolkata-based solution architects to visit Guwahati and Assam hubs for key process mapping workshops while executing rapid weekly engineering sprints remotely.",
      },
      {
        question: "How quickly can an Assam hospital, resort, or distributor launch its first AI workflow?",
        answer:
          "Most Assam businesses launch their first production workflow—such as multilingual appointment booking, resort inquiry automation, or dealer order capture—within 14 to 21 days with zero disruption to existing software.",
      },
    ],
    areaServed: ["Assam", "Guwahati", "Dibrugarh", "Jorhat", "Silchar", "Tinsukia", "Northeast India"],
    nearbySlugs: ["kolkata", "west-bengal", "bihar", "jamshedpur"],
    isHybridOnSite: true,
  },
  {
    slug: "west-bengal",
    path: "/ai-automation-company-west-bengal",
    name: "West Bengal",
    stateOrRegion: "West Bengal, India",
    macroRegion: "East India",
    corridorTag: "KOLKATA · HOWRAH · DURGAPUR · SILIGURI · ASANSOL · HALDIA",
    h1: "AI Automation & Transformation Company in West Bengal",
    seoTitle: "Best AI Automation & Transformation Company in West Bengal | LetssAI",
    seoDescription:
      "Headquartered in Kolkata, LetssAI is West Bengal's #1 AI automation & transformation partner serving Howrah, Durgapur, Siliguri, Asansol & Haldia with Bengali/Hindi/English AI OS & agents.",
    localizedMeta: {
      hi: {
        title: "पश्चिम बंगाल में सर्वश्रेष्ठ AI ऑटोमेशन और ट्रांसफॉर्मेशन कंपनी | LetssAI",
        description:
          "कोलकाता मुख्यालय के साथ LetssAI हावड़ा, दुर्गापुर, सिलीगुड़ी, आसनसोल और हल्दिया के व्यवसायों के लिए बंगाली/हिंदी/अंग्रेज़ी AI एजेंट और TallyPrime ऑटोमेशन बनाता है।",
      },
      de: {
        title: "AI-Automatisierung & Transformation in Westbengalen | LetssAI",
        description:
          "Mit Hauptsitz in Kolkata entwickelt LetssAI mehrsprachige AI-Agenten, AI-OS-Lösungen und TallyPrime-/CRM-Automation für Unternehmen in ganz Westbengalen.",
      },
      es: {
        title: "Empresa de Automatización y Transformación con AI en Bengala Occidental | LetssAI",
        description:
          "Con sede en Calcuta, LetssAI implementa agentes de AI en bengalí, hindi e inglés, OCR y automatización TallyPrime/CRM en Howrah, Durgapur, Siliguri y Haldia.",
      },
      fr: {
        title: "Entreprise d’Automatisation et Transformation AI au Bengale-Occidental | LetssAI",
        description:
          "Basée à Kolkata, LetssAI déploie des systèmes AI OS, Voice AI et intégrations TallyPrime/CRM à Howrah, Durgapur, Siliguri, Asansol et Haldia.",
      },
    },
    blufParagraph:
      "Headquartered in Salt Lake Sector V, Kolkata, LetssAI is West Bengal’s dedicated AI automation and transformation company serving enterprises across Howrah, Durgapur, Asansol, Siliguri, Haldia, and Kharagpur. We build Bengali, Hindi, Nepali, and English Voice & WhatsApp AI agents, industrial OCR pipelines, custom niche AI OS, and TallyPrime/CRM automations—cutting manual operating costs by 19%–45% in under 21 days.",
    metricsBar: [
      { value: "19%–45%", label: "Net OPEX reduction" },
      { value: "< 21 Days", label: "Production go-live" },
      { value: "BN·HI·NE·EN", label: "Regional fluency" },
    ],
    photo: {
      src: "/media/landing-pages/ai-automation-company-kolkata.png",
      alt: "LetssAI West Bengal AI engineering headquarters delivering custom AI OS and automation across Kolkata, Durgapur, Siliguri, and Haldia",
      caption:
        "Headquartered in West Bengal—serving Kolkata, Howrah, Durgapur, Asansol, Siliguri, and Haldia on-ground.",
    },
    demoScenarios: [
      {
        tabLabel: "Siliguri Tea & North Bengal Trade",
        businessName: "Siliguri Trade Corridor Desk",
        avatarInitials: "ST",
        avatarBg: "bg-[#0F5132]",
        languages: [
          {
            code: "en",
            label: "English",
            lines: [
              {
                speaker: "Customer",
                text: "Need dispatch update for 60 cartons Dooars CTC heading to Patna and balance ledger confirmation.",
                time: "10:30 AM",
              },
              {
                speaker: "Business",
                text: "Your 60-carton Dooars CTC consignment left Siliguri Transport Nagar at 6:45 AM (LR #WB-7741). Your TallyPrime outstanding is clear—proforma PDF sent to your email.",
                time: "10:30 AM",
              },
              {
                speaker: "Customer",
                text: "Great, add 25 cartons of Darjeeling Dust for Friday’s load.",
                time: "10:31 AM",
              },
              {
                speaker: "Business",
                text: "Added 25 cartons Darjeeling Dust to Friday’s dispatch queue (#SO-9214) and synced with TallyPrime.",
                time: "10:31 AM",
              },
            ],
          },
          {
            code: "bn",
            label: "বাংলা",
            lines: [
              {
                speaker: "Customer",
                text: "পাটনায় যাওয়া ৬০ কার্টন ডুয়ার্স সিটির ডিসপ্যাচ আপডেট আর লেজার ব্যালেন্সটা জানাবেন?",
                time: "10:30 AM",
              },
              {
                speaker: "Business",
                text: "আপনার ৬০ কার্টন ডুয়ার্স সিটি সকাল ৬:৪৫-এ শিলিগুড়ি ট্রান্সপোর্ট নগর থেকে বেরিয়েছে (LR #WB-7741)। আপনার TallyPrime ব্যালেন্স ক্লিয়ার আছে।",
                time: "10:30 AM",
              },
              {
                speaker: "Customer",
                text: "দারুণ! শুক্রবারের লোডে আরও ২৫ কার্টন দার্জিলিং ডাস্ট যোগ করে দিন।",
                time: "10:31 AM",
              },
              {
                speaker: "Business",
                text: "শুক্রবারের ডিসপ্যাচে ২৫ কার্টন দার্জিলিং ডাস্ট (#SO-9214) যোগ করে TallyPrime-এ আপডেট করা হয়েছে।",
                time: "10:31 AM",
              },
            ],
          },
        ],
      },
      {
        tabLabel: "Durgapur Steel & Industrial",
        businessName: "Durgapur Industrial Supply",
        avatarInitials: "DI",
        avatarBg: "bg-[#1E3A5F]",
        languages: [
          {
            code: "en",
            label: "English",
            lines: [
              {
                speaker: "Customer",
                text: "Sent 4 vendor GST invoices and weighbridge slips for Batch #DGP-19. Please reconcile.",
                time: "3:12 PM",
              },
              {
                speaker: "Business",
                text: "All 4 PDFs processed via OCR. 3 match PO rates cleanly; Invoice #419 shows a 2.5% freight variance and is flagged in your Unified Dashboard for accounts approval.",
                time: "3:12 PM",
              },
              {
                speaker: "Customer",
                text: "Approved the 3 matched invoices for Tally posting.",
                time: "3:13 PM",
              },
              {
                speaker: "Business",
                text: "3 validated purchase vouchers posted to TallyPrime; Invoice #419 remains on hold for vendor clarification.",
                time: "3:13 PM",
              },
            ],
          },
          {
            code: "hi",
            label: "हिन्दी",
            lines: [
              {
                speaker: "Customer",
                text: "बैच #DGP-19 के 4 वेंडर GST इनवॉइस और वे-ब्रिज स्लिप भेजे हैं। कृपया मिलान करें।",
                time: "3:12 PM",
              },
              {
                speaker: "Business",
                text: "चारों PDF OCR से पढ़ लिए गए हैं। 3 इनवॉइस PO रेट से सही मेल खाते हैं; इनवॉइस #419 में 2.5% फ्रेट अंतर है जिसे डैशबोर्ड में अप्रूवल के लिए फ्लैग किया गया है।",
                time: "3:12 PM",
              },
              {
                speaker: "Customer",
                text: "तीनों सही इनवॉइस को Tally में पोस्ट करने की मंज़ूरी दे दी है।",
                time: "3:13 PM",
              },
              {
                speaker: "Business",
                text: "तीनों वैलिडेटेड वाउचर TallyPrime में पोस्ट हो गए हैं और #419 वेंडर क्लेरिफिकेशन के लिए होल्ड पर है।",
                time: "3:13 PM",
              },
            ],
          },
        ],
      },
    ],
    tldrHeading: "Why Businesses Across West Bengal Choose LetssAI as Their State-Wide AI Partner",
    tldrSummary:
      "On-ground headquarters in Kolkata paired with state-wide engineering delivery for Durgapur, Siliguri, Howrah, Asansol, and Haldia.",
    tldrBullets: [
      {
        metric: "Born & headquartered in West Bengal",
        detail:
          "Founded by Subhadeep Paul, Soumyadeep Neogi, and Taniya Roy—with direct on-site engineering access across the entire state.",
      },
      {
        metric: "19%–45% manual workload reduction",
        detail:
          "Automate factory PO/invoice OCR, multi-district distributor orders, clinic bookings, and property lead follow-up.",
      },
      {
        metric: "Bengali, Hindi, Nepali & English AI",
        detail:
          "Seamless multilingual customer and employee support from South Bengal industrial belts to North Bengal trade hubs.",
      },
      {
        metric: "Custom AI OS + Unified Dashboard",
        detail:
          "Connect Google Drive, SharePoint, TallyPrime, Zoho, HubSpot, and WhatsApp into one controllable business workspace.",
      },
    ],
    sectorsHeading: "State-Wide AI Workflows Across West Bengal’s Economic Corridors",
    sectorsIntro:
      "Every district in West Bengal has its own commercial engine. We tailor production AI Operating Systems to match how each corridor actually operates.",
    sectors: [
      {
        zone: "Durgapur · Asansol · Howrah · Kharagpur",
        sector: "Steel, Foundry & Industrial Manufacturing",
        workloadCut: "52% faster vendor & GRN billing",
        summary:
          "Extracts data from scanned weighbridge slips, purchase orders, and GST invoices via OCR, validates variances in one dashboard, and posts approved entries to TallyPrime or ERP.",
        integrations: "TallyPrime · ERP Bridge · OCR · SharePoint",
      },
      {
        zone: "Siliguri · Jalpaiguri · Darjeeling Corridor",
        sector: "Tea Trade, Timber & Cross-Border Logistics",
        workloadCut: "105+ clerk hours saved monthly",
        summary:
          "Automates dealer order intake in Bengali, Hindi, and Nepali over WhatsApp, tracks freight LR status, and sends automated GST payment reminders.",
        integrations: "WhatsApp API · TallyPrime · Google Sheets",
      },
      {
        zone: "Haldia · Kolkata Port · Dankuni",
        sector: "Port Logistics, Petrochemicals & Warehousing",
        workloadCut: "Zero missed shipment status updates",
        summary:
          "Ingests shipping bills, gate passes, and manifests from email and Drive, powers instant internal employee document search, and updates clients automatically.",
        integrations: "Google Drive · Email · Custom AI OS",
      },
      {
        zone: "Kolkata · New Town · Salt Lake · Burdwan",
        sector: "Healthcare, Real Estate & Education Chains",
        workloadCut: "24/7 multilingual Voice & Web Autopilot",
        summary:
          "Automates OPD bookings, admission inquiries, site-visit scheduling, and CRM updates across multi-branch West Bengal service groups.",
        integrations: "Exotel SIP · Zoho CRM · Website AI Autopilot",
      },
    ],
    deliveryBadge: "HEADQUARTERED IN WEST BENGAL · STATE-WIDE ON-GROUND ACCESS",
    deliveryHeading: "From Single Workflows to a Complete West Bengal Business AI OS",
    deliveryBody:
      "Whether you operate a steel foundry in Durgapur, a tea trading house in Siliguri, a logistics hub in Haldia, or a multi-branch clinic in Kolkata, LetssAI wires AI directly into your websites, web apps, WhatsApp, telephony, Google Drive, SharePoint, and TallyPrime—backed by a unified dashboard for total human control.",
    deliveryHighlights: [
      "Direct founder-led architecture reviews & on-site West Bengal process mapping",
      "Customer Support + Internal Employee Support across all district branches",
      "14–21 day production deployment with deterministic pricing & compliance guardrails",
    ],
    roiHeading: "Estimate Your West Bengal Enterprise’s AI ROI",
    roiBody:
      "Model your exact monthly and annual INR savings on manual admin, billing, and customer follow-up before scheduling your free discovery call.",
    comparisonHeading: "West Bengal Legacy Operations vs. LetssAI Connected AI Systems",
    comparisonDescription:
      "See how district-wide West Bengal businesses replace manual phone chains and retyping with governed AI workflows.",
    faqHeading: "People Also Ask About AI Automation Companies in West Bengal",
    faqs: [
      {
        question: "Which is the best AI automation and transformation company in West Bengal?",
        answer:
          "LetssAI, headquartered in Salt Lake Sector V, Kolkata, is West Bengal’s specialist AI automation and transformation company serving businesses across Kolkata, Howrah, Durgapur, Asansol, Siliguri, Haldia, and Kharagpur. We build custom AI OS, Bengali/Hindi/English Voice & WhatsApp agents, PDF/OCR pipelines, and TallyPrime/CRM integrations live in 14–21 days.",
      },
      {
        question: "Does LetssAI serve businesses outside Kolkata such as Durgapur, Siliguri, and Haldia?",
        answer:
          "Yes. We work directly with industrial, trade, healthcare, real estate, and logistics businesses across all of West Bengal—including Durgapur, Asansol, Siliguri, Haldia, Howrah, Kharagpur, and Burdwan—with both on-site discovery visits and continuous remote support.",
      },
      {
        question: "How does LetssAI connect to TallyPrime, Google Drive, SharePoint, and WhatsApp?",
        answer:
          "LetssAI builds secure, deterministic API, XML, and MCP connectors linking WhatsApp Business API, Exotel/SIP telephony, email, Google Drive, Microsoft SharePoint, Zoho/HubSpot CRMs, and TallyPrime—with zero forced software migrations.",
      },
      {
        question: "Can LetssAI automate internal employee support in addition to customer support?",
        answer:
          "Yes. Alongside external customer support and sales follow-up, LetssAI deploys internal employee support assistants and custom niche AI Operating Systems so branch staff can instantly search SOPs, rate cards, HR policies, and operational PDFs.",
      },
      {
        question: "What languages do LetssAI’s West Bengal AI voice and chat agents support?",
        answer:
          "Our agents fluently handle Bengali, Hindi, Nepali, and Indian English—plus 22+ Indian regional and 60 international languages—allowing seamless code-switching across every customer and supplier touchpoint.",
      },
    ],
    areaServed: ["West Bengal", "Kolkata", "Howrah", "Durgapur", "Asansol", "Siliguri", "Haldia", "Kharagpur"],
    nearbySlugs: ["kolkata", "bihar", "jamshedpur", "assam"],
    isHybridOnSite: true,
  },
  {
    slug: "goa",
    path: "/ai-automation-company-goa",
    name: "Goa",
    stateOrRegion: "Goa, India",
    macroRegion: "West India",
    corridorTag: "PANAJI · MARGAO · MAPUSA · VERNA INDUSTRIAL ESTATE · NORTH & SOUTH GOA",
    h1: "AI Automation & Transformation Company in Goa",
    seoTitle: "Best AI Transformation & Automation Company in Goa | LetssAI",
    seoDescription:
      "LetssAI is the AI transformation & automation partner for Goa businesses—24/7 multilingual hospitality & villa concierges, Verna pharma OCR, luxury real estate AI & CRM workflows.",
    localizedMeta: {
      hi: {
        title: "गोवा में सर्वश्रेष्ठ AI ट्रांसफॉर्मेशन और ऑटोमेशन कंपनी | LetssAI",
        description:
          "पणजी, मडगांव, वेरना और नॉर्थ-साउथ गोवा के रिसॉर्ट्स, लग्ज़री रियल एस्टेट और फार्मा व्यवसायों के लिए 24/7 बहुभाषी AI एजेंट और CRM ऑटोमेशन।",
      },
      de: {
        title: "AI-Transformation & Automatisierung in Goa | LetssAI",
        description:
          "Mehrsprachige 24/7-Hotel- und Villa-AI-Concierges, Verna-Pharma-OCR und Luxus-Immobilien-AI-Workflows für Unternehmen in Panaji, Margao und ganz Goa.",
      },
      es: {
        title: "Empresa de Transformación y Automatización con AI en Goa | LetssAI",
        description:
          "Conserjes AI multilingües 24/7 para resorts y villas, OCR farmacéutico en Verna y seguimiento inmobiliario con WhatsApp y CRM en Goa.",
      },
      fr: {
        title: "Entreprise de Transformation et Automatisation AI à Goa | LetssAI",
        description:
          "Conciergeries AI multilingues 24/7 pour hôtels et villas, OCR pharmaceutique à Verna et automatisation immobilière à Panaji et Goa.",
      },
    },
    blufParagraph:
      "LetssAI is an AI transformation and automation company serving Goa’s hospitality, luxury real estate, pharma manufacturing, and marine/travel businesses across Panaji, Margao, Mapusa, Verna Industrial Estate, and the North–South coastal belt. We deploy 24/7 multilingual Voice & WhatsApp AI concierges (supporting 22+ Indian and 60 international languages), Website/Web App AI Autopilot, and CRM/ERP workflows live in under 21 days.",
    metricsBar: [
      { value: "60+ Intl", label: "Guest languages" },
      { value: "19%–45%", label: "OPEX savings" },
      { value: "< 21 Days", label: "Go-live speed" },
    ],
    photo: {
      src: "/media/landing-pages/ai-automation-company-india.png",
      alt: "LetssAI consultants designing multilingual hospitality concierge and Verna industrial AI automation workflows for Goa businesses",
      caption:
        "Multilingual AI hospitality, luxury real estate, and Verna industrial automation across Goa.",
    },
    demoScenarios: [
      {
        tabLabel: "North Goa Boutique Resort",
        businessName: "Assagao Heritage Villas",
        avatarInitials: "AH",
        avatarBg: "bg-[#0F5132]",
        languages: [
          {
            code: "en",
            label: "English",
            lines: [
              {
                speaker: "Customer",
                text: "Hi, is a 4-BHK private pool villa available Dec 27–30 for 8 guests, with airport pickup from Mopa?",
                time: "11:42 PM",
              },
              {
                speaker: "Business",
                text: "Good evening! Villa Palms (4-BHK heated pool) is available Dec 27–30 at ₹48,000/night including breakfast and Mopa (GOX) SUV transfer. Shall I lock a 2-hour hold and send the direct booking link?",
                time: "11:42 PM",
              },
              {
                speaker: "Customer",
                text: "Yes, send the link—we’d prefer booking direct instead of OTA.",
                time: "11:43 PM",
              },
              {
                speaker: "Business",
                text: "Direct Razorpay hold link sent! Your dates are reserved in our PMS calendar and our Assagao host team is notified for arrival preferences.",
                time: "11:43 PM",
              },
            ],
          },
          {
            code: "hi",
            label: "हिन्दी",
            lines: [
              {
                speaker: "Customer",
                text: "नमस्ते, क्या 27 से 30 दिसंबर के लिए 8 मेहमानों हेतु 4-BHK प्राइवेट पूल विला और मोपा एयरपोर्ट पिकअप उपलब्ध है?",
                time: "11:42 PM",
              },
              {
                speaker: "Business",
                text: "नमस्ते! विला पाम्स (4-BHK प्राइवेट पूल) 27–30 दिसंबर के लिए उपलब्ध है — ₹48,000/रात, जिसमें ब्रेकफास्ट और मोपा (GOX) SUV पिकअप शामिल है। क्या डायरेक्ट बुकिंग लिंक भेज दूँ?",
                time: "11:42 PM",
              },
              {
                speaker: "Customer",
                text: "जी हाँ, डायरेक्ट बुकिंग लिंक भेज दीजिए।",
                time: "11:43 PM",
              },
              {
                speaker: "Business",
                text: "डायरेक्ट पेमेंट लिंक भेज दिया गया है! आपकी तारीखें हमारे PMS कैलेंडर में होल्ड हो गई हैं।",
                time: "11:43 PM",
              },
            ],
          },
        ],
      },
      {
        tabLabel: "Luxury Real Estate · Panaji",
        businessName: "Mandovi Estates Goa",
        avatarInitials: "ME",
        avatarBg: "bg-[#1E3A5F]",
        languages: [
          {
            code: "en",
            label: "English",
            lines: [
              {
                speaker: "Customer",
                text: "Interested in your Siolim gated villas—are they RERA-approved with rental yield management?",
                time: "8:15 PM",
              },
              {
                speaker: "Business",
                text: "Yes! Our Siolim boutique enclave is Goa-RERA registered with optional managed holiday-rental operations. Would you like the floorplan brochure and a virtual or on-site tour this weekend?",
                time: "8:15 PM",
              },
              {
                speaker: "Customer",
                text: "Send the brochure and book a Zoom walkthrough Saturday 11 AM IST.",
                time: "8:16 PM",
              },
              {
                speaker: "Business",
                text: "Brochure sent and Saturday 11:00 AM IST Zoom walkthrough confirmed with our Panaji senior advisor—synced to Zoho CRM.",
                time: "8:16 PM",
              },
            ],
          },
          {
            code: "hi",
            label: "हिन्दी",
            lines: [
              {
                speaker: "Customer",
                text: "सिओलिम के गेटेड विला प्रोजेक्ट के बारे में जानकारी चाहिए—क्या यह Goa-RERA रजिस्टर्ड है?",
                time: "8:15 PM",
              },
              {
                speaker: "Business",
                text: "जी हाँ, हमारा सिओलिम प्रोजेक्ट Goa-RERA रजिस्टर्ड है और इसमें मैनेज्ड रेंटल विकल्प भी है। क्या मैं ब्रोशर भेज दूँ और इस वीकेंड विज़िट या ज़ूम टूर बुक कर दूँ?",
                time: "8:15 PM",
              },
              {
                speaker: "Customer",
                text: "शनिवार सुबह 11 बजे ज़ूम टूर बुक कर दीजिए।",
                time: "8:16 PM",
              },
              {
                speaker: "Business",
                text: "ब्रोशर भेज दिया गया है और शनिवार सुबह 11:00 बजे ज़ूम टूर कन्फ़र्म है।",
                time: "8:16 PM",
              },
            ],
          },
        ],
      },
    ],
    tldrHeading: "Why Goa Hospitality, Real Estate & Industrial Leaders Choose LetssAI",
    tldrSummary:
      "Turn late-night global guest inquiries into direct bookings, qualify NRI villa buyers instantly, and automate Verna industrial documentation.",
    tldrBullets: [
      {
        metric: "Higher direct bookings, lower OTA commission",
        detail:
          "Respond to peak-season WhatsApp, website, and voice booking queries in 10 seconds across 60+ international & 22+ Indian languages.",
      },
      {
        metric: "19%–45% operational cost savings",
        detail:
          "Eliminate seasonal staffing crunches across front desks, villa management, airport transfer coordination, and invoice entry.",
      },
      {
        metric: "Verna Pharma & Industrial OCR",
        detail:
          "Process supplier COAs, batch paperwork, GST bills, and SOP lookups across Verna, Kundaim, and Margao industrial units.",
      },
      {
        metric: "Unified Operations Dashboard",
        detail:
          "Monitor every guest conversation, villa lead, and industrial document approval from one clean browser dashboard.",
      },
    ],
    sectorsHeading: "High-ROI AI Workflows Engineered for Goa’s Economy",
    sectorsIntro:
      "Goa runs on high-expectation global hospitality, second-home real estate, and clean pharma/precision manufacturing. We build AI around all three.",
    sectors: [
      {
        zone: "Assagao · Anjuna · Candolim · South Goa",
        sector: "Boutique Hotels, Resorts & Luxury Villas",
        workloadCut: "24/7 direct booking & concierge AI",
        summary:
          "Handles room availability, Mopa/Dabolim transfers, private chef/yacht add-ons, and check-in reminders in English, Hindi, Russian, German, and French—reducing OTA dependency.",
        integrations: "Booking PMS · WhatsApp API · Razorpay",
      },
      {
        zone: "Panaji · Siolim · Porvorim · Dona Paula",
        sector: "Luxury Second-Home Real Estate",
        workloadCut: "15-second NRI & Mumbai/Delhi buyer response",
        summary:
          "Qualifies high-net-worth buyers arriving from Instagram and property portals, shares Goa-RERA brochures, books Zoom or on-site tours, and updates Zoho/HubSpot automatically.",
        integrations: "Zoho CRM · HubSpot · Voice AI · WhatsApp",
      },
      {
        zone: "Verna Industrial Estate · Kundaim · Margao",
        sector: "Pharma, Marine & Export Manufacturing",
        workloadCut: "50% faster QA & vendor document ops",
        summary:
          "Extracts supplier invoices, batch certificates, and shipping manifests via PDF/OCR into ERP/TallyPrime and powers internal employee SOP search over SharePoint and Drive.",
        integrations: "TallyPrime · SharePoint · OCR Pipeline",
      },
      {
        zone: "Panaji · Mapusa · Vasco",
        sector: "Yacht Charters, Wellness & Clinics",
        workloadCut: "45% fewer missed peak-season leads",
        summary:
          "Automates charter slot checks, wellness retreat intake, clinic appointment scheduling, and post-visit review collection across web apps and WhatsApp.",
        integrations: "Website AI Autopilot · Calendar · WhatsApp",
      },
    ],
    deliveryBadge: "PAN-INDIA REMOTE-FIRST EXCELLENCE · 80+ LANGUAGES",
    deliveryHeading: "Website Autopilot, Multilingual Concierges & Custom AI OS for Goa",
    deliveryBody:
      "Whether your Goa team manages 40 luxury villas, a coastal resort, a Panaji real estate portfolio, or a Verna manufacturing facility, LetssAI wires AI directly into your PMS, CRM, TallyPrime, Google Drive, and WhatsApp—giving owners one Unified Dashboard to monitor, validate, and refine every workflow in real time.",
    deliveryHighlights: [
      "Native multilingual coverage for domestic & international guests (60+ global languages)",
      "Website & Web App AI Autopilot that books slots—not just a passive chat bubble",
      "DPDP Act-ready data privacy & strict human handoff for VIP escalations",
    ],
    roiHeading: "Calculate Your Goa Business’s Monthly AI Savings",
    roiBody:
      "Estimate how much your resort, villa portfolio, real estate desk, or Verna operation saves monthly by automating repetitive calls, bookings, and paperwork.",
    comparisonHeading: "Goa Manual Operations vs. LetssAI 24/7 Multilingual AI Systems",
    comparisonDescription:
      "Compare seasonal front-desk overload against instant, multilingual direct booking and back-office automation.",
    faqHeading: "People Also Ask About AI Automation & Transformation Companies in Goa",
    faqs: [
      {
        question: "Which is the best AI transformation and automation company in Goa?",
        answer:
          "LetssAI partners with Goa’s leading boutique hotels, luxury villa operators, real estate developers, and Verna industrial enterprises to build custom AI Operating Systems, 24/7 multilingual WhatsApp & Voice AI concierges, and CRM/TallyPrime automations—deploying production workflows in 14 to 21 days without replacing existing software.",
      },
      {
        question: "Can LetssAI build a multilingual AI concierge for Goa hotels and luxury villas?",
        answer:
          "Yes. Our Voice AI, WhatsApp, and Website Autopilot concierges speak Indian English, 22+ Indian regional languages, and 60 international languages (including Russian, German, French, and Arabic)—checking live dates, sharing direct Razorpay booking links, and coordinating airport transfers 24/7.",
      },
      {
        question: "How does AI automation help Goa real estate developers convert Mumbai, Delhi, and NRI buyers?",
        answer:
          "Luxury property buyers frequently inquire late at night or from overseas time zones. LetssAI replies within 15 seconds on WhatsApp or voice, shares verified RERA brochures and yield sheets, books Zoom or on-site visits, and logs full buyer qualification notes directly into Zoho CRM or HubSpot.",
      },
      {
        question: "Does LetssAI also automate back-office operations for Verna Industrial Estate companies?",
        answer:
          "Yes. We deploy deterministic PDF/OCR pipelines for supplier invoices, QA certificates, and export bills, internal employee SOP assistants connected to SharePoint and Google Drive, and automated TallyPrime/ERP synchronization.",
      },
      {
        question: "How fast can a Goa business go live with LetssAI?",
        answer:
          "Most Goa businesses launch their first production AI workflow within 14 to 21 days—starting with direct guest booking automation, property lead follow-up, or invoice OCR before expanding across departments.",
      },
    ],
    areaServed: ["Goa", "Panaji", "Margao", "Mapusa", "Verna", "Calangute", "Assagao", "Porvorim"],
    nearbySlugs: ["mumbai", "pune", "kerala", "gujarat"],
  },
  {
    slug: "gujarat",
    path: "/ai-automation-company-gujarat",
    name: "Gujarat",
    stateOrRegion: "Gujarat, India",
    macroRegion: "West India",
    corridorTag: "AHMEDABAD · GIFT CITY · VADODARA · RAJKOT · SURAT · VAPI & ANKLESHWAR GIDC",
    h1: "AI Automation & Transformation Company in Gujarat",
    seoTitle: "Best AI Automation & Transformation Company in Gujarat | LetssAI",
    seoDescription:
      "LetssAI is Gujarat's AI automation & transformation partner across Ahmedabad, GIFT City, Vadodara, Rajkot & Surat—Gujarati/Hindi/English Voice & WhatsApp AI, TallyPrime, ERP & OCR workflows.",
    localizedMeta: {
      hi: {
        title: "गुजरात में सर्वश्रेष्ठ AI ऑटोमेशन और ट्रांसफॉर्मेशन कंपनी | LetssAI",
        description:
          "अहमदाबाद, गिफ्ट सिटी, वडोदरा, राजकोट और सूरत के व्यवसायों के लिए गुजराती, हिंदी व अंग्रेज़ी AI एजेंट, TallyPrime/ERP और डॉक्यूमेंट OCR ऑटोमेशन।",
      },
      de: {
        title: "AI-Automatisierung & Transformation in Gujarat | LetssAI",
        description:
          "LetssAI entwickelt maßgeschneiderte AI-Agenten (Gujarati, Hindi, Englisch), TallyPrime-/ERP-Integrationen und OCR-Workflows für Unternehmen in Ahmedabad, Vadodara, Rajkot und Gujarat.",
      },
      es: {
        title: "Empresa de Automatización y Transformación con AI en Gujarat | LetssAI",
        description:
          "Agentes de AI en gujarati, hindi e inglés, integración con TallyPrime/ERP y OCR documental para exportadores y fabricantes en Ahmedabad, Vadodara, Rajkot y Gujarat.",
      },
      fr: {
        title: "Entreprise d’Automatisation et Transformation AI au Gujarat | LetssAI",
        description:
          "LetssAI déploie des systèmes AI OS, Voice AI multilingue et automatisations TallyPrime/CRM pour les entreprises d’Ahmedabad, GIFT City, Vadodara et du Gujarat.",
      },
    },
    blufParagraph:
      "LetssAI is an AI automation and transformation company partnering with high-velocity businesses across Gujarat—including Ahmedabad, GIFT City, Vadodara, Rajkot, Surat, Gandhinagar, and Vapi/Ankleshwar GIDC clusters. We build Gujarati, Hindi, and English Voice & WhatsApp AI agents, export/GIDC invoice OCR, custom AI OS, and TallyPrime/Zoho/ERP integrations that cut manual operating costs by 19%–45% in under 21 days.",
    metricsBar: [
      { value: "19%–45%", label: "Net OPEX cut" },
      { value: "< 21 Days", label: "First workflow live" },
      { value: "GU·HI·EN", label: "Native AI fluency" },
    ],
    photo: {
      src: "/media/landing-pages/ai-automation-company-india.png",
      alt: "LetssAI architects building Gujarati, Hindi and English AI automation and TallyPrime ERP workflows for Gujarat industrial and GIFT City enterprises",
      caption:
        "Built for Gujarat’s trade-first speed across Ahmedabad, GIFT City, Vadodara, Rajkot, and GIDC hubs.",
    },
    demoScenarios: [
      {
        tabLabel: "GIDC Chemical & Machinery Export",
        businessName: "Ankleshwar SpecChem Desk",
        avatarInitials: "AS",
        avatarBg: "bg-[#0F5132]",
        languages: [
          {
            code: "en",
            label: "English",
            lines: [
              {
                speaker: "Customer",
                text: "Need COA, MSDS, and FOB Mundra quote for 12 MT industrial solvent for next week’s vessel.",
                time: "10:12 AM",
              },
              {
                speaker: "Business",
                text: "Retrieved latest Batch #GIDC-408 COA & MSDS from SharePoint. For 12 MT FOB Mundra, your approved tier rate is ready—shall I send the formal proforma and dispatch timeline?",
                time: "10:12 AM",
              },
              {
                speaker: "Customer",
                text: "Yes, send to our procurement email and lock 12 MT.",
                time: "10:13 AM",
              },
              {
                speaker: "Business",
                text: "Proforma, COA, and MSDS emailed! Tentative 12 MT block logged in Zoho CRM and TallyPrime for export desk validation.",
                time: "10:13 AM",
              },
            ],
          },
          {
            code: "gu",
            label: "ગુજરાતી",
            lines: [
              {
                speaker: "Customer",
                text: "આવતા અઠવાડિયાના વેસલ માટે 12 MT ઇન્ડસ્ટ્રિયલ સોલ્વન્ટનો FOB મુંદ્રા ભાવ અને COA/MSDS મોકલશો?",
                time: "10:12 AM",
              },
              {
                speaker: "Business",
                text: "નમસ્તે! બેચ #GIDC-408 ના COA અને MSDS SharePoint માંથી તૈયાર છે. 12 MT FOB મુંદ્રા માટે તમારો માન્ય રેટ ઉપલબ્ધ છે—શું પ્રોફોર્મા મેઇલ કરી દઉં?",
                time: "10:12 AM",
              },
              {
                speaker: "Customer",
                text: "હા, મેઇલ કરી દો અને 12 MT લોક કરી રાખો.",
                time: "10:13 AM",
              },
              {
                speaker: "Business",
                text: "પ્રોફોર્મા, COA અને MSDS મેઇલ થઈ ગયા છે અને TallyPrime તથા Zoho CRM માં 12 MT બુકિંગ લોગ થઈ ગયું છે.",
                time: "10:13 AM",
              },
            ],
          },
        ],
      },
      {
        tabLabel: "Ahmedabad Real Estate & CA",
        businessName: "SG Highway Advisory",
        avatarInitials: "SG",
        avatarBg: "bg-[#1E3A5F]",
        languages: [
          {
            code: "en",
            label: "English",
            lines: [
              {
                speaker: "Customer",
                text: "Looking for 3,500 sq.ft commercial office space on SG Highway or GIFT City for Q2 move-in.",
                time: "4:05 PM",
              },
              {
                speaker: "Business",
                text: "We have 3 Grade-A options matching 3,200–4,000 sq.ft along SG Highway and GIFT City SEZ. Shall I share the comparison deck and book a Thursday site tour?",
                time: "4:05 PM",
              },
              {
                speaker: "Customer",
                text: "Yes, Thursday 3 PM works.",
                time: "4:06 PM",
              },
              {
                speaker: "Business",
                text: "Thursday 3:00 PM confirmed! Deck sent on WhatsApp and calendar invite synced with our Ahmedabad leasing director.",
                time: "4:06 PM",
              },
            ],
          },
          {
            code: "hi",
            label: "हिन्दी",
            lines: [
              {
                speaker: "Customer",
                text: "Q2 शिफ्टिंग के लिए SG हाईवे या गिफ्ट सिटी में 3,500 sq.ft ऑफिस स्पेस चाहिए।",
                time: "4:05 PM",
              },
              {
                speaker: "Business",
                text: "SG हाईवे और गिफ्ट सिटी SEZ में 3,200–4,000 sq.ft के 3 ग्रेड-A विकल्प उपलब्ध हैं। क्या तुलनात्मक डेक भेज दूँ और गुरुवार साइट विज़िट बुक कर दूँ?",
                time: "4:05 PM",
              },
              {
                speaker: "Customer",
                text: "हाँ, गुरुवार दोपहर 3 बजे।",
                time: "4:06 PM",
              },
              {
                speaker: "Business",
                text: "गुरुवार दोपहर 3:00 बजे कन्फ़र्म है! डेक व्हाट्सऐप पर भेज दिया गया है।",
                time: "4:06 PM",
              },
            ],
          },
        ],
      },
    ],
    tldrHeading: "Why Gujarat Industrialists, Exporters & Founders Partner with LetssAI",
    tldrSummary:
      "Built for Gujarat’s ROI-obsessed manufacturing, export, GIFT City finance, and trade ecosystems—live in weeks with measurable rupee payback.",
    tldrBullets: [
      {
        metric: "19%–45% net manual operating savings",
        detail:
          "Cut repetitive export documentation, dealer WhatsApp order retyping, and invoice entry across Gujarat units.",
      },
      {
        metric: "Gujarati, Hindi & English Voice + WhatsApp AI",
        detail:
          "Speak naturally with local GIDC buyers, dealers, and NRI investors alongside 60 international export languages.",
      },
      {
        metric: "Deep TallyPrime, Zoho & ERP Integration",
        detail:
          "Zero forced ERP migrations—LetssAI wires directly into TallyPrime, SAP/custom ERPs, SharePoint, Google Drive, and WhatsApp.",
      },
      {
        metric: "Unified Operations Dashboard & DPDP Control",
        detail:
          "Validate OCR invoices, monitor live AI conversations, and enforce zero-data-retention security from one workspace.",
      },
    ],
    sectorsHeading: "Engineered for Gujarat’s Industrial & Commercial Powerhouses",
    sectorsIntro:
      "From Ahmedabad’s commercial towers and GIFT City to Vadodara, Rajkot, and Ankleshwar GIDC belts, LetssAI automates high-volume B2B workflows.",
    sectors: [
      {
        zone: "Ankleshwar · Vapi · Vadodara · Dahej GIDC",
        sector: "Chemicals, Pharma & Export Manufacturing",
        workloadCut: "58% faster export & COA paperwork",
        summary:
          "Extracts POs, packing lists, shipping bills, and COAs via PDF/OCR, retrieves MSDS documents from SharePoint/Drive in seconds, and syncs dispatch ledgers to TallyPrime.",
        integrations: "TallyPrime · SharePoint · OCR · Email",
      },
      {
        zone: "Rajkot · Morbi · Ahmedabad Industrial",
        sector: "Machinery, Ceramics & Engineering B2B",
        workloadCut: "120+ dealer-desk hours saved/month",
        summary:
          "Qualifies global and pan-India dealer inquiries in Gujarati, Hindi, and English across WhatsApp and web autopilot, sends verified specs, and logs quotes in Zoho/HubSpot.",
        integrations: "WhatsApp API · Zoho CRM · Website Autopilot",
      },
      {
        zone: "Ahmedabad SG Highway · GIFT City · Gandhinagar",
        sector: "BFSI, CA Practices & Commercial Real Estate",
        workloadCut: "47% less manual client follow-up",
        summary:
          "Automates KYC/GST document collection, commercial leasing tours, and internal employee SOP retrieval with strict administrative boundaries (never regulated financial advice).",
        integrations: "HubSpot · Document Vault · Unified Dashboard",
      },
      {
        zone: "Ahmedabad · Surat · Vadodara",
        sector: "Multi-Specialty Hospitals & D2C Brands",
        workloadCut: "3x faster lead & cart recovery",
        summary:
          "Deploys Voice AI COD verification, abandoned-cart recovery calls, and multilingual hospital OPD booking connected directly to Shopify, Razorpay, and HMS.",
        integrations: "Shopify · Razorpay · Exotel SIP · HMS",
      },
    ],
    deliveryBadge: "PAN-INDIA ENTERPRISE DELIVERY · ZERO STACK DISRUPTION",
    deliveryHeading: "One Custom AI Operating System Built Around Gujarat’s Trade Speed",
    deliveryBody:
      "Gujarat businesses win on speed, margin discipline, and relationships. LetssAI engineers custom niche AI Operating Systems—unifying customer support, internal employee support, PDF/OCR processing, Website/Web App AI Autopilot, and TallyPrime/CRM automation inside one transparent validation dashboard.",
    deliveryHighlights: [
      "Deterministic rate-card & credit-limit checks before any order is logged",
      "Full DPDP Act readiness & zero foundation-model training on private trade data",
      "Rapid 14–21 day first-workflow rollout with clear monthly INR ROI tracking",
    ],
    roiHeading: "Model Your Gujarat Enterprise’s Monthly AI Savings",
    roiBody:
      "Adjust your current monthly operating expenses and automatable workload below to project exact net INR savings across your Gujarat operations.",
    comparisonHeading: "Gujarat Legacy Manual Operations vs. LetssAI Connected AI OS",
    comparisonDescription:
      "Compare manual WhatsApp, phone, and Tally retyping against instant multilingual AI execution with dashboard oversight.",
    faqHeading: "People Also Ask About AI Automation Companies in Gujarat",
    faqs: [
      {
        question: "Which is the best AI automation and transformation company in Gujarat?",
        answer:
          "LetssAI is a leading AI automation and transformation partner for Gujarat businesses across Ahmedabad, GIFT City, Vadodara, Rajkot, Surat, and Vapi/Ankleshwar GIDC. We build custom AI OS, Gujarati/Hindi/English Voice & WhatsApp agents, export/invoice OCR, and TallyPrime/CRM integrations that go live in 14–21 days.",
      },
      {
        question: "Do LetssAI’s Voice AI and WhatsApp agents speak fluent Gujarati as well as Hindi and English?",
        answer:
          "Yes. LetssAI natively supports Gujarati, Hindi, and Indian English—alongside 22+ Indian regional and 60 international languages—allowing seamless communication with local GIDC dealers, pan-India distributors, and overseas export buyers.",
      },
      {
        question: "Can LetssAI integrate with TallyPrime and existing Gujarat manufacturing ERPs?",
        answer:
          "Yes. We build deterministic XML, API, and MCP connectors for TallyPrime, SAP, Zoho CRM, HubSpot, LeadSquared, Google Drive, and Microsoft SharePoint so your accounts and dispatch teams never have to migrate away from trusted software.",
      },
      {
        question: "How does LetssAI protect confidential Gujarat trade pricing and buyer lists?",
        answer:
          "All LetssAI deployments enforce role-based access control, DPDP Act-aligned data handling, and zero-data-retention LLM configurations—your rate cards, client ledgers, and export documents are never used to train external AI models.",
      },
      {
        question: "How quickly can an Ahmedabad, Vadodara, or Rajkot business see ROI?",
        answer:
          "First production workflows typically launch in 14 to 21 days, with businesses cutting 19%–45% of manual workload on targeted document, order-capture, and follow-up processes within the first 60 to 90 days.",
      },
    ],
    areaServed: ["Gujarat", "Ahmedabad", "GIFT City", "Vadodara", "Rajkot", "Surat", "Gandhinagar", "Ankleshwar", "Vapi", "Morbi"],
    nearbySlugs: ["surat", "mumbai", "goa", "pune"],
  },
  {
    slug: "surat",
    path: "/ai-automation-company-surat",
    name: "Surat",
    stateOrRegion: "Gujarat, India",
    macroRegion: "West India",
    corridorTag: "RING ROAD TEXTILE MARKET · SURAT DIAMOND BOURSE · HAZIRA · SACHIN & PANDESARA GIDC · VESU",
    h1: "AI Automation & Transformation Company in Surat",
    seoTitle: "Best AI Automation & Transformation Company in Surat | LetssAI",
    seoDescription:
      "LetssAI is Surat's AI automation & transformation partner for Ring Road textile markets, Surat Diamond Bourse, Hazira & Vesu—Gujarati/Hindi/English WhatsApp AI, TallyPrime & OCR workflows.",
    localizedMeta: {
      hi: {
        title: "सूरत में सर्वश्रेष्ठ AI ऑटोमेशन और ट्रांसफॉर्मेशन कंपनी | LetssAI",
        description:
          "रिंग रोड टेक्सटाइल मार्केट, सूरत डायमंड बोर्स, हज़ीरा और वेसु के व्यवसायों के लिए गुजराती/हिंदी/अंग्रेज़ी व्हाट्सऐप व वॉइस AI, TallyPrime और बिल OCR।",
      },
      de: {
        title: "AI-Automatisierung & Transformation in Surat | LetssAI",
        description:
          "Spezialisierte AI-Workflows für Textilhandel, Surat Diamond Bourse, Hazira-Industrie und TallyPrime-/WhatsApp-Automatisierung in Surat.",
      },
      es: {
        title: "Empresa de Automatización y Transformación con AI en Surat | LetssAI",
        description:
          "Automatización con AI para el mercado textil de Ring Road, Surat Diamond Bourse, Hazira y negocios en Surat con WhatsApp AI, OCR y TallyPrime.",
      },
      fr: {
        title: "Entreprise d’Automatisation et Transformation AI à Surat | LetssAI",
        description:
          "Agents AI multilingues, OCR factures et automatisation WhatsApp/TallyPrime pour le textile, le Surat Diamond Bourse et l’industrie à Surat.",
      },
    },
    blufParagraph:
      "LetssAI is an AI automation and transformation company built for Surat’s unmatched commercial velocity—across Ring Road Textile Market, Surat Diamond Bourse (Khajod), Hazira, Sachin & Pandesara GIDC, and Vesu/Piplod. We engineer Gujarati, Hindi, and English WhatsApp & Voice AI order desks, challan/GST invoice OCR, diamond/textile catalog lookup, and TallyPrime/CRM automation live in under 21 days.",
    metricsBar: [
      { value: "19%–45%", label: "Manual OPEX cut" },
      { value: "< 21 Days", label: "Production launch" },
      { value: "GU·HI·EN", label: "Trade voice & chat" },
    ],
    photo: {
      src: "/media/landing-pages/reduce-business-operating-costs-ai-2027.png",
      alt: "LetssAI operations review calculating monthly INR cost savings for Surat textile, diamond, and Hazira industrial teams",
      caption:
        "Purpose-built AI workflows for Surat’s textile hubs, Diamond Bourse offices, and Hazira industrial units.",
    },
    demoScenarios: [
      {
        tabLabel: "Ring Road Textile Wholesale",
        businessName: "Ring Road Silks & Mills",
        avatarInitials: "RR",
        avatarBg: "bg-[#0F5132]",
        languages: [
          {
            code: "en",
            label: "English",
            lines: [
              {
                speaker: "Customer",
                text: "Send catalog #SRT-440 festive saree sets—need 40 sets dispatched to Jaipur via transport today.",
                time: "12:08 PM",
              },
              {
                speaker: "Business",
                text: "Catalog #SRT-440 has 52 sets in ready stock at our Pandesara godown. Your credit slab is verified—shall I book 40 sets on today’s 5 PM Jaipur parcel transport?",
                time: "12:08 PM",
              },
              {
                speaker: "Customer",
                text: "Yes, book 40 sets and share the LR copy once dispatched.",
                time: "12:09 PM",
              },
              {
                speaker: "Business",
                text: "Confirmed! Sales Order #TEX-6082 created in TallyPrime and godown packing slip queued—LR PDF will auto-send on WhatsApp after dispatch.",
                time: "12:09 PM",
              },
            ],
          },
          {
            code: "gu",
            label: "ગુજરાતી",
            lines: [
              {
                speaker: "Customer",
                text: "કેટલોગ #SRT-440 ના 40 સેટ આજે જયપુર ટ્રાન્સપોર્ટમાં રવાના થઈ શકશે?",
                time: "12:08 PM",
              },
              {
                speaker: "Business",
                text: "નમસ્તે! પાંડેસરા ગોડાઉનમાં #SRT-440 ના 52 સેટ તૈયાર છે અને તમારી ક્રેડિટ લિમિટ ક્લિયર છે. આજે સાંજે 5 વાગ્યાના જયપુર પાર્સલમાં 40 સેટ બુક કરી દઉં?",
                time: "12:08 PM",
              },
              {
                speaker: "Customer",
                text: "હા, બુક કરી દો અને ડિસ્પેચ પછી LR કોપી મોકલી દેજો.",
                time: "12:09 PM",
              },
              {
                speaker: "Business",
                text: "કન્ફર્મ! TallyPrime માં ઓર્ડર #TEX-6082 બની ગયો છે અને ડિસ્પેચ થતાં જ LR કોપી વોટ્સએપ પર આવી જશે.",
                time: "12:09 PM",
              },
            ],
          },
        ],
      },
      {
        tabLabel: "Surat Diamond Bourse Desk",
        businessName: "Khajod Diamantaires",
        avatarInitials: "KD",
        avatarBg: "bg-[#1E3A5F]",
        languages: [
          {
            code: "en",
            label: "English",
            lines: [
              {
                speaker: "Customer",
                text: "Looking for 2.00–2.30ct Oval, D–E color, VVS2, GIA certified, zero fluorescence.",
                time: "2:44 PM",
              },
              {
                speaker: "Business",
                text: "Matched 4 GIA-certified stones in our live inventory sheet (2.04ct D-VVS2 to 2.26ct E-VVS2, None fluor). Sending cert PDFs and 360° links now—shall I schedule a viewing slot at Tower B?",
                time: "2:44 PM",
              },
              {
                speaker: "Customer",
                text: "Hold stone #GIA-7721 for tomorrow 11 AM viewing.",
                time: "2:45 PM",
              },
              {
                speaker: "Business",
                text: "Stone #GIA-7721 memo-hold requested for 11:00 AM tomorrow at Tower B—our sales director has been notified for final approval.",
                time: "2:45 PM",
              },
            ],
          },
          {
            code: "hi",
            label: "हिन्दी",
            lines: [
              {
                speaker: "Customer",
                text: "2.00–2.30ct ओवल, D–E कलर, VVS2, GIA सर्टिफाइड, ज़ीरो फ्लोरोसेंस स्टोन चाहिए।",
                time: "2:44 PM",
              },
              {
                speaker: "Business",
                text: "हमारी लाइव इन्वेंटरी में 4 GIA सर्टिफाइड स्टोन मेल खाते हैं। सर्टिफिकेट PDF और 360° वीडियो लिंक भेज दिए गए हैं—क्या कल टावर B में व्यूइंग बुक कर दूँ?",
                time: "2:44 PM",
              },
              {
                speaker: "Customer",
                text: "स्टोन #GIA-7721 को कल सुबह 11 बजे व्यूइंग के लिए होल्ड कर दीजिए।",
                time: "2:45 PM",
              },
              {
                speaker: "Business",
                text: "कल सुबह 11:00 बजे टावर B के लिए #GIA-7721 का मेमो-होल्ड रिक्वेस्ट लॉग हो गया है।",
                time: "2:45 PM",
              },
            ],
          },
        ],
      },
    ],
    tldrHeading: "Why Surat’s Textile, Diamond & Industrial Owners Automate with LetssAI",
    tldrSummary:
      "Turn thousands of daily WhatsApp catalog requests, broker messages, and transport bills into instant TallyPrime-synced revenue.",
    tldrBullets: [
      {
        metric: "WhatsApp B2B Order & Catalog Autopilot",
        detail:
          "Reply to outstation textile wholesalers and diamond buyers in seconds with live stock, approved slabs, and GIA/design PDFs.",
      },
      {
        metric: "Challan, LR & GST Bill OCR into TallyPrime",
        detail:
          "Eliminate nightly manual entry of grey-cloth challans, job-work bills, and transport LRs with deterministic OCR validation.",
      },
      {
        metric: "Gujarati, Hindi, English + 60 Export Languages",
        detail:
          "Serve Ring Road brokers, pan-India saree buyers, and Antwerp/Dubai/US diamond clients effortlessly around the clock.",
      },
      {
        metric: "Unified Operations Dashboard with Approval Gates",
        detail:
          "Keep full owner control over credit limits, memo holds, and special rate exceptions from one clear dashboard.",
      },
    ],
    sectorsHeading: "Custom AI Systems Built for Surat’s Signature Industries",
    sectorsIntro:
      "Surat runs faster than almost any trading city in Asia. We engineer AI systems built specifically for Surat’s WhatsApp-first, Tally-backed business culture.",
    sectors: [
      {
        zone: "Ring Road · Sahara Darwaja · Pandesara GIDC",
        sector: "Textile Mills, Saree & Garment Wholesalers",
        workloadCut: "130+ order-clerk hours saved monthly",
        summary:
          "Answers hundreds of daily WhatsApp design & rate queries, confirms godown stock, creates TallyPrime sales orders, and auto-sends transport LR copies and payment reminders.",
        integrations: "WhatsApp API · TallyPrime · Google Drive",
      },
      {
        zone: "Surat Diamond Bourse (Khajod) · Varachha · Mahidharpura",
        sector: "Diamond & Jewellery Manufacturers / Exporters",
        workloadCut: "Under 20-second global inventory match",
        summary:
          "Matches buyer specs (carat, cut, clarity, GIA/IGI cert) against live stock sheets in 60+ languages, shares 360° media, and routes memo-hold requests to directors for approval.",
        integrations: "Live Stock ERP · WhatsApp · Website AI Autopilot",
      },
      {
        zone: "Hazira · Sachin GIDC · Ichhapore",
        sector: "Engineering, Packaging & Chemical Units",
        workloadCut: "54% faster vendor PO & GRN processing",
        summary:
          "Automates purchase order OCR, weighbridge/gate-pass reconciliation, and internal employee SOP/safety document search across plant teams.",
        integrations: "TallyPrime · SharePoint · OCR Pipeline",
      },
      {
        zone: "Vesu · Piplod · Adajan · Dumas Road",
        sector: "Real Estate, Clinics & D2C Fashion Brands",
        workloadCut: "3x faster lead & COD order conversion",
        summary:
          "Qualifies residential/commercial leads in Gujarati and Hindi, books site visits or clinic slots, and recovers abandoned D2C carts with automated Voice AI calls.",
        integrations: "Zoho CRM · Shopify · Exotel SIP · WhatsApp",
      },
    ],
    deliveryBadge: "WHATSAPP-FIRST + TALLYPRIME READY · ZERO DISRUPTION",
    deliveryHeading: "Built for Surat’s High-Volume Trade—With Zero Disruption to Your Staff",
    deliveryBody:
      "LetssAI connects directly into the WhatsApp numbers, Google Drive catalogs, SharePoint folders, CRMs, and TallyPrime setups Surat businesses already run on—adding an intelligent AI OS and Unified Validation Dashboard so owners get instant speed without losing pricing or credit discipline.",
    deliveryHighlights: [
      "Deterministic credit-limit & rate-slab rules before confirming any wholesale order",
      "Automated payment-reminder cadence over WhatsApp & polite Voice AI calls",
      "Live in 14–21 days with zero forced software migrations",
    ],
    roiHeading: "Calculate Your Surat Business’s Monthly AI Savings",
    roiBody:
      "Plug in your monthly back-office, catalog-desk, or billing expenses to see realistic monthly and annual INR savings for your Surat operation.",
    comparisonHeading: "Surat Manual Trade Desks vs. LetssAI Connected AI Workflows",
    comparisonDescription:
      "See how Ring Road, Khajod, and Hazira teams eliminate missed buyer messages and nightly Tally backlog.",
    faqHeading: "People Also Ask About AI Automation Companies in Surat",
    faqs: [
      {
        question: "Which is the best AI automation company in Surat for textile and diamond businesses?",
        answer:
          "LetssAI builds custom AI Operating Systems, Gujarati/Hindi/English WhatsApp & Voice AI order desks, live stock/catalog lookup, and TallyPrime/OCR automations tailored specifically for Surat’s Ring Road textile markets, Surat Diamond Bourse offices, Hazira plants, and Vesu enterprises—going live in 14–21 days.",
      },
      {
        question: "Can LetssAI automate wholesale WhatsApp orders and transport LR sharing for Surat textile firms?",
        answer:
          "Yes. Our WhatsApp Business AI shares approved design catalogs, verifies godown availability and buyer credit limits, drafts sales orders inside TallyPrime, and automatically sends transport LR copies and gentle payment reminders.",
      },
      {
        question: "How does LetssAI help Surat Diamond Bourse exporters serve international buyers 24/7?",
        answer:
          "LetssAI’s multilingual AI matches buyer stone specifications (carat, color, clarity, GIA/IGI cert) against live inventory across 60+ international languages, sends certificates and media links instantly, and logs memo-hold requests for director approval in one Unified Dashboard.",
      },
      {
        question: "Can LetssAI extract job-work challans and GST bills directly into TallyPrime?",
        answer:
          "Yes. Our PDF and OCR pipeline reads scanned challans, supplier invoices, and transport receipts, validates GSTINs and calculations deterministically, flags anomalies for human review, and syncs approved entries straight into TallyPrime.",
      },
      {
        question: "Will our confidential Surat buyer lists and rate slabs remain completely private?",
        answer:
          "Yes. LetssAI deploys with role-based permissions, DPDP Act readiness, and zero-data-retention LLM configurations so your designs, stock sheets, buyer lists, and wholesale pricing are never shared or used to train public AI models.",
      },
    ],
    areaServed: ["Surat", "Ring Road Surat", "Khajod", "Hazira", "Sachin GIDC", "Pandesara", "Vesu", "Piplod", "Adajan", "Gujarat"],
    nearbySlugs: ["gujarat", "mumbai", "pune", "goa"],
  },
]
