import React, { useState } from 'react';
import { motion, AnimatePresence, easeInOut, easeOut } from 'framer-motion';
import './LandingPage.css';
import { useNavigate } from 'react-router';

const LandingPage: React.FC = () => {
  const router = useNavigate()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const handleGetAccess = () => {
    // TODO: Implement checkout/payment logic
    router('/auth/login');
  };

  const handleTryDemo = () => {
    // TODO: Implement demo logic
    console.log('Try Demo clicked');
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: easeOut }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardHover = {
    hover: {
      y: -8,
      scale: 1.02,
      transition: { duration: 0.2, ease: easeOut }
    }
  };

  const buttonHover = {
    hover: {
      scale: 1.05,
      transition: { duration: 0.2, ease: easeOut }
    },
    tap: {
      scale: 0.95
    }
  };

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      x: "100%",
      transition: { duration: 0.3, ease: easeInOut }
    },
    open: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3, ease: easeInOut }
    }
  };

  return (
    <div className="wrap">
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="brand"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          <div className="brand-badge"></div>
          DIGITAL<span style={{ color: 'var(--edge)' }}>EDGE</span>
        </motion.div>

        {/* Mobile menu button */}
        <motion.button
          className={`mobile-menu-btn ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.1 }}
        >
          <span></span>
          <span></span>
          <span></span>
        </motion.button>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.nav
              className="mobile-open"
              variants={mobileMenuVariants}
              initial="closed"
              animate="open"
              exit="closed"
            >
              <motion.a
                href="#features"
                onClick={(e) => { e.preventDefault(); scrollToSection('features'); }}
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                Features
              </motion.a>
              <motion.a
                href="#coverage"
                onClick={(e) => { e.preventDefault(); scrollToSection('coverage'); }}
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                Coverage
              </motion.a>
              <motion.a
                href="#pricing"
                onClick={(e) => { e.preventDefault(); scrollToSection('pricing'); }}
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                Pricing
              </motion.a>
              <motion.a
                className="cta"
                href="#get-access"
                onClick={(e) => { e.preventDefault(); handleGetAccess(); }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Early Access
              </motion.a>
            </motion.nav>
          )}
        </AnimatePresence>

        <motion.nav className={isMobileMenuOpen ? 'mobile-open' : ''}>
          <motion.a
            href="#features"
            onClick={(e) => { e.preventDefault(); scrollToSection('features'); }}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
          >
            Features
          </motion.a>
          <motion.a
            href="#coverage"
            onClick={(e) => { e.preventDefault(); scrollToSection('coverage'); }}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
          >
            Coverage
          </motion.a>
          <motion.a
            href="#pricing"
            onClick={(e) => { e.preventDefault(); scrollToSection('pricing'); }}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
          >
            Pricing
          </motion.a>
          <motion.a
            className="cta"
            href="#get-access"
            onClick={(e) => { e.preventDefault(); handleGetAccess(); }}
            variants={buttonHover}
            whileHover="hover"
            whileTap="tap"
          >
            Get Early Access
          </motion.a>
        </motion.nav>
      </motion.header>

      <section className="hero">
        <motion.div
          initial="initial"
          animate="animate"
          variants={fadeInUp}
        >
          <motion.div
            className="pill"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            🚀 Go-Live in 24 Hours
          </motion.div>
          <motion.h1
            className="h1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Master <span className="accent">A+</span> with Real Exam Practice
          </motion.h1>
          <motion.p
            className="lead"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            A high-impact testing system engineered by a Cisco & AWS Academy instructor.
            Train like it's game day—timed, scored, explained.
          </motion.p>
          <motion.div
            className="btnrow"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <motion.a
              className="cta"
              href="#get-access"
              onClick={(e) => { e.preventDefault(); handleGetAccess(); }}
              variants={buttonHover}
              whileHover="hover"
              whileTap="tap"
            >
              Get Early Access
            </motion.a>
            <motion.a
              className="btn"
              href="#features"
              onClick={(e) => { e.preventDefault(); scrollToSection('features'); }}
              variants={buttonHover}
              whileHover="hover"
              whileTap="tap"
            >
              See Features
            </motion.a>
          </motion.div>
          <motion.div
            className="badgebar"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <motion.span
              className="badge"
              whileHover={{ scale: 1.1, y: -2 }}
              transition={{ duration: 0.2 }}
            >
              Exam-Style PBQs
            </motion.span>
            <motion.span
              className="badge"
              whileHover={{ scale: 1.1, y: -2 }}
              transition={{ duration: 0.2 }}
            >
              Mobile-Friendly
            </motion.span>
            <motion.span
              className="badge"
              whileHover={{ scale: 1.1, y: -2 }}
              transition={{ duration: 0.2 }}
            >
              Timed Sets
            </motion.span>
            <motion.span
              className="badge"
              whileHover={{ scale: 1.1, y: -2 }}
              transition={{ duration: 0.2 }}
            >
              Detailed Explanations
            </motion.span>
          </motion.div>
        </motion.div>

        <motion.div
          className="panel live"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 0.8, ease: easeOut }}
          whileHover={{ y: -5 }}
        >
          <motion.div
            className="tag"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            LIVE PRACTICE
          </motion.div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
          >
            Sample Question
          </motion.h3>
          <motion.div
            className="qbox"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.5 }}
          >
            <div>
              Which Windows 10 utility would you use to view startup impact and disable apps from launching at boot?
            </div>
            <ol type="A" style={{ margin: '10px 0 0 18px' }}>
              <li>System Configuration (msconfig)</li>
              <li><strong>Task Manager</strong></li>
              <li>Device Manager</li>
              <li>Services.msc</li>
            </ol>
            <div className="ans">
              <span className="correct">Correct: B — Task Manager</span> lets you review startup impact and disable entries under the Startup tab.
            </div>
          </motion.div>
          <motion.div
            className="actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.5 }}
          >
            <motion.a
              className="btn primary"
              href="#get-access"
              onClick={(e) => { e.preventDefault(); handleGetAccess(); }}
              variants={buttonHover}
              whileHover="hover"
              whileTap="tap"
            >
              Take a Timed Quiz
            </motion.a>
            <motion.a
              className="btn"
              href="#features"
              onClick={(e) => { e.preventDefault(); scrollToSection('features'); }}
              variants={buttonHover}
              whileHover="hover"
              whileTap="tap"
            >
              View Explanations
            </motion.a>
          </motion.div>
        </motion.div>
      </section>

      <motion.section
        id="features"
        className="section"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Features
        </motion.h2>
        <motion.p
          className="muted"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          Everything you need to train with purpose and pass with confidence.
        </motion.p>
        <motion.div
          className="grid4"
          style={{ marginTop: '16px' }}
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div
            className="card"
            variants={cardHover}
            whileHover="hover"
          >
            <h3>Exam-Style Questions</h3>
            <p className="muted">
              Mapped to CompTIA A+ Core 1 & Core 2 objectives; includes MCQ and PBQ-style scenarios.
            </p>
          </motion.div>
          <motion.div
            className="card"
            variants={cardHover}
            whileHover="hover"
          >
            <h3>Instant Feedback</h3>
            <p className="muted">
              Clear explanations teach the "why" behind each answer so knowledge sticks.
            </p>
          </motion.div>
          <motion.div
            className="card"
            variants={cardHover}
            whileHover="hover"
          >
            <h3>Mobile-Friendly</h3>
            <p className="muted">
              Train anywhere—desktop, tablet, or phone—without losing your progress.
            </p>
          </motion.div>
          <motion.div
            className="card"
            variants={cardHover}
            whileHover="hover"
          >
            <h3>Instructor-Built</h3>
            <p className="muted">
              Created by a Cisco & AWS Academy instructor—battle-tested in real classrooms.
            </p>
          </motion.div>
        </motion.div>
      </motion.section>

      <motion.section
        id="coverage"
        className="section two"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <motion.div
          className="card"
          variants={cardHover}
          whileHover="hover"
        >
          <h3>Core 1 — Hardware</h3>
          <p className="muted">
            Covers: Mobile Devices (15%), Networking (20%), Hardware (25%), Virtualization & Cloud (11%),
            Hardware & Network Troubleshooting (29%).
          </p>
          <motion.a
            className="btn"
            href="#get-access"
            onClick={(e) => { e.preventDefault(); handleGetAccess(); }}
            variants={buttonHover}
            whileHover="hover"
            whileTap="tap"
          >
            Practice Core 1
          </motion.a>
        </motion.div>
        <motion.div
          className="card"
          variants={cardHover}
          whileHover="hover"
        >
          <h3>Core 2 — Software</h3>
          <p className="muted">
            Covers: Operating Systems (31%), Security (25%), Software Troubleshooting (22%),
            Operational Procedures (22%).
          </p>
          <motion.a
            className="btn"
            href="#get-access"
            onClick={(e) => { e.preventDefault(); handleGetAccess(); }}
            variants={buttonHover}
            whileHover="hover"
            whileTap="tap"
          >
            Practice Core 2
          </motion.a>
        </motion.div>
        <motion.p
          className="muted"
          style={{ gridColumn: '1/-1', margin: '6px 0 0' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Source: Official CompTIA A+ exam objectives (220-1101 & 220-1102).
        </motion.p>
      </motion.section>

      <motion.section
        className="section"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          How it works
        </motion.h2>
        <motion.div
          className="grid4"
          style={{ marginTop: '16px' }}
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div
            className="card"
            variants={cardHover}
            whileHover="hover"
          >
            <strong>1.</strong> Pick Core 1 or Core 2.
          </motion.div>
          <motion.div
            className="card"
            variants={cardHover}
            whileHover="hover"
          >
            <strong>2.</strong> Take a 50-question timed set (auto-shuffled).
          </motion.div>
          <motion.div
            className="card"
            variants={cardHover}
            whileHover="hover"
          >
            <strong>3.</strong> Review explanations & PBQ-style walk-throughs.
          </motion.div>
          <motion.div
            className="card"
            variants={cardHover}
            whileHover="hover"
          >
            <strong>4.</strong> Track readiness & close gaps fast.
          </motion.div>
        </motion.div>
      </motion.section>

      <motion.section
        className="section"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Results
        </motion.h2>
        <motion.div
          className="two"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div
            className="card"
            variants={cardHover}
            whileHover="hover"
          >
            <h3>What learners say</h3>
            <p className="muted">"Harder than the real thing—in a good way. I walked into the A+ confident."</p>
            <p className="muted">"The PBQ drills were spot on."</p>
          </motion.div>
          <motion.div
            className="card"
            variants={cardHover}
            whileHover="hover"
          >
            <h3>Trusted & Secure</h3>
            <motion.div
              className="badgebar"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <motion.span
                className="badge"
                whileHover={{ scale: 1.1, y: -2 }}
                transition={{ duration: 0.2 }}
              >
                Secure Checkout
              </motion.span>
              <motion.span
                className="badge"
                whileHover={{ scale: 1.1, y: -2 }}
                transition={{ duration: 0.2 }}
              >
                Money-Back Guarantee*
              </motion.span>
              <motion.span
                className="badge"
                whileHover={{ scale: 1.1, y: -2 }}
                transition={{ duration: 0.2 }}
              >
                Instructor Verified
              </motion.span>
            </motion.div>
            <p className="muted" style={{ marginTop: '8px' }}>
              Trust badges & testimonials help visitors feel safe and convert. *
            </p>
          </motion.div>
        </motion.div>
      </motion.section>

      <motion.section
        id="pricing"
        className="section"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Pricing
        </motion.h2>
        <motion.div
          className="two"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div
            className="card"
            variants={cardHover}
            whileHover="hover"
          >
            <h3>Full Access</h3>
            <p className="muted">
              Instant access to Core 1 & Core 2, timed sets, PBQ drills, updates included.
            </p>
            <motion.div
              className="btnrow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <motion.a
                className="cta"
                id="get-access"
                href="#"
                onClick={(e) => { e.preventDefault(); handleGetAccess(); }}
                variants={buttonHover}
                whileHover="hover"
                whileTap="tap"
              >
                Get Full Access — $49.99
              </motion.a>
            </motion.div>
            <p className="muted" style={{ marginTop: '8px' }}>
              What happens next: you'll be taken to checkout. After purchase, you'll receive an access link and instructions by email.
            </p>
          </motion.div>
          <motion.div
            className="card"
            variants={cardHover}
            whileHover="hover"
          >
            <h3>Demo</h3>
            <p className="muted">Reset limited access to sample questions and explanations.</p>
            <motion.a
              className="btn"
              href="#"
              onClick={(e) => { e.preventDefault(); handleTryDemo(); }}
              variants={buttonHover}
              whileHover="hover"
              whileTap="tap"
            >
              Try the Demo
            </motion.a>
          </motion.div>
        </motion.div>
      </motion.section>

      <motion.section
        className="section"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          FAQ
        </motion.h2>
        <motion.dl
          className="faq"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.dt
            variants={cardHover}
            whileHover="hover"
          >
            What's on the A+ exams?
          </motion.dt>
          <motion.dd
            initial={{ opacity: 0, height: 0 }}
            whileInView={{ opacity: 1, height: "auto" }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            Core 1 covers mobile devices, networking tech, hardware, virtualization & cloud, and HW/network troubleshooting.
            Core 2 covers OS, security, software troubleshooting, and operational procedures.
          </motion.dd>
          <motion.dt
            variants={cardHover}
            whileHover="hover"
          >
            How many questions & how long?
          </motion.dt>
          <motion.dd
            initial={{ opacity: 0, height: 0 }}
            whileInView={{ opacity: 1, height: "auto" }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Each exam has up to 90 questions in 90 minutes, including multiple-choice, drag-and-drop,
            and performance-based items (PBQs).
          </motion.dd>
          <motion.dt
            variants={cardHover}
            whileHover="hover"
          >
            Will this prepare me for PBQs?
          </motion.dt>
          <motion.dd
            initial={{ opacity: 0, height: 0 }}
            whileInView={{ opacity: 1, height: "auto" }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Yes—our practice includes PBQ-style scenarios with step-by-step explanations.
          </motion.dd>
        </motion.dl>
      </motion.section>

      <motion.footer
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div>© DigitalEdge. Powered by DigitalEdge • All rights reserved.</div>
      </motion.footer>
    </div>
  );
};

export default LandingPage;
