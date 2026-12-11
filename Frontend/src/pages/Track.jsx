import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/Track.css";

function Track() {
  const navigate = useNavigate();

  const [applicationId, setApplicationId] = useState("");
  const [application, setApplication] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTrack = async (e) => {
    e.preventDefault();

    const enteredId = applicationId.trim().replace(/^#/, "").toUpperCase();

    if (!enteredId) {
      setError("Please enter your Application ID.");
      setApplication(null);
      return;
    }

    try {
      setLoading(true);
      setError("");
      setApplication(null);

      const response = await api.get(
        `/api/applications/track/${encodeURIComponent(enteredId)}`,
      );

      setApplication(response.data);
    } catch (err) {
      setApplication(null);
      setError(
        err.response?.data?.message ||
          "Unable to track application. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <main className="track-page">
      <section className="track-container">
        <div className="track-heading">
          <span className="track-eyebrow">
            CREDVAULT / APPLICATION SERVICES
          </span>

          <h1>
            Track <span>Application.</span>
          </h1>

          <p>
            Enter your Application ID to check the current status of your
            certificate application.
          </p>
        </div>

        <form className="track-form" onSubmit={handleTrack}>
          <label htmlFor="applicationId">Application ID</label>

          <input
            type="text"
            id="applicationId"
            value={applicationId}
            onChange={(e) => {
              setApplicationId(e.target.value);
              setError("");
              setApplication(null);
            }}
            placeholder="Example: APP-XXXXXXXX-XXXXXX"
          />

          <button type="submit" className="track-button" disabled={loading}>
            {loading ? "Checking..." : "Track Application →"}
          </button>

          {error && <div className="track-error">{error}</div>}
        </form>

        {application && (
          <section className="track-result">
            <div className="track-result-heading">
              <div>
                <span className="track-eyebrow">APPLICATION DETAILS</span>
                <h2>Application Found</h2>
              </div>

              <span className="track-status">
                {application.status || "Pending"}
              </span>
            </div>

            <div className="track-details">
              <div className="track-detail-item">
                <span>Application ID</span>
                <strong>{application.applicationId}</strong>
              </div>

              <div className="track-detail-item">
                <span>Full Name</span>
                <strong>{application.name}</strong>
              </div>

              <div className="track-detail-item">
                <span>Status</span>
                <strong>{application.status}</strong>
              </div>

              <div className="track-detail-item">
                <span>Submission Date</span>
                <strong>{formatDate(application.submittedAt)}</strong>
              </div>
            </div>

            {application.certificateId &&
              application.certificateStatus !== "Revoked" && (
                <div className="track-certificate">
                  <span className="track-eyebrow">CERTIFICATE ISSUED</span>

                  <h3>Your Certificate ID</h3>

                  <strong className="track-certificate-id">
                    {application.certificateId}
                  </strong>

                  <p>
                    Your certificate has been issued successfully. Use this
                    Certificate ID on the Verify page.
                  </p>

                  <button
                    type="button"
                    className="track-button"
                    onClick={() =>
                      navigate("/verify", {
                        state: { certificateId: application.certificateId },
                      })
                    }
                  >
                    View Certificate →
                  </button>
                </div>
              )}

            {application.certificateStatus === "Revoked" && (
              <div className="track-certificate-pending">
                Your certificate has been revoked. It is no longer valid.
              </div>
            )}

            {!application.certificateId &&
              application.status?.toLowerCase() === "approved" && (
                <div className="track-certificate-pending">
                  Your application is approved, but the Certificate ID is not
                  available yet.
                </div>
              )}

            {!application.certificateId &&
              application.status?.toLowerCase() !== "approved" && (
                <div className="track-certificate-pending">
                  Your Certificate ID will be available here after your
                  application is approved and the certificate is issued.
                </div>
              )}
          </section>
        )}
      </section>
    </main>
  );
}

export default Track;
