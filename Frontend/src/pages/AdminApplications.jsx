import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/AdminApplications.css";

function AdminApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");
  const navigate = useNavigate();

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("adminToken");

      if (!token) {
        navigate("/admin/login");
        return;
      }

      const response = await api.get("/api/admin/applications");

      const data = response.data.applications || response.data;
      setApplications(Array.isArray(data) ? data : []);
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("credvaultAdmin");
        navigate("/admin/login");
        return;
      }

      setError(
        err.response?.data?.message ||
          "Unable to load applications. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const updateStatus = async (applicationId, newStatus) => {
    try {
      setUpdatingId(applicationId);
      setError("");

      const endpoint = newStatus === "Approved" ? "approve" : "reject";

      const response = await api.patch(
        `/api/admin/applications/${applicationId}/${endpoint}`,
        {},
      );

      await fetchApplications();

      if (newStatus === "Approved") {
        const certificateId =
          response.data.certificateId ||
          response.data.certificate?.certificateId;

        alert(
          certificateId
            ? `Certificate Issued Successfully!\n\nCertificate ID: ${certificateId}`
            : "Application approved and certificate issued successfully!",
        );
      } else {
        alert("Application rejected successfully.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          `Unable to ${newStatus.toLowerCase()} this application.`,
      );
    } finally {
      setUpdatingId("");
    }
  };

  return (
    <main className="admin-applications-page">
      <div className="admin-applications-container">
        <div className="admin-applications-heading">
          <span>CREDVAULT / ADMINISTRATION</span>

          <h1>Applications</h1>

          <p>
            Review certificate applications and issue or reject certificates.
          </p>

          <button
            className="certificates-navigation-button"
            onClick={() => navigate("/admin/certificates")}
          >
            <span>View Certificates</span>
            <span>→</span>
          </button>
        </div>

        <div className="applications-summary">
          <div className="summary-card">
            <span>Total Applications</span>
            <h2>{applications.length}</h2>
          </div>

          <div className="summary-card">
            <span>Pending</span>
            <h2>
              {applications.filter((app) => app.status === "Pending").length}
            </h2>
          </div>

          <div className="summary-card">
            <span>Approved</span>
            <h2>
              {applications.filter((app) => app.status === "Approved").length}
            </h2>
          </div>

          <div className="summary-card">
            <span>Rejected</span>
            <h2>
              {applications.filter((app) => app.status === "Rejected").length}
            </h2>
          </div>
        </div>

        <section className="applications-table-section">
          <h2>All Applications</h2>

          {loading ? (
            <div className="applications-empty">
              <h3>Loading Applications...</h3>
            </div>
          ) : error ? (
            <div className="applications-empty">
              <h3>{error}</h3>
              <button onClick={fetchApplications}>Try Again</button>
            </div>
          ) : applications.length === 0 ? (
            <div className="applications-empty">
              <h3>No Applications Found</h3>
              <p>
                Applications submitted through the Request Certificate page will
                appear here.
              </p>
            </div>
          ) : (
            <div className="applications-table-wrapper">
              <table className="applications-table">
                <thead>
                  <tr>
                    <th>Application ID</th>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Gender</th>
                    <th>City</th>
                    <th>State</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {applications.map((application) => (
                    <tr key={application.applicationId}>
                      <td className="application-id">
                        {application.applicationId}
                      </td>
                      <td>{application.name}</td>
                      <td>{application.phone}</td>
                      <td>{application.gender}</td>
                      <td>{application.city}</td>
                      <td>{application.state}</td>

                      <td>
                        <span
                          className={`application-status ${(application.status || "Pending").toLowerCase()}`}
                        >
                          {application.status || "Pending"}
                        </span>
                      </td>

                      <td>
                        <div className="application-actions">
                          <button
                            className="issue-button"
                            onClick={() =>
                              updateStatus(
                                application.applicationId,
                                "Approved",
                              )
                            }
                            disabled={
                              updatingId === application.applicationId ||
                              application.status === "Approved" ||
                              application.status === "Rejected"
                            }
                          >
                            {updatingId === application.applicationId
                              ? "Please wait..."
                              : "Issue"}
                          </button>

                          <button
                            className="reject-button"
                            onClick={() =>
                              updateStatus(
                                application.applicationId,
                                "Rejected",
                              )
                            }
                            disabled={
                              updatingId === application.applicationId ||
                              application.status === "Rejected" ||
                              application.status === "Approved"
                            }
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default AdminApplications;
