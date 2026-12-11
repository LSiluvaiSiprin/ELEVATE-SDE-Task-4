import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await api.post("/api/admin/login", {
        username: username.trim(),
        password,
      });

      localStorage.setItem("adminToken", response.data.token);

      localStorage.setItem(
        "credvaultAdmin",
        JSON.stringify(response.data.admin),
      );

      navigate("/admin/applications");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to login. Please check your connection.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="admin-login-page">
      <section className="admin-login-card">
        <div className="admin-login-logo">
          <span>CV</span>
        </div>

        <span className="admin-login-eyebrow">CREDVAULT ADMINISTRATION</span>

        <h1>
          Welcome <span>Back.</span>
        </h1>

        <p className="admin-login-description">
          Sign in to access your administration dashboard.
        </p>

        <form onSubmit={handleLogin}>
          <div className="admin-login-field">
            <label htmlFor="username">Admin Username</label>

            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError("");
              }}
              placeholder="Enter your admin username"
              required
            />
          </div>

          <div className="admin-login-field">
            <label htmlFor="password">Password</label>

            <div className="admin-password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                placeholder="Enter your password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {error && <div className="admin-login-error">{error}</div>}

          <button
            type="submit"
            className="admin-login-button"
            disabled={loading}
          >
            {loading ? "Signing In..." : "Sign In to Dashboard →"}
          </button>
        </form>

        <div className="admin-login-footer">
          Secure Admin Access · CredVault
        </div>
      </section>
    </main>
  );
}

export default AdminLogin;