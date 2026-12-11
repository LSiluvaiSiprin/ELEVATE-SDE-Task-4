const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema(
  {
    certificateId: { type: String, required: true, unique: true, index: true },
    applicationId: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    issuedOn: { type: Date, default: Date.now },
    status: { type: String, enum: ["Valid", "Revoked"], default: "Valid" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Certificate", certificateSchema);
