import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  FileCheck2,
  Search,
  BadgeCheck,
  LockKeyhole,
  Zap,
  CheckCircle2,
  Fingerprint,
  Globe2,
  FileText,
  Clock3,
} from "lucide-react";

const services = [
  {
    icon: FileText,
    number: "01",
    title: "Request Certificate",
    description:
      "Submit your certificate application through our simple and secure digital process.",
    link: "/request",
    action: "Start application",
  },
  {
    icon: Search,
    number: "02",
    title: "Track Application",
    description:
      "Stay updated on your application status using your unique Application ID.",
    link: "/track",
    action: "Track status",
  },
  {
    icon: BadgeCheck,
    number: "03",
    title: "Verify Certificate",
    description:
      "Verify certificate authenticity and check its current validity online.",
    link: "/verify",
    action: "Verify now",
  },
];

const features = [
  {
    icon: ShieldCheck,
    title: "Secure Verification",
    description: "A dedicated verification process for digital certificates.",
  },
  {
    icon: Zap,
    title: "Simple Process",
    description: "Easy application and tracking without complicated steps.",
  },
  {
    icon: Globe2,
    title: "Digital Access",
    description: "Access certificate services online from anywhere.",
  },
];

const steps = [
  {
    number: "01",
    title: "Submit Request",
    description:
      "Complete your details and submit your certificate application.",
  },
  {
    number: "02",
    title: "Track Progress",
    description: "Use your Application ID to follow the application status.",
  },
  {
    number: "03",
    title: "Verify Certificate",
    description:
      "Verify your issued certificate using its unique Certificate ID.",
  },
];

function Home() {
  return (
    <main className="home-page">
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="hero-container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="hero-label">
              <span className="live-dot" />
              DIGITAL CERTIFICATE PLATFORM
            </div>

            <h1>
              Your Credentials.
              <br />
              <span>Our Commitment</span>
              <br />
              To Trust.
            </h1>

            <p className="hero-description">
              Welcome to CredVault, a smarter way to request, track and verify
              digital certificates with confidence. Simple, transparent and
              secure.
            </p>

            <div className="hero-actions">
              <Link to="/request" className="primary-button">
                Request Certificate <ArrowRight size={18} />
              </Link>

              <Link to="/verify" className="secondary-button">
                Verify Certificate <ShieldCheck size={18} />
              </Link>
            </div>

            <div className="hero-trust">
              <div className="trust-icon">
                <LockKeyhole size={16} />
              </div>
              <span>Secure digital experience</span>
              <span className="trust-divider">·</span>
              <span>Easy application tracking</span>
            </div>
          </motion.div>

          {/* CERTIFICATE VISUAL */}
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.85, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="floating-tag tag-top">
              <ShieldCheck size={17} />
              Secure Platform
            </div>

            <motion.div
              className="certificate-card animate-float"
              whileHover={{ rotate: 0, scale: 1.035 }}
            >
              <div className="certificate-top">
                <div className="certificate-logo">
                  <ShieldCheck size={25} />
                </div>
                <span>CRE DVAULT</span>
                <span className="certificate-seal">
                  <BadgeCheck size={25} />
                </span>
              </div>

              <div className="certificate-body">
                <span className="certificate-small">DIGITAL CREDENTIAL</span>

                <h2>Certificate</h2>

                <p>This certificate is presented to</p>

                <h3>John Anderson</h3>

                <div className="certificate-line" />

                <p>For successful verification and authentication</p>
              </div>

              <div className="certificate-bottom">
                <div>
                  <span>Certificate ID</span>
                  <strong>CV-2026-0001</strong>
                </div>
                <div className="certificate-stamp">
                  <CheckCircle2 size={23} />
                  <span>VERIFIED</span>
                </div>
              </div>
            </motion.div>

            <div className="floating-tag tag-bottom">
              <CheckCircle2 size={18} />
              Authentic & Verified
            </div>
          </motion.div>
        </div>

        <div className="hero-bottom-line" />
      </section>

      {/* SERVICES */}
      <section className="services-section section-padding" id="services">
        <div className="section-heading">
          <span className="eyebrow">OUR SERVICES</span>
          <h2>
            Everything you need,
            <span> in one place.</span>
          </h2>
          <p>
            A complete digital certificate experience, designed to make every
            step simple.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.number}
                className="service-card"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{ y: -9 }}
              >
                <div className="service-card-top">
                  <div className="service-icon">
                    <Icon size={25} />
                  </div>
                  <span>{service.number}</span>
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <Link to={service.link} className="service-link">
                  {service.action}
                  <ArrowUpRight size={18} />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="process-section section-padding">
        <div className="section-heading">
          <span className="eyebrow">HOW IT WORKS</span>
          <h2>
            Three steps.
            <span> One simple process.</span>
          </h2>
          <p>
            From application to verification, everything is straightforward.
          </p>
        </div>

        <div className="process-grid">
          {steps.map((step, index) => (
            <motion.div
              className="process-card"
              key={step.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <div className="process-number">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section section-padding">
        <div className="features-container">
          <div className="features-content">
            <span className="eyebrow">WHY CREDVAULT</span>
            <h2>
              Built around
              <span> trust and simplicity.</span>
            </h2>
            <p>
              Manage certificate services through a clear, accessible and
              easy-to-use digital platform.
            </p>

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div className="feature-item" key={feature.title}>
                  <div className="feature-icon">
                    <Icon size={21} />
                  </div>
                  <div>
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <motion.div
            className="features-visual"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="feature-visual-glow" />

            <div className="feature-main-card">
              <div className="feature-main-icon">
                <Fingerprint size={45} />
              </div>
              <span>YOUR DIGITAL TRUST</span>
              <h3>Confidence in every credential.</h3>
              <p>
                A streamlined platform for certificate applications and
                verification.
              </p>

              <div className="feature-check">
                <CheckCircle2 size={18} />
                Designed for transparency
              </div>
            </div>

            <div className="feature-mini-card">
              <Clock3 size={20} />
              <div>
                <strong>Track anytime</strong>
                <span>Application status</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-card">
          <div className="cta-glow" />

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="cta-icon">
              <FileCheck2 size={28} />
            </div>

            <span className="eyebrow">GET STARTED TODAY</span>

            <h2>
              Your certificate journey
              <br />
              starts <span>here.</span>
            </h2>

            <p>
              Start your certificate application through CredVault and
              experience a simpler digital process.
            </p>

            <Link to="/request" className="primary-button">
              Get Started <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

export default Home;
