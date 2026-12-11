import { Link, NavLink } from "react-router-dom";
import { motion } from "motion/react";
import { ShieldCheck, Sun, Moon, Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "Request", path: "/request" },
    { name: "Track", path: "/track" },
    { name: "Verify", path: "/verify" },
  ];

  return (
    <motion.header
      className="navbar"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="nav-container">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-icon">
            <ShieldCheck size={25} />
          </span>
          <span>
            Cred<span className="brand-highlight">Vault</span>
          </span>
        </Link>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                isActive ? "nav-link active-link" : "nav-link"
              }
            >
              {link.name}
            </NavLink>
          ))}

          <button
            className="mobile-theme-button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
            Switch theme
          </button>

          <Link
            to="/admin/login"
            className="mobile-admin-link"
            onClick={() => setMenuOpen(false)}
          >
            Admin Portal <ArrowUpRight size={16} />
          </Link>
        </nav>

        <div className="nav-actions">
          <button
            className="theme-button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <Link to="/admin/login" className="admin-button">
            Admin Portal <ArrowUpRight size={16} />
          </Link>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
    </motion.header>
  );
}

export default Navbar;
