import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Upload,
  FileText,
  AlertCircle,
  ArrowRight,
  Loader2,
} from "lucide-react";

const MAIN_FIELDS = [
  "project_name",
  "location",
  "total_built_up_area",
  "cost_grand_total",
  "seismic_zone",
  "parking_required",
  "parking_provided",
];

const UploadPage = () => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedData, setExtractedData] = useState(null);
  const [fullAnalysis, setFullAnalysis] = useState(null);
  const [error, setError] = useState("");
  const [tenders, setTenders] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const validTypes = [
      "application/pdf",
      "image/png",
      "image/jpeg",
      "image/jpg",
      "image/webp",
    ];

    if (validTypes.includes(file.type)) {
      setSelectedFile(file);
      setError("");
      setExtractedData(null);
      setFullAnalysis(null);
    } else {
      setError("Please upload a valid PDF or image file.");
      setSelectedFile(null);
    }
  };

  const handleProcessFile = async () => {
    if (!selectedFile) return;
    setIsProcessing(true);
    setError("");
    setExtractedData(null);

    const formData = new FormData();
    formData.append("file", selectedFile);

    const userId = localStorage.getItem("userId");
    formData.append("userId", userId);

    try {
      const response = await fetch("http://localhost:5000/api/dpr/analyze", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();
      console.log("Debug - DPR Analyze Response:", result);

      if (response.ok && result.status === "success") {
        setExtractedData(result.extractedData);
        setFullAnalysis(result); // includes _id
      } else {
        setError(result.error || "Failed to process document");
      }
    } catch (err) {
      console.error(err);
      setError("Server error. Ensure backend is running.");
    } finally {
      setIsProcessing(false);
    }
  };

  const formatLabel = (str) => {
    if (str === "cost_grand_total") return "EST. TOTAL COST (Cr.)";
    if (str === "total_built_up_area") return "BUILT-UP AREA";
    if (str === "seismic_zone") return "SEISMIC ZONE";
    return str.replace(/_/g, " ").toUpperCase();
  };

  // ✅ FIXED: No more project._id error
  // const handleContinue = () => {
  //   if (!fullAnalysis) {
  //     console.warn("fullAnalysis is missing");
  //     return;
  //   }

  //   if (!fullAnalysis.id) {
  //     console.warn("DPR ID missing in response");
  //     return;
  //   }

  //   navigate(`/user/analysis/${tenders._id}`, {
  //     state: { analysisResult: fullAnalysis },
  //   });
  // };


  const handleContinue = () => {
  if (!fullAnalysis) {
    console.warn("fullAnalysis is missing");
    return;
  }

  if (!fullAnalysis.id) {
    console.warn("DPR ID missing in response");
    return;
  }

  // Use fullAnalysis.id instead of tenders._id
  navigate(`/user/analysis/${fullAnalysis.id}`, {
    state: { analysisResult: fullAnalysis },
  });
};


  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden p-6 md:p-10 font-sans text-slate-100">
      <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-10 pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[128px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-sky-600/10 rounded-full blur-[128px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-sky-400 mb-3">
            Quick Tender Scan
          </h1>
          <p className="text-slate-400 text-lg">
            Upload your DPR or Tender PDF to extract key insights instantly.
          </p>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl shadow-2xl p-8 mb-10 animate-fadeIn">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-full relative group">
              <input
                type="file"
                accept=".pdf,image/*"
                onChange={handleFileChange}
                className="block w-full text-sm text-slate-400
                  file:mr-4 file:py-3 file:px-6
                  file:rounded-xl file:border-0
                  file:text-sm file:font-semibold
                  file:bg-slate-800 file:text-sky-400
                  hover:file:bg-slate-700
                  bg-slate-950/50 border border-slate-700 rounded-xl cursor-pointer
                  transition-all duration-300 py-3 px-4"
              />
            </div>

            <button
              onClick={handleProcessFile}
              disabled={!selectedFile || isProcessing}
              className={`w-full md:w-auto px-8 py-3.5 rounded-xl font-bold text-white shadow-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                !selectedFile || isProcessing
                  ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"
                  : "bg-gradient-to-r from-blue-600 to-sky-500 hover:shadow-blue-500/30 hover:-translate-y-0.5"
              }`}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" /> Scanning...
                </>
              ) : (
                <>
                  <Upload className="w-5 h-5" /> Extract Data
                </>
              )}
            </button>
          </div>

          {error && (
            <div className="mt-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-center gap-3 text-rose-300 animate-fadeIn">
              <AlertCircle className="w-5 h-5" />
              <span className="font-medium">{error}</span>
            </div>
          )}
        </div>

        {extractedData && (
          <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl shadow-2xl overflow-hidden animate-fadeIn mb-20">
            <div className="bg-slate-900/80 border-b border-slate-800 p-5 flex items-center gap-3">
              <FileText className="text-sky-400" />
              <h2 className="text-slate-100 font-semibold text-lg">
                Key Highlights
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <tbody className="divide-y divide-slate-800/50">
                  {MAIN_FIELDS.map((key) => {
                    const value = extractedData[key];
                    if (!value || value === "NA" || value === "Not Found")
                      return null;

                    const isHighlight =
                      key === "cost_grand_total" ||
                      key === "total_built_up_area";

                    return (
                      <tr
                        key={key}
                        className="hover:bg-white/5 transition-colors duration-150"
                      >
                        <td className="p-5 text-xs font-bold text-slate-500 uppercase w-1/3 bg-slate-950/30 tracking-wider">
                          {formatLabel(key)}
                        </td>
                        <td
                          className={`p-5 text-sm font-medium w-2/3 ${
                            isHighlight
                              ? "text-emerald-400 font-bold tracking-wide"
                              : "text-slate-200"
                          }`}
                        >
                          {value}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="p-6 bg-slate-950/40 border-t border-slate-800 flex justify-end">
              <button
                onClick={handleContinue}
                className="group flex items-center gap-3 bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 hover:border-sky-500/50 px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/10"
              >
                Proceed to Risk Analysis
                <ArrowRight className="w-5 h-5 text-sky-400 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadPage;
