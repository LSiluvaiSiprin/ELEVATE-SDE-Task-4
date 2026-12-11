import { useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import api from "../services/api";
import { jsPDF } from "jspdf";
import "../styles/Verify.css";

function Verify() {
  const location = useLocation();
  const initialCertificateId = (() => {
    const params = new URLSearchParams(location.search);
    const enteredId =
      location.state?.certificateId || params.get("certificateId") || "";
    return String(enteredId).trim().toUpperCase();
  })();
  const [certificateId, setCertificateId] = useState(initialCertificateId);
  const [certificate, setCertificate] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const verifyCertificate = useCallback(async (enteredId) => {
    try {
      setLoading(true);
      setError("");
      setCertificate(null);

      const response = await api.get(
        `/api/certificates/verify/${encodeURIComponent(enteredId)}`,
      );

      setCertificate(response.data.certificate || response.data);
    } catch (err) {
      setCertificate(null);
      setError(
        err.response?.data?.message ||
          "Certificate not found. Please check your Certificate ID.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const enteredId =
      location.state?.certificateId || params.get("certificateId") || "";
    const normalizedId = String(enteredId).trim().toUpperCase();

    if (!normalizedId) return undefined;

    const timer = window.setTimeout(() => {
      verifyCertificate(normalizedId);
    }, 0);

    return () => window.clearTimeout(timer);
  }, [location.search, location.state, verifyCertificate]);

  const handleVerify = async (e) => {
    e.preventDefault();

    const enteredId = certificateId.trim().toUpperCase();

    if (!enteredId) {
      setError("Please enter your Certificate ID.");
      setCertificate(null);
      return;
    }

    await verifyCertificate(enteredId);
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  // Download Certificate as PDF
  const downloadCertificate = () => {
    if (!certificate || certificate.status?.toLowerCase() !== "valid") {
      return;
    }

    const doc = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a4",
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    doc.setFillColor(250, 253, 250);
    doc.rect(0, 0, pageWidth, pageHeight, "F");

    doc.setDrawColor(22, 163, 74);
    doc.setLineWidth(2);
    doc.rect(8, 8, pageWidth - 16, pageHeight - 16);

    doc.setDrawColor(190, 220, 195);
    doc.setLineWidth(0.7);
    doc.rect(13, 13, pageWidth - 26, pageHeight - 26);

    doc.setTextColor(22, 120, 60);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(17);
    doc.text("CredVault Certified Organization", pageWidth / 2, 35, {
      align: "center",
    });

    doc.setTextColor(35, 55, 40);
    doc.setFontSize(29);
    doc.text("CERTIFICATE", pageWidth / 2, 60, {
      align: "center",
    });

    doc.setFontSize(14);
    doc.setTextColor(100, 100, 100);
    doc.text("OF COMPLETION", pageWidth / 2, 70, {
      align: "center",
    });

    doc.setDrawColor(22, 163, 74);
    doc.setLineWidth(0.8);
    doc.line(85, 78, pageWidth - 85, 78);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(13);
    doc.setTextColor(80, 80, 80);
    doc.text("This certificate is proudly presented to", pageWidth / 2, 94, {
      align: "center",
    });

    doc.setFont("helvetica", "bold");
    doc.setFontSize(25);
    doc.setTextColor(22, 120, 60);
    doc.text(certificate.name || "Recipient Name", pageWidth / 2, 109, {
      align: "center",
    });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(13);
    doc.setTextColor(70, 70, 70);
    doc.text(
      "For successfully completing the certificate application process.",
      pageWidth / 2,
      122,
      { align: "center" },
    );

    doc.setFontSize(11);
    doc.setTextColor(55, 65, 55);
    doc.text(`Certificate ID: ${certificate.certificateId}`, 35, 148);
    doc.text(`Issued On: ${formatDate(certificate.issuedOn)}`, 35, 158);
    doc.text(`Phone: ${certificate.phone || "Not available"}`, 35, 168);

    doc.setDrawColor(100, 100, 100);
    doc.line(pageWidth - 90, 157, pageWidth - 35, 157);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("CredVault Administrator", pageWidth - 62.5, 164, {
      align: "center",
    });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text("Authorized Signatory", pageWidth - 62.5, 170, {
      align: "center",
    });

    doc.setFontSize(9);
    doc.setTextColor(22, 120, 60);
    doc.text(
      "Verify this certificate using its Certificate ID on CredVault.",
      pageWidth / 2,
      188,
      { align: "center" },
    );

    const safeName = (certificate.name || "recipient").replace(
      /[^a-z0-9]/gi,
      "_",
    );

    doc.save(`${certificate.certificateId}_${safeName}.pdf`);
  };

  const isValid = certificate?.status?.toLowerCase() === "valid";

  return (
    <main className="verify-page">
      <section className="verify-container">
        <div className="verify-heading">
          <span className="verify-eyebrow">
            CREDVAULT / PUBLIC VERIFICATION
          </span>

          <h1>
            Verify <span>Certificate.</span>
          </h1>

          <p>
            Enter your Certificate ID to verify the authenticity and current
            status of your certificate.
          </p>
        </div>

        <form className="verify-form" onSubmit={handleVerify}>
          <label htmlFor="certificateId">Certificate ID</label>

          <input
            type="text"
            id="certificateId"
            value={certificateId}
            onChange={(e) => {
              setCertificateId(e.target.value);
              setCertificate(null);
              setError("");
            }}
            placeholder="Example: CERT-XXXXXXXX-XXXXXX"
          />

          <button type="submit" className="verify-button" disabled={loading}>
            {loading ? "Verifying..." : "Verify Certificate →"}
          </button>

          {error && <div className="verify-error">{error}</div>}
        </form>

        {certificate && (
          <section className="verify-result">
            <div className="verify-result-heading">
              <div>
                <span className="verify-eyebrow">VERIFICATION RESULT</span>
                <h2>Certificate Found</h2>
              </div>

              <span
                className={`verify-status ${isValid ? "valid" : "revoked"}`}
              >
                {certificate.status || "Valid"}
              </span>
            </div>

            <div className="verify-details">
              <div className="verify-detail-item">
                <span>Certificate ID</span>
                <strong>{certificate.certificateId}</strong>
              </div>

              <div className="verify-detail-item">
                <span>Recipient Name</span>
                <strong>{certificate.name}</strong>
              </div>

              <div className="verify-detail-item">
                <span>Phone Number</span>
                <strong>{certificate.phone || "Not available"}</strong>
              </div>

              <div className="verify-detail-item">
                <span>Issued On</span>
                <strong>{formatDate(certificate.issuedOn)}</strong>
              </div>

              <div className="verify-detail-item">
                <span>City</span>
                <strong>{certificate.city || "Not available"}</strong>
              </div>

              <div className="verify-detail-item">
                <span>State</span>
                <strong>{certificate.state || "Not available"}</strong>
              </div>
            </div>

            {isValid ? (
              <div className="verify-success">
                <strong>✓ Valid Certificate</strong>
                <p>
                  This certificate exists in CredVault and is currently valid.
                </p>

                <button
                  type="button"
                  className="download-certificate-button"
                  onClick={downloadCertificate}
                >
                  Download Certificate PDF ↓
                </button>
              </div>
            ) : (
              <div className="verify-revoked">
                <strong>Certificate Revoked</strong>
                <p>
                  This certificate has been revoked and is no longer valid.
                  Download is unavailable.
                </p>
              </div>
            )}
          </section>
        )}
      </section>
    </main>
  );
}

export default Verify;
