import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef, useState } from "react";
import "./App.css";

const projects = [
  {
    id: 1,
    tag: "n8n • Airtable • SerpApi",
    title: " AI Project Manager Agent Workflow",
    summary:
      "An n8n-built, Gemini-powered AI Project Management Assistant that operates via Telegram to manage course catalogs, Gmail communications, Google Calendar scheduling, and web searches backed by Airtable.",
    details:
      "An automated, intelligent Project Management Assistant built using n8n. Powered by the Google Gemini Chat Model, this AI agent interacts through Telegram to manage online course catalogues, handle communications via Gmail, schedule events in Google Calendar, and perform web searches via SerpApi—all connected to an Airtable backend database.",
    image:
      "C:\Users\Ali MohamedElgeioshe\Desktop\my-portfolio\Screenshot 2026-12-24 214722.png",
    tech: ["n8n", "AI Agent", "LLM", "Airtable"],
    github: "https://github.com/alielgeioshe79",
    size: "wide",
  },
  {
    id: 2,
    tag: "n8n • Supabase Vector",
    title: "Rage AI Agent",
    summary:
      "Autonomous RAG agent powered by n8n and Supabase vector stores for context-aware knowledge retrieval.",
    details:
      "Designed an intelligent retrieval-augmented generation (RAG) workflow connecting n8n automation pipelines with Supabase pgvector embeddings for fast, accurate Q&A responses.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    tech: ["n8n", "Supabase", "RAG", "LLM"],
    github: "https://github.com/alielgeioshe79/Rage-AI-Agent-by-N8N",
    size: "normal",
  },
  {
    id: 3,
    tag: "FinTech • B2B",
    title: "سند (Sanad)",
    summary:
      "Embedded supply-chain and invoice financing platform featuring AI alternative credit scoring and fraud detection.",
    details:
      "Architected product workflows, unit economics, and AI alternative credit scoring concepts connecting suppliers, merchants, and partner banks with graph-based fraud detection.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    tech: ["FinTech", "Credit Scoring", "System Design"],
    github: "https://github.com/alielgeioshe79",
    size: "normal",
  },
  {
    id: 4,
    tag: "Workflow Automation • DEPI",
    title: "AI Exam & Grading Pipeline",
    summary:
      "24/7 Azure-hosted n8n automation for quiz generation, lecturer review, and instant email grading feedback.",
    details:
      "Graduation project for DEPI Round 5 (AI Automation track). Automates exam creation, structured lecturer approval flows, automated scheduling, and instant student feedback emails.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    tech: ["n8n", "Azure", "Docker", "Automation"],
    github: "https://github.com/alielgeioshe79",
    size: "wide",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const heroRef = useRef(null);

  // Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Hero Parallax
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(heroProgress, [0, 1], [0, 90]);
  const textY = useTransform(heroProgress, [0, 1], [0, 50]);

  return (
    <div className="page">
      {/* Top Progress Bar */}
      <motion.div className="progress-bar" style={{ scaleX }} />

      {/* Soft Ambient Blue Shapes */}
      <motion.div
        className="orb orb-1"
        animate={{ x: [0, 40, -20, 0], y: [0, -30, 35, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="orb orb-2"
        animate={{ x: [0, -35, 25, 0], y: [0, 40, -25, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Navbar */}
      <motion.header
        className="navbar"
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55 }}
      >
        <a href="#top" className="logo">
          ali<span>.dev</span>
        </a>
        <nav className="nav-links">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact" className="nav-cta">
            Let&apos;s Talk
          </a>
        </nav>
      </motion.header>

      {/* Hero Section */}
      <section className="hero" id="top" ref={heroRef}>
        <motion.div
          className="hero-text"
          style={{ y: textY }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="status-pill" variants={fadeUp}>
            <span className="pulse-dot" />
            Available for AI Automation &amp; Software Engineering
          </motion.div>

          <motion.h1 variants={fadeUp}>
            Designing clean systems that{" "}
            <span className="blue-gradient">think &amp; automate.</span>
          </motion.h1>

          <motion.p className="hero-desc" variants={fadeUp}>
            I&apos;m <strong>Ali Elgeioshe</strong>, a Software Engineer &amp; AI
            Automation Specialist building intelligent n8n workflows, Python
            platforms, and modern web experiences.
          </motion.p>

          <motion.div className="hero-actions" variants={fadeUp}>
            <motion.a
              href="#projects"
              className="btn-primary"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 380, damping: 20 }}
            >
              View Projects
            </motion.a>
            <motion.a
              href="https://github.com/alielgeioshe79"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 380, damping: 20 }}
            >
              GitHub Profile ↗
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Hero Visual Card with Parallax */}
        <motion.div
          className="hero-visual"
          style={{ y: imageY }}
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="visual-frame">
            <img
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80"
              alt="Clean Software Workspace"
            />
          </div>
          <motion.div
            className="floating-chip chip-top"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <strong>2+ Years</strong>
            <span>Engineering</span>
          </motion.div>
          <motion.div
            className="floating-chip chip-bottom"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <strong>n8n &amp; AI</strong>
            <span>Automation</span>
          </motion.div>
        </motion.div>
      </section>

      {/* Highlights Strip */}
      <motion.section
        className="stats-strip"
        id="about"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
      >
        <div className="stat-item">
          <h3>n8n + AI</h3>
          <p>Autonomous multi-agent workflows</p>
        </div>
        <div className="stat-item">
          <h3>Python &amp; Data</h3>
          <p>Scalable APIs &amp; smart analytics</p>
        </div>
        <div className="stat-item">
          <h3>React &amp; Motion</h3>
          <p>Smooth, modern web interfaces</p>
        </div>
      </motion.section>

      {/* Projects Bento Grid */}
      <section className="section" id="projects">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
        >
          <span className="eyebrow">SELECTED WORK</span>
          <h2>Featured Projects</h2>
          <p>Click any project card to explore details, tech stack, and links.</p>
        </motion.div>

        <motion.div
          className="bento-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {projects.map((project) => (
            <motion.article
              key={project.id}
              className={`bento-card ${project.size === "wide" ? "span-2" : ""}`}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              onClick={() => setSelectedProject(project)}
            >
              <div className="card-img-box">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="card-body">
                <span className="card-tag">{project.tag}</span>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <div className="card-footer">
                  <span className="explore-text">View Details →</span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      {/* Contact Section */}
      <section className="section" id="contact">
        <motion.div
          className="contact-box"
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">GET IN TOUCH</span>
          <h2>Let&apos;s build something smart together.</h2>
          <p>
            Have a workflow to automate or a web app to launch? Send me a quick
            message.
          </p>
      <form
        className="contact-form"
        action="https://api.web3forms.com/submit"
        method="POST"
      >
        <input type="hidden" name="access_key" value="61b0d9fd-1057-4eab-bad4-89fa47e90241" />
        <div className="form-row">
         <input type="text" name="name" placeholder="Your Name" required />
         <input type="email" name="email" placeholder="Your Email" required />
        </div>
        <textarea
         name="message"
         rows="4"
        placeholder="Tell me about your project..."
        required
       />
       <motion.button
        type="submit"
        className="btn-primary full"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
       >
        Send Message
       </motion.button>
     </form>    
        </motion.div>
      </section>

      <footer className="footer">
        <p>© 2026 Ali Elgeioshe — Crafted with React &amp; Framer Motion</p>
      </footer>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="modal-card"
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={() => setSelectedProject(null)}
              >
                ✕
              </button>
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="modal-img"
              />
              <div className="modal-content">
                <span className="card-tag">{selectedProject.tag}</span>
                <h3>{selectedProject.title}</h3>
                <p>{selectedProject.details}</p>
                <div className="tech-list">
                  {selectedProject.tech.map((item) => (
                    <span key={item} className="tech-chip">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="modal-actions">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                  >
                    Open on GitHub ↗
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}