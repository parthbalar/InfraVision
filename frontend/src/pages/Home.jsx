import React, { useEffect, useState, createContext, useContext } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ShieldAlert,
  ClipboardCheck,
  CircleDollarSign,
  History,
  ScanText,
  BrainCircuit,
  Zap,
  TrendingUp,
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
  Send,
  ArrowRight
} from "lucide-react";

/* ============================================================
   Single-file multi-language Home page (English / Hindi / Assamese)
   - All text translated into three languages (Formal Government tone)
   - Language selector button beside Login
   - No external files required
   - UI preserved exactly as original
   ============================================================ */

/* ----------------- Language Context & Translations ----------------- */
const LanguageContext = createContext();

const translations = {
  en: {
    language_btn: "Language",
    // Hero
    hero_tag: "✨ AI-Powered Government Tech",
    hero_title_1: "DPR Analysis &",
    hero_title_2: "Risk Prediction",
    hero_desc:
      "Revolutionizing public infrastructure planning. Upload Detailed Project Reports and let our AI predict risks, validate costs, and ensure compliance in seconds.",
    start_analysis: "Start Analysis",
    watch_demo: "Watch Demo",

    // Stats
    stats: [
      {
        label: "Processing Speed",
        value: "95%",
        suffix: "Faster",
        desc: "Compared to manual scrutiny",
      },
      {
        label: "Cost Optimization",
        value: "15%",
        suffix: "Avg. Savings",
        desc: "By detecting inflation",
      },
      {
        label: "Accuracy Rate",
        value: "99.8%",
        suffix: "Precision",
        desc: "In compliance checks",
      },
    ],

    // Features (titles + descriptions)
    features: [
      {
        title: "Automated Risk Scoring",
        desc: "Instant AI-generated risk scores (0-100) analyzing financial, technical, and operational parameters.",
      },
      {
        title: "Regulatory Compliance",
        desc: "Auto-verify DPR adherence to CPWD norms, environmental guidelines, and government statutory requirements.",
      },
      {
        title: "Cost Anomaly Detection",
        desc: "Identify inflated estimates or budget discrepancies by comparing unit rates with historical market data.",
      },
      {
        title: "Historical Benchmarking",
        desc: "Compare current project metrics against a database of past projects to predict timeline slippages.",
      },
      {
        title: "Smart Document Parsing",
        desc: "Extract structured data from unstructured PDF/Word DPRs using NLP to feed the analysis engine.",
      },
      {
        title: "Decision Support System",
        desc: "Actionable recommendations for approval authorities to approve, reject, or request modifications.",
      },
    ],

    // About / Workflow
    about_title: "Streamlining Government Infrastructure Approval",
    about_desc:
      "Detailed Project Reports (DPRs) are the backbone of development, yet 40% face rejection due to compliance errors. Our system bridges the gap between technical planning and administrative approval.",
    workflow: [
      { id: 1, title: "Upload DPR", desc: "Upload PDF/Excel files securely." },
      { id: 2, title: "AI Extraction", desc: "OCR & NLP extract key data points." },
      { id: 3, title: "Risk Analysis", desc: "Engine checks norms & costs." },
      { id: 4, title: "Final Report", desc: "Download detailed risk assessment." },
    ],

    // Contact
    contact_title: "Get in Touch",
    contact_desc: "Interested in deploying this system? Contact our team.",
    contact_email: "support@dpr-ai.gov.in",
    contact_phone: "+91 11-2301-XXXX",
    contact_location: "Civil Lines, New Delhi",
    form_name: "Full Name",
    form_email: "Official Email",
    form_message: "Message",
    send_request: "Send Request",
  },

  hi: {
    language_btn: "भाषा",
    // Hero
    hero_tag: "✨ एआई-संचालित सरकारी प्रौद्योगिकी",
    hero_title_1: "डीपीआर विश्लेषण एवं",
    hero_title_2: "जोखिम पूर्वानुमान",
    hero_desc:
      "सार्वजनिक अवसंरचना योजना में क्रांति। विस्तृत प्रोजेक्ट रिपोर्ट (DPR) अपलोड करें और हमारा एआई सेकंडों में जोखिम का अनुमान लगाएगा, लागत सत्यापित करेगा और अनुपालन की जाँच करेगा।",
    start_analysis: "विश्लेषण प्रारम्भ करें",
    watch_demo: "डेमो देखें",

    // Stats
    stats: [
      {
        label: "प्रोसेसिंग स्पीड",
        value: "95%",
        suffix: "तेज़",
        desc: "मैन्युअल जाँच की तुलना में",
      },
      {
        label: "लागत अनुकूलन",
        value: "15%",
        suffix: "औसत बचत",
        desc: "मुद्रास्फीति का पता लगाकर",
      },
      {
        label: "सटीकता दर",
        value: "99.8%",
        suffix: "पुष्टता",
        desc: "अनुपालन जाँच में",
      },
    ],

    // Features
    features: [
      {
        title: "स्वचालित जोखिम स्कोरिंग",
        desc: "वित्तीय, तकनीकी और परिचालन पैरामीटर का विश्लेषण कर तात्कालिक एआई-जनित जोखिम स्कोर (0-100)।",
      },
      {
        title: "नियामक अनुपालन सत्यापन",
        desc: "DPR को CPWD मानदण्ड, पर्यावरणीय दिशानिर्देश और सरकारी वैधानिक आवश्यकताओं के अनुसार स्वचालित सत्यापन।",
      },
      {
        title: "लागत विसंगति पहचान",
        desc: "ऐतिहासिक बाजार दरों से तुलना करके अधिक मूल्यांकन या बजट विसंगतियों का पता लगाना।",
      },
      {
        title: "ऐतिहासिक मानक तुलना",
        desc: "अतीत की परियोजनाओं के डेटाबेस से वर्तमान मीट्रिक की तुलना कर समय-सीमा में संभावित विलम्ब का पूर्वानुमान।",
      },
      {
        title: "स्मार्ट दस्तावेज़ पार्सिंग",
        desc: "अनसंरचित PDF/Word DPR से NLP द्वारा संरचित डेटा निकाले जाते हैं ताकि विश्लेषण इंजन को फ़ीड किया जा सके।",
      },
      {
        title: "निर्णय समर्थन प्रणाली",
        desc: "अनुमोदन प्राधिकरणों के लिए स्वीकृत/अस्वीकृत/संशोधन के सुझाव देने योग्य अनुशंसाएँ।",
      },
    ],

    // About / Workflow
    about_title: "सरकारी अवसंरचना अनुमोदन को सुव्यवस्थित करना",
    about_desc:
      "विस्तृत प्रोजेक्ट रिपोर्ट (DPR) विकास की रीढ़ हैं, पर 40% अनुपालन त्रुटियों के कारण अस्वीकृत हो जाती हैं। हमारा तंत्र तकनीकी योजना और प्रशासनिक अनुमोदन के बीच की खाई को पाटता है।",
    workflow: [
      { id: 1, title: "DPR अपलोड करें", desc: "PDF/Excel फ़ाइलें सुरक्षित रूप से अपलोड करें।" },
      { id: 2, title: "एआई निष्कर्षण", desc: "OCR और NLP प्रमुख डेटा बिंदु निकालते हैं।" },
      { id: 3, title: "जोखिम विश्लेषण", desc: "इंजन मानदण्ड और लागत की जाँच करता है।" },
      { id: 4, title: "अंतिम रिपोर्ट", desc: "विस्तृत जोखिम आकलन डाउनलोड करें।" },
    ],

    // Contact
    contact_title: "संपर्क करें",
    contact_desc: "क्या आप इस प्रणाली को लागू करना चाहते हैं? हमारी टीम से संपर्क करें।",
    contact_email: "support@dpr-ai.gov.in",
    contact_phone: "+91 11-2301-XXXX",
    contact_location: "सिविल लाइंस, नई दिल्ली",
    form_name: "पूर्ण नाम",
    form_email: "सरकारी ईमेल",
    form_message: "संदेश",
    send_request: "अनुरोध भेजें",
  },

  as: {
    language_btn: "ভাষা",
    // Hero
    hero_tag: "✨ এআই-চালিত চৰকাৰী প্ৰযুক্তি",
    hero_title_1: "DPR বিশ্লেষণ আৰু",
    hero_title_2: "ঝুঁকি পূৰ্বাভাস",
    hero_desc:
      "সাৰ্বজনিক পৰিকাঠামো পৰিকল্পনাত বিপ্লৱ। ডিটেইলড প্ৰকল্প প্ৰতিবেদন (DPR) আপলোড কৰক আৰু আমাৰ AI কেইছেণ্ডতে ঝুঁকি পূৰ্বাভাস দিব, ব্যয়ৰ সত্যতা যাচাই কৰিব আৰু নীতি-অনুগত্য পৰীক্ষা কৰিব।",
    start_analysis: "বিশ্লেষণ আৰম্ভ কৰক",
    watch_demo: "ডেমো চাওক",

    // Stats
    stats: [
      {
        label: "প্ৰসেছিং গতি",
        value: "95%",
        suffix: "দ্ৰুত",
        desc: "ম্যানুৱেল পৰীক্ষাৰ তুলনাত",
      },
      {
        label: "খৰচ অপ্টিমাইজেশ্বন",
        value: "15%",
        suffix: "গড় সঞ্চয়",
        desc: "মুদ্রাস্ফীতি চিনাক্ত কৰি",
      },
      {
        label: "নির্ভুলতা অনুপাত",
        value: "99.8%",
        suffix: "নির্ভুলতা",
        desc: "অনুগত্য পৰীক্ষাত",
      },
    ],

    // Features
    features: [
      {
        title: "স্বয়ংক্ৰিয় ঝুঁকি স্কোৰিং",
        desc: "আৰ্থিক, প্ৰযুক্তিগত আৰু কাৰ্যগত পৰামিত্ৰ বিশ্লেষণ কৰি তৎক্ষণাত এআই-প্ৰস্তুত ঝুঁকি স্কোৰ (0-100)।",
      },
      {
        title: "নিয়মাৱলী অনুগত্য যাচাই",
        desc: "DPR-ৰ CPWD মানদণ্ড, পৰিবেশীয় নিৰ্দেশনা আৰু চৰকাৰী বিধান অনুসৰি স্বয়ংক্ৰিয়ভাবে যাচাই কৰে।",
      },
      {
        title: "খৰচ অস্বাভাৱিকতা চিনাক্তকৰণ",
        desc: "ঐতিহাসিক বজাৰ হাৰত তুলনা কৰি অধিকাতা মূল্যায়ন অথবা বাজেট অস্বাভাৱিকতা চিনাক্ত কৰে।",
      },
      {
        title: "ঐতিহাসিক বেঞ্চমাৰ্কিং",
        desc: "অতীতৰ প্ৰজেক্টৰ ডাটাবেছৰ সৈতে বৰ্তমান মেট্ৰিক তুলনা কৰি সময়ৰ বিলম্বৰ পূৰ্বাভাস কৰে।",
      },
      {
        title: "স্মার্ট ডকুমেণ্ট পাৰ্সিং",
        desc: "অসংগঠিত PDF/Word DPRৰ পৰা NLP ব্যৱহাৰ কৰি গঠনমূলক ডাটা নিষ্কাশন কৰে যাতে বিশ্লেষণ ইঞ্জিনক প্ৰদান কৰা যায়।",
      },
      {
        title: "নির্ণয় সহযোগী প্ৰণালী",
        desc: "অনুমোদন কৰ্তৃপক্ষৰ বাবে গ্ৰহণ/বাতিল/সংশোধন অনুৰোধৰ কাৰ্যকরী সুপারিশ প্ৰদান কৰে।",
      },
    ],

    // About / Workflow
    about_title: "চৰকাৰী পৰিকাঠামো অনুমোদন সুসংগঠিত কৰা",
    about_desc:
      "ডিটেইলড প্ৰকল্প প্ৰতিবেদন (DPR) উন্নয়নৰ মূল স্তম্ভ, তথাপি ৪০% অনুগত্য ত্ৰুটিৰ বাবে বাতিল হয়। আমাৰ প্ৰণালী প্ৰযুক্তিগত পৰিকল্পনা আৰু প্ৰশাসনিক অনুমোদনৰ মাজৰ গাঁইচ ভৰ্ত কৰে।",
    workflow: [
      { id: 1, title: "DPR আপলোড", desc: "PDF/Excel ফাইল নিৰাপদে আপলোড কৰক।" },
      { id: 2, title: "AI নিষ্কাশন", desc: "OCR আৰু NLP প্ৰধান ডাটা বিন্দু নিৰ্যাস কৰে।" },
      { id: 3, title: "ঝুঁকি বিশ্লেষণ", desc: "ইঞ্জিন মানদণ্ড আৰু ব্যয় পৰীক্ষা কৰে।" },
      { id: 4, title: "চূড়ান্ত প্ৰতিবেদন", desc: "বিস্তৃত ঝুঁকি মূল্যায়ন ডাউনলোড কৰক।" },
    ],

    // Contact
    contact_title: "যোগাযোগ কৰক",
    contact_desc: "এই প্ৰণালীটো স্থাপন কৰিবলৈ ইচ্ছুক? আমাৰ দলৰ সৈতে যোগাযোগ কৰক।",
    contact_email: "support@dpr-ai.gov.in",
    contact_phone: "+91 11-2301-XXXX",
    contact_location: "Civil Lines, New Delhi",
    form_name: "পূর্ণ নাম",
    form_email: "অফিচিয়েল ই-মেইল",
    form_message: "বার্তা",
    send_request: "অনুৰোধ পঠাওক",
  },
};

