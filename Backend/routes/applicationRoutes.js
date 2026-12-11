const express = require("express");
const Application = require("../models/Application");
const Certificate = require("../models/Certificate");
const { makeId } = require("../utils/ids");

const router = express.Router();

// POST /api/applications - citizen submits a certificate request
router.post("/", async (req, res, next) => {
  try {
    const fields = ["name", "phone", "gender", "city", "state"];
    const missing = fields.filter(
      (field) => !String(req.body[field] || "").trim()
    );

    if (missing.length) {
      return res.status(400).json({
        success: false,
        message: `Required fields missing: ${missing.join(", ")}`
      });
    }

    const phone = String(req.body.phone).trim();
    if (!/^[0-9]{10}$/.test(phone)) {
      return res.status(400).json({
        success: false,
        message: "Phone number must contain exactly 10 digits"
      });
    }

    let applicationId;
    let exists = true;
    while (exists) {
      applicationId = makeId("APP");
      exists = await Application.exists({ applicationId });
    }

    const application = await Application.create({
      applicationId,
      name: String(req.body.name).trim(),
      phone,
      gender: String(req.body.gender).trim(),
      city: String(req.body.city).trim(),
      state: String(req.body.state).trim()
    });

    return res.status(201).json({
      success: true,
      message: "Application submitted successfully!",
      applicationId: application.applicationId,
      status: application.status
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/applications/track/:applicationId
router.get("/track/:applicationId", async (req, res, next) => {
  try {
    const applicationId = req.params.applicationId.trim().toUpperCase();
    const application = await Application.findOne({ applicationId }).lean();

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    const certificate = await Certificate.findOne({ applicationId })
      .select("certificateId status issuedOn")
      .lean();

    return res.json({
      success: true,
      applicationId: application.applicationId,
      name: application.name,
      status: application.status,
      submittedAt: application.submittedAt,
      certificateId: certificate?.certificateId || null,
      certificateStatus: certificate?.status || null
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
