import { useState } from "react";
import api from "../services/api";
import "../styles/Request.css";

const states = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

const initialForm = {
  name: "",
  phone: "",
  gender: "",
  city: "",
  state: "",
};

function Request() {
  const [form, setForm] = useState(initialForm);
  const [application, setApplication] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  // Submit application to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await api.post("/api/applications", form);

      if (response.data.success) {
        setApplication({
          ...form,
          applicationId: response.data.applicationId,
          status: response.data.status,
          submittedAt: new Date().toISOString(),
        });
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to submit application. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  // Success screen
  if (application) {
    return (
      <main className="request-page">
        <div className="request-success">
          <div className="success-icon">✓</div>

          <span className="success-label">APPLICATION SUBMITTED</span>

          <h1>Application submitted successfully!</h1>

          <p>Your certificate application has been successfully submitted.</p>

          <div className="application-id-card">
            <span>APPLICATION ID</span>

            <h2>{application.applicationId}</h2>

            <small>Please save your Application ID for future tracking.</small>
          </div>

          <button
            className="request-primary-btn"
            onClick={() => {
              setForm(initialForm);
              setApplication(null);
              setError("");
            }}
          >
            Submit Another Application →
          </button>
        </div>
      </main>
    );
  }

  // Request form
  return (
    <main className="request-page">
      <section className="request-container">
        <div className="request-heading">
          <span className="request-eyebrow">CREDVAULT / CITIZEN SERVICES</span>

          <h1>
            Request <span>Certificate.</span>
          </h1>

          <p>
            Fill in your details below to submit your certificate application.
          </p>
        </div>

        <form className="request-form" onSubmit={handleSubmit}>
          <div className="request-field">
            <label htmlFor="name">
              Full Name <span>*</span>
            </label>

            <input
              type="text"
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="request-field">
            <label htmlFor="phone">
              Phone Number <span>*</span>
            </label>

            <input
              type="tel"
              id="phone"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter 10-digit phone number"
              maxLength={10}
              inputMode="numeric"
              required
            />
          </div>

          <div className="request-field">
            <label>
              Gender <span>*</span>
            </label>

            <div className="gender-options">
              {["Male", "Female", "Other"].map((gender) => (
                <label className="gender-option" key={gender}>
                  <input
                    type="radio"
                    name="gender"
                    value={gender}
                    checked={form.gender === gender}
                    onChange={handleChange}
                    required
                  />

                  <span>{gender}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="request-field">
            <label htmlFor="city">
              City <span>*</span>
            </label>

            <input
              type="text"
              id="city"
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="Enter your city"
              required
            />
          </div>

          <div className="request-field">
            <label htmlFor="state">
              State <span>*</span>
            </label>

            <select
              id="state"
              name="state"
              value={form.state}
              onChange={handleChange}
              required
            >
              <option value="">Select your state</option>

              {states.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>

          {error && <div className="request-error">{error}</div>}

          <div className="request-submit-area">
            <p>Please ensure all information is correct before submitting.</p>

            <button
              type="submit"
              className="request-primary-btn"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Application"}
              {!loading && <span> →</span>}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

export default Request;