const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    // initialize from localStorage if present
    try {
      const saved = localStorage.getItem("app_language");
      return saved || "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("app_language", language);
    } catch {}
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};
const useLanguage = () => useContext(LanguageContext);

/* ----------------- Home Content (uses translations) ----------------- */
const HomeContent = () => {
  const { language, setLanguage } = useLanguage();
  const t = translations[language];

  useEffect(() => {
    // Auto logout on visiting Home page
    localStorage.removeItem("token");
    localStorage.removeItem("userType");
  }, []);

  // form state
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  // Icons / static arrays remain same; translation arrays are in t.features, t.stats, t.workflow
  const featureIcons = [ShieldAlert, ClipboardCheck, CircleDollarSign, History, ScanText, BrainCircuit];
  const statIcons = [Zap, TrendingUp, CheckCircle2];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-sky-500/30">

      {/* NAVBAR */}
      <nav className="flex justify-end gap-4 p-6 fixed top-0 w-full bg-slate-900/60 backdrop-blur-lg border-b border-white/10 z-50">
        <div className="relative group">
          <button className="px-4 py-2 bg-slate-800 text-white rounded-lg">
            {t.language_btn}
          </button>

          <div className="absolute right-0 mt-2 bg-slate-800 border border-slate-700 rounded-lg w-40 opacity-0 group-hover:opacity-100 transition-all">
            <button onClick={() => setLanguage("en")} className="block w-full px-3 py-2 hover:bg-slate-700 text-left">English</button>
            <button onClick={() => setLanguage("hi")} className="block w-full px-3 py-2 hover:bg-slate-700 text-left">हिन्दी</button>
            <button onClick={() => setLanguage("as")} className="block w-full px-3 py-2 hover:bg-slate-700 text-left">অসমীয়া</button>
          </div>
        </div>

        <Link to="/login" className="px-4 py-2 bg-blue-600 rounded-lg">
          Login
        </Link>
      </nav>

      {/* HERO */}
      <div className="relative pt-32 pb-32 flex flex-col items-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-20 pointer-events-none"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"></div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative z-10 max-w-4xl">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm font-medium mb-6">
            {t.hero_tag}
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
            {t.hero_title_1} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-blue-500 to-purple-600">
              {t.hero_title_2}
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            {t.hero_desc}
          </p>

          <div className="flex gap-4 justify-center">
            <Link to="/login" className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold transition-all shadow-lg shadow-blue-600/25 flex items-center gap-2">
              {t.start_analysis} <ArrowRight size={20} />
            </Link>
            <button className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl font-semibold transition-all">
              {t.watch_demo}
            </button>
          </div>
        </motion.div>
      </div>

      {/* STATS */}
      <section className="py-20 bg-slate-900/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.stats.map((stat, idx) => {
            const Icon = statIcons[idx] || Zap;
            return (
              <motion.div key={idx} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.2 }} className="flex flex-col items-center text-center p-6 bg-slate-800/50 rounded-2xl border border-white/5">
                <Icon className="w-10 h-10 text-sky-500 mb-4" />
                <div className="text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sky-400 font-medium text-lg mb-2">{stat.suffix}</div>
                <p className="text-slate-400 text-sm">{stat.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Detection Capabilities</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Our engine uses advanced NLP and regression models to scan hundreds of pages instantly.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.features.map((feature, index) => {
              const Icon = featureIcons[index] || ShieldAlert;
              return (
                <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 hover:bg-slate-800/60 transition-all duration-300 hover:border-sky-500/30 group">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center bg-slate-800/30 mb-6`}>
                    <Icon className={`w-8 h-8 text-sky-400`} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-100 mb-3">{feature.title}</h3>
                  <p className="text-slate-400 leading-relaxed text-sm">{feature.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT / WORKFLOW */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              {t.about_title}
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              {t.about_desc}
            </p>

            <div className="space-y-6">
              {t.workflow.map((step) => (
                <div key={step.id} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-sm font-bold shrink-0 mt-1">
                    {step.id}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-slate-200">{step.title}</h4>
                    <p className="text-slate-500 text-sm">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 w-full">
            <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700 shadow-2xl">
              <div className="absolute top-4 right-4 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
              </div>

              <div className="space-y-4 mt-4">
                <div className="h-4 bg-slate-700 rounded w-3/4"></div>
                <div className="h-4 bg-slate-700 rounded w-1/2"></div>
                <div className="h-32 bg-slate-800 rounded border border-slate-700 mt-6 flex items-center justify-center flex-col gap-2">
                  <ScanText className="text-blue-500 animate-bounce" size={32} />
                  <span className="text-xs text-blue-400 font-mono">Analyzing DPR...</span>
                </div>
                <div className="flex gap-4 mt-4">
                  <div className="flex-1 h-20 bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3">
                    <div className="text-emerald-400 text-xs font-bold">Compliance</div>
                    <div className="text-2xl font-bold text-emerald-300">98%</div>
                  </div>
                  <div className="flex-1 h-20 bg-rose-500/10 border border-rose-500/20 rounded-lg p-3">
                    <div className="text-rose-400 text-xs font-bold">Risks Found</div>
                    <div className="text-2xl font-bold text-rose-300">3</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="bg-slate-800/80 backdrop-blur-xl rounded-3xl p-8 md:p-16 border border-white/10 shadow-2xl flex flex-col md:flex-row gap-12">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold mb-6">{t.contact_title}</h2>
              <p className="text-slate-400 mb-8">{t.contact_desc}</p>

              <div className="space-y-6">
                <div className="flex items-center gap-4 text-slate-300">
                  <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center text-blue-400">
                    <Mail size={20} />
                  </div>
                  <span>{t.contact_email}</span>
                </div>
                <div className="flex items-center gap-4 text-slate-300">
                  <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center text-blue-400">
                    <Phone size={20} />
                  </div>
                  <span>{t.contact_phone}</span>
                </div>
                <div className="flex items-center gap-4 text-slate-300">
                  <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center text-blue-400">
                    <MapPin size={20} />
                  </div>
                  <span>{t.contact_location}</span>
                </div>
              </div>
            </div>

            <form className="md:w-1/2 space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm text-slate-400 mb-1">{t.form_name}</label>
                <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white" placeholder={t.form_name} />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">{t.form_email}</label>
                <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white" placeholder={t.form_email} />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">{t.form_message}</label>
                <textarea name="message" value={formData.message} rows="4" onChange={handleInputChange} className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white" placeholder={t.form_message}></textarea>
              </div>
              <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-sky-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2">
                {t.send_request} <Send size={18} />
              </button>
            </form>

          </div>
        </div>
      </section>

    </div>
  );
};

/* ----------------- Export wrapped Home (LanguageProvider) ----------------- */
const Home = () => (
  <LanguageProvider>
    <HomeContent />
  </LanguageProvider>
);

export default Home;
