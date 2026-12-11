import { Link } from "react-router-dom";
import { ShieldCheck, ArrowUpRight } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <Link to="/" className="brand">
            <span className="brand-icon">
              <ShieldCheck size={23} />
            </span>
            <span>
              Cred<span className="brand-highlight">Vault</span>
            </span>
          </Link>
          <p>
            Secure, simple and transparent digital certificate issuing and
            verification.
          </p>
        </div>

        <div className="footer-links">
          <h4>Platform</h4>
          <Link to="/request">Request Certificate</Link>
          <Link to="/track">Track Application</Link>
          <Link to="/verify">Verify Certificate</Link>
        </div>

        <div className="footer-links">
          <h4>Administration</h4>
          <Link to="/admin/login">
            Admin Portal <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} CredVault. All rights reserved.
        </span>
        <span>Built for secure digital credentials.</span>
      </div>
    </footer>
  );
}

export default Footer;