const express = require("express");
const Certificate = require("../models/Certificate");
const Application = require("../models/Application");

const router = express.Router();

// GET /api/certificates/verify/:certificateId
router.get("/verify/:certificateId", async (req, res, next) => {
  try {
    const certificateId = req.params.certificateId.trim().toUpperCase();

    const certificate = await Certificate.findOne({
      certificateId
    }).lean();

    if (!certificate) {
      return res.status(404).json({
        success: false,
        message: "Certificate not found"
      });
    }

    const application = await Application.findOne({
      applicationId: certificate.applicationId
    }).lean();

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Certificate application record not found"
      });
    }

    return res.json({
      success: true,
      certificateId: certificate.certificateId,
      applicationId: certificate.applicationId,
      name: application.name,
      phone: application.phone,
      gender: application.gender,
      city: application.city,
      state: application.state,
      issuedOn: certificate.issuedOn,
      status: certificate.status
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;