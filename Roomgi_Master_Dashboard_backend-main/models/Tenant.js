import mongoose from 'mongoose';

const tenantSchema = new mongoose.Schema({
  /* ================= BASIC INFO ================= */
  branch: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Property",
    required: true,
    index: true
  },

  branchmanager: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  tenantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  
  // name and email can be populated from tenantId, but keeping for now as they might be used directly
  // or removing them as requested for optimization
  // The user asked "things like name email etc shouldnt be stored again and again they should be rendered properly in the backend."
  // So I will remove name and email.

  /* ================= ROOM INFO ================= */
  roomNumber: {
    type: Number,
    index: true
  },
      checkedoutdate: {
        type: Date
    },

  checkInDate: {
    type: Date,
    default: Date.now
  },
    lastDuesCalculatedAt: Date,


  status: {
    type: String,
    enum: ["Active", "In-Active"],
    default: "Active"
  },

  /* ================= FINANCE SNAPSHOT ================= */
  rent: {
    type: Number,
    default:1,
    required: true
  },



  advanced: {
    type: Number,
    default: 0
  },

  securityDeposit: {
    type: Number,
    default: 0
  },

  duesamount: {
    type: Number,
    default: 0
  },

  duesmonth: {
    type: Number,
    default: 0
  },

  duesdays: {
    type: Number,
    default: 0
  },

  startDuesFrom: {
    type: Date,
    default: null
  },

  paymentStatus: {
    type: String,
    enum: ["paid", "dues"],
    default: "paid",
    index: true
  },

  /* ================= DOCUMENTS ================= */
  idProofType: {
    type: String,
    enum: ["Aadhar-Card", "Voter-Id-Card"]
  },
  lastDuesCalculatedAt:{type:Date},
  idProof: String,

  documentsPhoto: [String],

  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  }

}, { timestamps: true });

/* ================= INDEXES ================= */
tenantSchema.index({ branch: 1, roomNumber: 1 });
tenantSchema.index({ contactNumber: 1 });
tenantSchema.index({ status: 1, paymentStatus: 1 });

export default mongoose.model("Tenant", tenantSchema);
