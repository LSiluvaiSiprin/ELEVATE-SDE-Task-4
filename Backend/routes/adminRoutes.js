const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const Application = require("../models/Application");
const Certificate = require("../models/Certificate");
const protectAdmin = require("../middleware/auth");
const { makeId } = require("../utils/ids");

const router = express.Router();

// POST /api/admin/login
router.post("/login", async (req, res, next) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: "Username and password are required"
      });
    }

    const admin = await Admin.findOne({
      username: String(username).trim()
    });

    if (!admin || !(await bcrypt.compare(password, admin.password))) {
      return res.status(401).json({
        success: false,
        message: "Invalid username or password"
      });
    }

    const token = jwt.sign(
      { id: admin._id, username: admin.username },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
    );

    return res.json({
      success: true,
      message: "Admin login successful",
      token,
      admin: { username: admin.username }
    });
  } catch (error) {
    next(error);
  }
});

// All routes below this point require a valid admin token.
router.use(protectAdmin);

// GET /api/admin/applications
router.get("/applications", async (_req, res, next) => {
  try {
    const applications = await Application.find()
      .sort({ submittedAt: -1 })
      .lean();
    return res.json({ success: true, applications });
  } catch (error) {
    next(error);
  }
});

// PATCH /api/admin/applications/:applicationId/approve
router.patch("/applications/:applicationId/approve", async (req, res, next) => {
  try {
    const applicationId = req.params.applicationId.trim().toUpperCase();
    const application = await Application.findOne({ applicationId });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    if (application.status === "Rejected") {
      return res.status(409).json({
        success: false,
        message: "A rejected application cannot be approved"
      });
    }

    let certificate = await Certificate.findOne({ applicationId });

    if (!certificate) {
      let certificateId;
      let exists = true;
      while (exists) {
        certificateId = makeId("CERT");
        exists = await Certificate.exists({ certificateId });
      }

      certificate = await Certificate.create({
        certificateId,
        applicationId,
        status: "Valid"
      });
    }

    application.status = "Approved";
    application.rejectionReason = "";
    await application.save();

    return res.json({
      success: true,
      message: "Application approved successfully",
      applicationId,
      status: application.status,
      certificateId: certificate.certificateId
    });
  } catch (error) {
    next(error);
  }
});

// PATCH /api/admin/applications/:applicationId/reject
router.patch("/applications/:applicationId/reject", async (req, res, next) => {
  try {
    const applicationId = req.params.applicationId.trim().toUpperCase();
    const application = await Application.findOne({ applicationId });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    if (application.status === "Approved") {
      return res.status(409).json({
        success: false,
        message: "An approved application cannot be rejected"
      });
    }

    application.status = "Rejected";
    application.rejectionReason = String(req.body.reason || "").trim();
    await application.save();

    return res.json({
      success: true,
      message: "Application rejected successfully",
      applicationId,
      status: application.status
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/admin/certificates
router.get("/certificates", async (_req, res, next) => {
  try {
    const certificates = await Certificate.find()
      .sort({ issuedOn: -1 })
      .lean();

    const applicationIds = certificates.map((item) => item.applicationId);
    const applications = await Application.find({
      applicationId: { $in: applicationIds }
    })
      .select("applicationId name phone city state")
      .lean();

    const applicationMap = new Map(
      applications.map((item) => [item.applicationId, item])
    );

    const result = certificates.map((certificate) => ({
      ...certificate,
      ...(applicationMap.get(certificate.applicationId) || {})
    }));

    return res.json({ success: true, certificates: result });
  } catch (error) {
    next(error);
  }
});

// Task 3 PDF specifies GET for this endpoint.
// GET /api/admin/certificates/:certificateId/revoke
router.get("/certificates/:certificateId/revoke", async (req, res, next) => {
  try {
    const certificateId = req.params.certificateId.trim().toUpperCase();
    const certificate = await Certificate.findOne({ certificateId });

    if (!certificate) {
      return res.status(404).json({
        success: false,
        message: "Certificate not found"
      });
    }

    if (certificate.status === "Revoked") {
      return res.json({
        success: true,
        message: "Certificate is already revoked",
        certificateId,
        status: certificate.status
      });
    }

    certificate.status = "Revoked";
    await certificate.save();

    // Deliberately do not modify the original application record.
    return res.json({
      success: true,
      message: "Certificate revoked successfully",
      certificateId,
      status: certificate.status
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
