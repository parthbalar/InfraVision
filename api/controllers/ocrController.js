// api/controllers/ocrController.js
import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs'; 
import { fileURLToPath } from 'url';
import DPR from '../models/DPR.js'; 

// --- RECREATE __dirname FOR ES MODULES ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --- MAIN CONTROLLER FUNCTION ---
export const processDPR = (req, res) => {
    // 1. Check File
    if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
    }

    // 2. Check User ID (Required for saving history)
    const { userId } = req.body;
    if (!userId) {
        // Delete the file if user is not found to save space
        if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
        return res.status(400).json({ error: "User ID is required. Please log in." });
    }

    const filePath = req.file.path; 
    
    // IMPORTANT: This assumes ocr_engine.py is in the SAME folder as this controller.
    const pythonScript = path.join(__dirname, './ocr_engine.py'); 

    const pythonCommand = process.platform === "win32" ? "python" : "python3";
    
    const pythonProcess = spawn(pythonCommand, [pythonScript, filePath]);

    let dataString = '';

    pythonProcess.stdout.on('data', (data) => {
        dataString += data.toString();
    });

    pythonProcess.stderr.on('data', (data) => {
        console.error(`Python Error: ${data}`);
    });

    pythonProcess.on('close', async (code) => {
        try {
            if (!dataString) throw new Error("No data received from OCR engine");

            const jsonData = JSON.parse(dataString);
            
            // 4. Run Risk Logic (Node.js Logic)
            const riskReport = analyzeRisk(jsonData); 

            // 5. PREPARE DATA FOR MONGODB
            const dprRecord = new DPR({
                userId: userId,
                fileName: req.file.originalname,
                extractedData: jsonData,
                riskAnalysis: riskReport
            });

            // 6. SAVE TO DB
            await dprRecord.save();

            // 7. Cleanup
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
            
            // 8. Send Response
            res.json({ 
                status: "success", 
                id: dprRecord._id, 
                extractedData: jsonData,
                riskAnalysis: riskReport 
            });

        } catch (e) {
            console.error("Processing Error:", e);
            
            if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

            res.status(500).json({ 
                error: "Failed to process file", 
                details: e.message,
                rawOutput: dataString
            });
        }
    });
};

// --- USER HISTORY FUNCTION ---
export const getUserDPRs = async (req, res) => {
    try {
        const { userId } = req.params;
        
        if (!userId) return res.status(400).json({ error: "User ID is required" });

        const reports = await DPR.find({ userId }).sort({ createdAt: -1 });
        
        res.status(200).json({ 
            status: "success", 
            count: reports.length,
            data: reports 
        });
    } catch (error) {
        console.error("Database Error:", error);
        res.status(500).json({ error: "Database fetch failed" });
    }
};


// ✅ GET ALL DPR HISTORY (Admin / Dashboard)
export const getAllDPRs = async (req, res) => {
    try {
        // ⭐ Fetch everything in the DPR collection (ALL FIELDS ARE INCLUDED)
        const reports = await DPR.find({})
            .sort({ createdAt: -1 })  // Latest first
            .lean();                 // Clean JSON, faster

        if (!reports || reports.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "No DPR records found"
            });
        }

        // ⭐ FULL RAW DATA DIRECTLY RETURNED
        return res.status(200).json({
            status: "success",
            count: reports.length,
            data: reports  // <-- contains ALL fields exactly as stored in MongoDB
        });

    } catch (error) {
        console.error("🔥 Error fetching all DPRs:", error);
        return res.status(500).json({
            status: "error",
            message: "Server error while fetching DPR history"
        });
    }
};




// --- RISK LOGIC FUNCTION (Helper) ---
const analyzeRisk = (data) => {
    let risks = [];
    let score = 100;

    // 1. Seismic Zone
    if (data.seismic_zone && !data.seismic_zone.includes("0.36") && !data.seismic_zone.includes("Zone V")) {
        risks.push("CRITICAL: Structural design does not meet Zone V (Z=0.36) requirements.");
        score -= 50;
    }

    // 2. Parking Deficit
    if (data.parking_provided && data.parking_required) {
        const providedMatch = data.parking_provided.match(/\d+/);
        const requiredMatch = data.parking_required.match(/\d+/);

        if (providedMatch && requiredMatch) {
            const provided = parseInt(providedMatch[0]);
            const required = parseInt(requiredMatch[0]);
            
            if (provided < required) {
                risks.push(`VIOLATION: Parking deficit of ${required - provided} slots.`);
                score -= 20;
            }
        }
    }

    // 3. Flags from Python
    if (data.potential_violations && data.potential_violations.length > 0) {
        data.potential_violations.forEach(v => {
            risks.push(`FLAGGED: ${v}`);
            score -= 15;
        });
    }

    return { 
        score: Math.max(0, score), 
        risks: risks 
    };
};

// 📌 GET /api/dpr/:id
export const getDPRById = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Fetch DPR/Tender by ID
    const report = await DPR.findById(id);

    // 2. If not found
    if (!report) {
      return res.status(404).json({
        success: false,
        message: "DPR not found",
      });
    }

    // 3. Success → send data
    res.status(200).json({
      success: true,
      data: report,
    });

  } catch (error) {
    console.error("Error fetching DPR:", error);
    res.status(500).json({
      success: false,
      message: "Server Error fetching DPR",
      error: error.message,
    });
  }
};
