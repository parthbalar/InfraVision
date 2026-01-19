import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { 
  FiAlertTriangle, 
  FiFileText, 
  FiLayers, 
  FiMapPin,
  FiActivity,
  FiClock // <--- 1. Imported Clock Icon
} from "react-icons/fi";

import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip as RechartsTooltip
} from 'recharts';

export default function AnalysisPage() {
  const { id } = useParams();
  const [tender, setTender] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTender = async () => {
    try {
      setLoading(true);
      if (!id) return setError("No Project ID provided.");

      const res = await axios.get(`http://localhost:5000/api/dpr/${id}`);

      if (res.data?.extractedData) setTender(res.data);
      else if (res.data?.data?.extractedData) setTender(res.data.data);
      else if (res.data?.dpr) setTender(res.data.dpr);
      else setError("Invalid DPR format.");
    } catch (err) {
      console.error(err);
      setError("Failed to load DPR analysis.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTender();
  }, [id]);

  // ======================== UI COMPONENTS ==========================
  const InfoCard = ({ icon: Icon, label, value }) => (
    <div className="bg-[#0f1b38] border border-blue-800 shadow-md p-5 rounded-xl 
      hover:scale-[1.02] transition-all duration-300 backdrop-blur flex flex-col justify-between">
      <div className="flex items-center gap-3">
        <Icon className="text-blue-300 text-xl" />
        <p className="text-blue-300 text-sm font-medium">{label}</p>
      </div>
      <p className="text-white text-lg font-semibold mt-2 break-words">
        {value || "—"}
      </p>
    </div>
  );

  // ======================== RISK BADGE UPDATED ==========================
  const RiskBadge = ({ score }) => {
    if (score === undefined || score === null) return null;

    let color = "bg-red-600";      // LOW score → RED
    if (score > 40) color = "bg-yellow-600";  
    if (score > 70) color = "bg-green-600";   // HIGH score → GREEN

    return (
      <span className={`px-4 py-1 text-sm rounded-full text-white font-semibold ${color} shadow-lg`}>
        Risk Score: {score}
      </span>
    );
  };

  // ======================== GAUGE COLORS ==========================
  const prepareChartData = (score) => {
    const safe = 100 - (score || 0);
    return [
      { name: 'Risk', value: score || 0 },
      { name: 'Safe', value: safe < 0 ? 0 : safe },
    ];
  };

  const getRiskColor = (score) => {
    if (score > 70) return ['#22c55e', '#1e293b'];   // GREEN for high risk 
    if (score > 40) return ['#eab308', '#1e293b'];   // YELLOW for medium
    return ['#ef4444', '#1e293b'];                   // RED for low risk 
  };

  if (loading)
    return <div className="w-full h-screen flex items-center justify-center bg-[#071122] text-white">Loading...</div>;
  if (error)
    return <div className="w-full h-screen flex items-center justify-center bg-[#071122] text-red-400">{error}</div>;

  const extracted = tender?.extractedData || {};
  const risk = tender?.riskAnalysis || {};
  const currentScore = risk?.score || 0;

  const gaugeData = prepareChartData(currentScore);
  const gaugeColors = getRiskColor(currentScore);

  const barData = [
    { name: 'Risks Detected', count: risk?.risks?.length || 0 },
    { name: 'Risk Threshold', count: 5 }
  ];

  // ======================== SUMMARY FIELDS UPDATED ==========================
  const summaryFields = [
    { label: "Project Name", value: extracted.project_name, icon: FiLayers },
    { label: "Total Built Up Area", value: extracted.total_built_up_area ? `${extracted.total_built_up_area} ft²` : "—", icon: FiLayers },
    { label: "Location", value: extracted.location, icon: FiMapPin },
    { label: "Total Cost", value: extracted.cost_grand_total ? `${extracted.cost_grand_total} Cr` : "—", icon: FiLayers },
    { label: "Seismic Zone", value: extracted.seismic_zone, icon: FiActivity },
    // 2. Added Timeline Field below
    { 
      label: "Project Timeline", 
      value: extracted.project_duration || extracted.timeline, 
      icon: FiClock 
    }
  ];

  // ======================== PAGE LAYOUT ==========================
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#071122] to-[#0b1530] text-white p-6 md:p-10 animate-fadeIn">

      {/* TOP BAR */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-blue-100 tracking-wide">
          DPR Analysis Report
        </h1>
        <RiskBadge score={currentScore} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* LEFT SIDE CONTENT */}
        <div className="lg:col-span-2 space-y-8">

          {/* PROJECT OVERVIEW */}
          <div className="bg-[#0c162c]/80 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-blue-900/50">
            <h2 className="text-xl font-semibold text-blue-300 flex items-center gap-2 mb-4">
              <FiFileText /> Project Overview
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {summaryFields.map((item, index) => (
                <InfoCard key={index} {...item} />
              ))}
            </div>
          </div>

          {/* RAW EXTRACTION */}
          <div className="bg-[#0c162c]/80 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-blue-900/50">
            <h2 className="text-xl font-semibold text-blue-300 flex items-center gap-2 mb-4">
              <FiFileText /> Project Images
            </h2>
            <pre className="text-blue-100/70 text-xs font-mono whitespace-pre-wrap leading-5 bg-[#0a1226] p-4 rounded-lg border border-blue-900/30 max-h-64 overflow-y-auto">
              {tender?.rawText || "No image available."}
            </pre>
          </div>
        </div>

        {/* RIGHT SIDE CONTENT */}
        <div className="space-y-8">

          {/* ========== DPR SCORE ========== */}
          <div className="bg-[#0c162c]/80 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-blue-900/50 flex flex-col items-center">
            <h2 className="text-xl font-semibold text-blue-300 flex items-center gap-2 w-full mb-2">
              <FiAlertTriangle /> DPR Score
            </h2>

            <div className="relative w-full h-48 flex justify-center items-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={gaugeData}
                    cx="50%"
                    cy="70%"
                    startAngle={180}
                    endAngle={0}
                    innerRadius={60}
                    outerRadius={85}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {gaugeData.map((entry, index) => (
                      <Cell key={index} fill={gaugeColors[index]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>

              <div className="absolute top-[60%] text-center">
                <p className="text-4xl font-bold">{currentScore}</p>
                <p className="text-xs text-blue-400 uppercase tracking-widest">Score</p>
              </div>
            </div>
          </div>

          {/* ========== RISK FINDINGS ========== */}
          <div className="bg-[#0c162c]/80 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-blue-900/50">
            <h2 className="text-xl font-semibold text-blue-300 flex items-center gap-2 mb-4">
              <FiActivity /> Critical Findings
            </h2>

            <div className="h-32 w-full mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart layout="vertical" data={barData}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" width={100} tick={{ fill: '#93c5fd', fontSize: 10 }} />
                  <RechartsTooltip />
                  <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-2 bg-[#0a1226] p-4 rounded-xl border border-blue-900/30 max-h-60 overflow-y-auto">
              {risk?.risks?.length > 0 ? (
                risk.risks.map((r, i) => (
                  <div key={i} className="flex items-start gap-3 mb-3 pb-3 border-b border-blue-900/30 last:border-0">
                    <FiAlertTriangle className="text-red-400 mt-1" />
                    <p className="text-sm text-gray-300">{r}</p>
                  </div>
                ))
              ) : (
                <p className="text-center text-green-400">No critical risks detected.</p>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}