import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/AdminCertificates.css";

function AdminCertificates() {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [revokingId, setRevokingId] = useState("");
  const navigate = useNavigate();

  const fetchCertificates = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("adminToken");

      if (!token) {
        navigate("/admin/login");
        return;
      }

      const response = await api.get("/api/admin/certificates");

      const data = response.data.certificates || response.data;
      setCertificates(Array.isArray(data) ? data : []);
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("credvaultAdmin");
        navigate("/admin/login");
        return;
      }

      setError(
        err.response?.data?.message ||
          "Unable to load certificates. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCertificates();
  }, []);

  const handleRevoke = async (certificateId) => {
    const confirmed = window.confirm(
      `Are you sure you want to revoke certificate ${certificateId}?`,
    );

    if (!confirmed) return;

    try {
      setRevokingId(certificateId);
      setError("");

      await api.get(`/api/admin/certificates/${certificateId}/revoke`);

      await fetchCertificates();

      alert("Certificate revoked successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to revoke this certificate.",
      );
    } finally {
      setRevokingId("");
    }
  };

  return (
    <main className="admin-certificates-page">
      <div className="certificates-header">
        <div>
          <span className="certificates-eyebrow">CREDVAULT ADMIN</span>
          <h1>Certificates</h1>
          <p>Manage and monitor issued certificates.</p>
        </div>

        <div className="certificates-count">
          Total Certificates: <strong>{certificates.length}</strong>
        </div>
      </div>

      <button
        className="certificates-navigation-button"
        onClick={() => navigate("/admin/applications")}
      >
        ← Back to Applications
      </button>
      
      {error && (
        <div className="certificates-error">
          {error}
          <button onClick={fetchCertificates}>Try Again</button>
        </div>
      )}

      <div className="certificates-table-container">
        <table className="certificates-table">
          <thead>
            <tr>
              <th>Certificate ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>City</th>
              <th>State</th>
              <th>Issued On</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="8" className="certificates-empty">
                  Loading certificates...
                </td>
              </tr>
            ) : certificates.length > 0 ? (
              certificates.map((certificate, index) => {
                const certificateId =
                  certificate.certificateId ||
                  certificate.id ||
                  `CERT-${index + 1}`;

                return (
                  <tr key={certificateId}>
                    <td className="certificate-id">{certificateId}</td>
                    <td>{certificate.name || certificate.holderName || "-"}</td>
                    <td>{certificate.phone || "-"}</td>
                    <td>{certificate.city || "-"}</td>
                    <td>{certificate.state || "-"}</td>
                    <td>
                      {certificate.issuedOn || certificate.issuedDate
                        ? new Date(
                            certificate.issuedOn || certificate.issuedDate,
                          ).toLocaleDateString("en-IN")
                        : "-"}
                    </td>
                    <td>
                      <span
                        className={`certificate-status ${
                          certificate.status === "Revoked" ? "revoked" : "valid"
                        }`}
                      >
                        {certificate.status || "Valid"}
                      </span>
                    </td>
                    <td>
                      <button
                        className="revoke-button"
                        onClick={() => handleRevoke(certificateId)}
                        disabled={
                          certificate.status === "Revoked" ||
                          revokingId === certificateId
                        }
                      >
                        {revokingId === certificateId
                          ? "Please wait..."
                          : "Revoke"}
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="8" className="certificates-empty">
                  <div className="empty-icon">📄</div>
                  <h3>No Certificates Found</h3>
                  <p>Issued certificates will appear here.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}

export default AdminCertificates;
