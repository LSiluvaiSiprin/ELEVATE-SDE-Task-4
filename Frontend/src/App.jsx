import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Request from "./pages/Request";
import Track from "./pages/Track";
import Verify from "./pages/Verify";
import AdminLogin from "./pages/AdminLogin";
import AdminApplications from "./pages/AdminApplications";
import AdminCertificates from "./pages/AdminCertificates";

import "./styles/Home.css";

function ComingSoon({ title }) {
  return (
    <main className="placeholder-page">
      <span className="eyebrow">CREDVAULT PLATFORM</span>
      <h1>{title}</h1>
      <p>This page is coming soon.</p>
    </main>
  );
}

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("adminToken");

  return token ? children : <Navigate to="/admin/login" replace />;
}

function AppLayout() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Citizen Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/request" element={<Request />} />
        <Route path="/track" element={<Track />} />
        <Route path="/verify" element={<Verify />} />

        {/* Admin Pages */}
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin/applications"
          element={
            <ProtectedRoute>
              <AdminApplications />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/certificates"
          element={
            <ProtectedRoute>
              <AdminCertificates />
            </ProtectedRoute>
          }
        />

        {/* 404 Page */}
        <Route path="*" element={<ComingSoon title="Page Not Found" />} />
      </Routes>

      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AppLayout />
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
