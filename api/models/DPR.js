import mongoose from 'mongoose';

const DprSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true, 
  },
  fileName: {
    type: String,
  },
  // This stores the raw data from Python
  extractedData: {
    project_name: String,
    location: String,
    total_built_up_area: String,
    cost_grand_total: String,
    seismic_zone: String,
    parking_provided: String,
    parking_required: String,
    potential_violations: [String],
    // 'Mixed' allows saving any extra fields we didn't plan for
    any: mongoose.Schema.Types.Mixed 
  },
  // This stores the Score and Risks calculated by Node.js
  riskAnalysis: {
    score: { type: Number, required: true },
    risks: [String] 
  }
}, { timestamps: true });

export default mongoose.model('DPR', DprSchema);