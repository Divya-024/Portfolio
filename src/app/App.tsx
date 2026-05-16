import { useState, useEffect, useRef } from "react";

const ACCENT = "#EBFF57";
const BG = "#0A0A0C";
const CARD_BG = "rgba(26,26,26,0.6)";
const BORDER = "rgba(255,255,255,0.12)";

const NAV_LINKS = [
  { label: "About Me", href: "#about" },
  { label: "My Work", href: "#casestudy" },
  { label: "Contact Me", href: "#contact" },
];

// Image imports — swap src values to real image paths as needed
const COVER_IMAGES = {
  1: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80", // mobile app feel
  2: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&q=80", // motion/animation
  3: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80", // mobile UX
  4: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80", // branding/web
};

// image 3 (the Zonest/Zoho flyer) used inside case study pages
const ZOHO_IMG = "/46.jpg"; // place 46.jpg in your public folder

const CASE_STUDIES = [
  {
    id: 1,
    tag: "Product Design",
    title: "Rapid Design of a Product",
    desc: "A quick look at how I move fast when the timeline is not the most forgiving there is.",
    details: {
      overview:
        "When timelines are tight, design thinking still needs to be thorough. This case study explores how I compressed a full design sprint into 72 hours without sacrificing quality.",
      problem:
        "The client needed a working prototype for investor demo in 3 days. No existing design system, no previous UI work.",
      process: [
        "Rapid stakeholder interview (60 min)",
        "Sketch wireframes → digital in Figma",
        "Component system built on-the-fly",
        "Usability tested with 4 users",
        "Handoff with annotated specs",
      ],
      outcome:
        "Delivered a 24-screen prototype. Investor demo was successful. Product now in development.",
    },
  },
  {
    id: 2,
    tag: "Motion & Interaction",
    title: "Making Things Wiggle With Rive (Professionally)",
    desc: "A quick look at how I'm using Rive in some of the projects I'm working on.",
    details: {
      overview:
        "Rive enables real-time interactive animations that respond to user state. I integrated Rive across 3 client products to bring interfaces to life.",
      problem: "Static UIs felt flat. Clients wanted delight without heavy engineering lift.",
      process: [
        "Audit existing interactions",
        "Identify high-impact moments",
        "Design state machines in Rive",
        "Embed via Rive runtime",
        "QA across devices",
      ],
      outcome:
        "30% increase in time-on-page. Client reported improved NPS scores post-launch.",
    },
  },
  {
    id: 3,
    tag: "UX Research",
    title: "Reducing the Number of Clicks to Improve Task Completion",
    desc: "A look at how I helped to optimise a responsive issue of an application feature.",
    details: {
      overview:
        "Through task analysis and user testing, I identified a checkout flow requiring 11 clicks that could be reduced to 4.",
      problem: "High drop-off rate (68%) at step 3 of a 6-step task flow on mobile.",
      process: [
        "Heatmap + session recording analysis",
        "5 moderated usability tests",
        "Journey mapping",
        "Redesign with progressive disclosure",
        "A/B test new vs old flow",
      ],
      outcome:
        "Task completion rose from 32% to 79%. Clicks reduced from 11 to 4. Drop-off halved.",
    },
  },
  {
    id: 4,
    tag: "Branding & Web",
    title: "Complete Rebranding of a Startup to Earn Client Trust",
    desc: "A walkthrough on rebranding and designing a website for a startup.",
    details: {
      overview:
        "A B2B fintech startup needed to pivot their visual identity to attract enterprise clients and shed their 'early-stage' perception.",
      problem: "The existing brand felt amateurish. Enterprise prospects weren't converting.",
      process: [
        "Brand audit & competitor analysis",
        "Tone of voice workshops",
        "Logo + identity system design",
        "Website redesign in Webflow",
        "Brand guidelines documentation",
      ],
      outcome:
        "3 enterprise deals closed within 2 months of rebrand. Website conversion rate up 140%.",
    },
  },
];

const PROCESS_STEPS = [
  {
    icon: "❓",
    title: 'Understanding the Initial "Why"',
    desc: "I help people build things, but they rarely define what problem they're solving. Once I know what and who I'm solving it for, everything gets much much easier.",
  },
  {
    icon: "🎯",
    title: "Understanding Business Goals",
    desc: "It's not just about making things look good — every project has set goals. Whether it's profit, reach, or recognition, goals need to be clearly defined.",
  },
  {
    icon: "🔄",
    title: "Iterative Designs",
    desc: "Using mood boards, wireframes, style guides, and design reviews, I refine the look and feel step-by-step, until the client is happy (within reason!).",
  },
  {
    icon: "🤝",
    title: "Collaborative Implementation",
    desc: "Skipping working with the implementation team is a mistake. I want to make sure my designs are actually executable. A great design means nothing if it can't be built.",
  },
];

/* ─────────────────────────────────────────
   CASE STUDY FULL PAGE
───────────────────────────────────────── */
function CaseStudyPage({ cs, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 300,
      background: "#000", overflowY: "auto",
      fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
    }}>
      {/* Top bar */}
      <div style={{
        position: "sticky", top: 0, zIndex: 10,
        background: "rgba(0,0,0,0.9)", backdropFilter: "blur(12px)",
        borderBottom: `1px solid ${BORDER}`,
        padding: "0 24px", height: 56,
        display: "flex", alignItems: "center", gap: 16,
      }}>
        <button onClick={onClose} style={{
          display: "flex", alignItems: "center", gap: 8,
          background: "rgba(255,255,255,0.08)", border: `1px solid ${BORDER}`,
          borderRadius: 30, padding: "6px 16px",
          color: "rgba(255,255,255,0.8)", fontSize: 13, fontWeight: 600,
          cursor: "pointer", fontFamily: "inherit",
          transition: "background 0.2s",
        }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.14)"}
          onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
        >
          ← Go Back
        </button>
      </div>

      <div className="cs-page-content" style={{ maxWidth: 860, margin: "0 auto", padding: "48px 24px 80px" }}>
        {/* Tag */}
        <div style={{
          display: "inline-block",
          background: "rgba(235,255,87,0.12)",
          border: `1px solid rgba(235,255,87,0.3)`,
          borderRadius: 30, padding: "4px 14px",
          fontSize: 12, color: ACCENT, fontWeight: 700,
          letterSpacing: 0.5, marginBottom: 20,
        }}>{cs.tag}</div>

        {/* Title */}
        <h1 style={{
          color: "#fff",
          fontSize: "clamp(26px, 4vw, 46px)",
          fontWeight: 800, margin: "0 0 12px",
          lineHeight: 1.15, letterSpacing: -0.5,
        }}>{cs.title}</h1>

        <p style={{
          color: "rgba(255,255,255,0.5)", fontSize: 17,
          lineHeight: 1.7, margin: "0 0 36px",
        }}>{cs.desc}</p>

        {/* Cover image (same as card) */}
        <div style={{
          width: "100%", borderRadius: 20, overflow: "hidden",
          marginBottom: 48, border: `1px solid ${BORDER}`,
        }}>
          <img
            src={COVER_IMAGES[cs.id]}
            alt={cs.title}
            className="cs-cover-img"
            style={{ width: "100%", height: 420, objectFit: "cover", display: "block" }}
          />
        </div>

        {/* Overview */}
        <div style={{ marginBottom: 40 }}>
          <p style={{
            color: "rgba(255,255,255,0.55)", fontSize: 11,
            fontWeight: 700, letterSpacing: 2, textTransform: "uppercase",
            marginBottom: 12,
          }}>Overview</p>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 18, lineHeight: 1.8, margin: 0 }}>
            {cs.details.overview}
          </p>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: BORDER, margin: "40px 0" }} />

        {/* Problem */}
        <div style={{ marginBottom: 40 }}>
          <p style={{
            color: "rgba(255,255,255,0.55)", fontSize: 11,
            fontWeight: 700, letterSpacing: 2, textTransform: "uppercase",
            marginBottom: 12,
          }}>The Problem</p>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 17, lineHeight: 1.8, margin: 0 }}>
            {cs.details.problem}
          </p>
        </div>

        {/* Project image (46.jpg) */}
        <div style={{
          width: "100%", borderRadius: 20, overflow: "hidden",
          marginBottom: 48, border: `1px solid ${BORDER}`,
        }}>
          <img
            src={ZOHO_IMG}
            alt="Project visual"
            style={{ width: "100%", objectFit: "cover", display: "block" }}
          />
        </div>

        {/* Process */}
        <div style={{ marginBottom: 40 }}>
          <p style={{
            color: "rgba(255,255,255,0.55)", fontSize: 11,
            fontWeight: 700, letterSpacing: 2, textTransform: "uppercase",
            marginBottom: 20,
          }}>My Process</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {cs.details.process.map((step, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "flex-start", gap: 16,
                padding: "16px 20px",
                background: "rgba(255,255,255,0.04)",
                border: `1px solid ${BORDER}`, borderRadius: 14,
              }}>
                <span style={{
                  minWidth: 28, height: 28, borderRadius: 8,
                  background: "rgba(235,255,87,0.12)",
                  border: `1px solid rgba(235,255,87,0.25)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: ACCENT, fontSize: 12, fontWeight: 800,
                }}>{i + 1}</span>
                <span style={{ color: "rgba(255,255,255,0.75)", fontSize: 15, lineHeight: 1.6 }}>{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Outcome */}
        <div style={{
          background: "rgba(235,255,87,0.07)",
          border: `1px solid rgba(235,255,87,0.2)`,
          borderRadius: 20, padding: "28px 32px",
        }}>
          <p style={{
            color: ACCENT, fontSize: 11, fontWeight: 700,
            letterSpacing: 2, textTransform: "uppercase", marginBottom: 12, margin: "0 0 12px",
          }}>Outcome</p>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 17, lineHeight: 1.8, margin: 0 }}>
            {cs.details.outcome}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   NAVBAR
───────────────────────────────────────── */
function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: "rgba(10,10,12,0.92)", backdropFilter: "blur(12px)",
      borderBottom: `1px solid ${BORDER}`,
    }}>
      <div style={{
        maxWidth: 1200, margin: "0 auto", padding: "0 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 64,
      }}>
        <span style={{ color: "#fff", fontSize: 22, fontWeight: 700, letterSpacing: 1 }}>
          Portfolio<span style={{ color: ACCENT }}>.</span>
        </span>

        <div style={{ display: "flex", alignItems: "center", gap: 32 }} className="desktop-nav">
          {NAV_LINKS.map(l => (
            <button key={l.label} onClick={() => scrollTo(l.href)} style={{
              background: "none", border: "none", cursor: "pointer",
              color: activeSection === l.href.slice(1) ? ACCENT : "rgba(255,255,255,0.8)",
              fontSize: 15, fontWeight: 500, transition: "color 0.2s",
              fontFamily: "inherit",
            }}>{l.label}</button>
          ))}
<a
  href="https://drive.google.com/file/d/1XSe40dRNCK3gDdePN6NVc3LwinhKdnf5/view?usp=sharing"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    background: ACCENT,
    color: BG,
    border: "none",
    cursor: "pointer",
    padding: "8px 20px",
    borderRadius: 40,
    fontSize: 14,
    fontWeight: 700,
    textDecoration: "none",
    whiteSpace: "nowrap",
  }}
>
  Download Resume
</a>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="hamburger" style={{
          display: "none", background: "none", border: "none", cursor: "pointer",
          color: "#fff", fontSize: 24,
        }}>☰</button>
      </div>

      {menuOpen && (
        <div style={{
          background: "rgba(10,10,12,0.98)", padding: "16px 24px 24px",
          display: "flex", flexDirection: "column", gap: 16,
          borderTop: `1px solid ${BORDER}`,
        }}>
          {NAV_LINKS.map(l => (
            <button key={l.label} onClick={() => scrollTo(l.href)} style={{
              background: "none", border: "none", cursor: "pointer",
              color: "rgba(255,255,255,0.8)", fontSize: 16, fontWeight: 500,
              textAlign: "left", fontFamily: "inherit",
            }}>{l.label}</button>
          ))}
<a
  href="https://drive.google.com/file/d/1XSe40dRNCK3gDdePN6NVc3LwinhKdnf5/view?usp=sharing"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    background: ACCENT,
    color: BG,
    padding: "10px 20px",
    borderRadius: 40,
    fontSize: 14,
    fontWeight: 700,
    textDecoration: "none",
    textAlign: "center",
  }}
>
  Download Resume
</a>
        </div>
      )}
    </nav>
  );
}

/* ─────────────────────────────────────────
   HERO
───────────────────────────────────────── */
function Hero() {
  const scrollToWork = () => document.querySelector("#casestudy")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className="hero-section" style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: BG, position: "relative", overflow: "hidden", padding: "80px 24px 60px",
    }}>
      <div style={{
        position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none",
      }}>
        <div style={{
          position: "absolute", top: "30%", left: "50%", transform: "translate(-50%,-50%)",
          width: 700, height: 700, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(235,255,87,0.07) 0%, transparent 70%)",
        }} />
      </div>

      <div style={{ textAlign: "center", maxWidth: 860, position: "relative", zIndex: 1 }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(235,255,87,0.1)", border: `1px solid rgba(235,255,87,0.3)`,
          borderRadius: 40, padding: "6px 16px", marginBottom: 32,
        }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: ACCENT, display: "inline-block" }} />
          <span style={{ color: ACCENT, fontSize: 13, fontWeight: 600 }}>Available for work</span>
        </div>

        <h1 style={{
          color: "#fff", fontSize: "clamp(36px, 7vw, 90px)", fontWeight: 700,
          lineHeight: 1.05, margin: "0 0 20px", letterSpacing: -1,
        }}>
          I'm Divya Sharma,<br />
          <span style={{ color: ACCENT }}>UI/UX Designer</span>
        </h1>

        <p style={{
          color: "rgba(255,255,255,0.6)", fontSize: "clamp(15px, 2vw, 20px)",
          lineHeight: 1.7, maxWidth: 560, margin: "0 auto 40px",
        }}>
          Specializing in user-centered design, intuitive interfaces, and meaningful digital experiences.
        </p>

        <div className="hero-buttons" style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={scrollToWork} style={{
            background: "#fff", color: BG, border: "none", cursor: "pointer",
            padding: "14px 32px", borderRadius: 40, fontSize: 16, fontWeight: 700,
            fontFamily: "inherit", transition: "transform 0.15s, box-shadow 0.15s",
          }}
            onMouseEnter={e => e.target.style.transform = "translateY(-2px)"}
            onMouseLeave={e => e.target.style.transform = ""}
          >
            See My Work
          </button>
<a
  href="https://drive.google.com/file/d/1XSe40dRNCK3gDdePN6NVc3LwinhKdnf5/view?usp=sharing"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    background: "transparent",
    color: ACCENT,
    border: `1.5px solid ${ACCENT}`,
    cursor: "pointer",
    padding: "14px 32px",
    borderRadius: 40,
    fontSize: 16,
    fontWeight: 700,
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    transition: "background 0.2s",
  }}
  onMouseEnter={e => {
    e.currentTarget.style.background = "rgba(235,255,87,0.1)";
  }}
  onMouseLeave={e => {
    e.currentTarget.style.background = "transparent";
  }}
>
  Download Resume
</a>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   ABOUT
───────────────────────────────────────── */
function About() {
  return (
    <section id="about" className="about-section" style={{ background: "#111113", padding: "100px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
          <span style={{ color: ACCENT, fontSize: 18 }}>★</span>
          <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" }}>About Me</span>
        </div>

        <div className="about-grid">
          <div>
            <h2 style={{
              color: "#fff", fontSize: "clamp(28px, 4vw, 54px)", fontWeight: 700,
              lineHeight: 1.15, margin: "0 0 24px",
            }}>
              Dynamic{" "}
              <span style={{ color: ACCENT }}>UI/UX Designer</span>{" "}
              with
            </h2>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 17, lineHeight: 1.8, margin: "0 0 16px" }}>
              A proven track record at Factrika, specializing in crafting intuitive SaaS dashboards, mobile applications, and user-centric digital experiences.
            </p>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 17, lineHeight: 1.8 }}>
              Skilled in prototyping, user research, wireframing, and design systems, with a strong focus on usability, accessibility, and collaborative product development.
            </p>
          </div>

          <div className="about-skills-grid">
            {[
              ["USER RESEARCH", "Understanding user needs to create meaningful experiences."],
              ["SAAS & MOBILE UX", "Designing scalable dashboards and mobile-first interfaces."],
              ["PROTOTYPING", "Building interactive flows for faster validation and testing."],
              ["DESIGN SYSTEMS", "Creating consistent, accessible, and scalable UI experiences."],
            ].map(([title, desc]) => (
              <div key={title} style={{
                background: CARD_BG, border: `1px solid ${BORDER}`,
                borderRadius: 20, padding: "20px", backdropFilter: "blur(10px)",
              }}>
                <div style={{ color: ACCENT, fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 }}>{title}</div>
                <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, lineHeight: 1.6 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   CASE STUDIES — masonry-style grid
───────────────────────────────────────── */
function CaseStudies() {
  const [activePage, setActivePage] = useState(null);

  return (
    <section id="casestudy" style={{ background: "#000", padding: "100px 0 80px" }}>
      {activePage && <CaseStudyPage cs={activePage} onClose={() => setActivePage(null)} />}

      {/* Section header */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px 56px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
          <span style={{ color: ACCENT }}>★</span>
          <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase" }}>Case Studies</span>
        </div>
        <h2 style={{
          color: "#fff", fontSize: "clamp(28px, 4vw, 52px)",
          fontWeight: 700, margin: 0, lineHeight: 1.1,
        }}>
          Projects
        </h2>
      </div>

      {/* Grid */}
      <div style={{
        maxWidth: 1200, margin: "0 auto", padding: "0 32px",
        display: "grid",
        gridTemplateColumns: "repeat(3, fr)",
        gap: "12px",
      }}
        className="cs-grid"
      >
        {CASE_STUDIES.map((cs, idx) => (
          <button
            key={cs.id}
            onClick={() => setActivePage(cs)}
            className="cs-grid-item"
            style={{
              background: "none", border: "none", padding: 0,
              cursor: "pointer", textAlign: "left",
              fontFamily: "inherit",
              display: "block",
            }}
          >
            {/* Image block */}
            <div style={{
              position: "relative", overflow: "hidden",
              aspectRatio: "4/3",
              background: idx === 0 ? "#0f0f0f" : "#1a1a1a",
            }}
              className="cs-grid-img-wrap"
            >
              <img
                src={COVER_IMAGES[cs.id]}
                alt={cs.title}
                style={{
                  width: "100%", height: "100%",
                  objectFit: "cover", display: "block",
                  transition: "transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94)",
                }}
                className="cs-grid-img"
              />
              {/* Subtle dark overlay on hover via CSS */}
              <div className="cs-grid-overlay" style={{
                position: "absolute", inset: 0,
                background: "rgba(0,0,0,0)",
                transition: "background 0.3s",
              }} />
            </div>

            {/* Text below image */}
            <div style={{ padding: "16px 4px 32px" }}>
              <div style={{
                color: "#fff", fontSize: 15, fontWeight: 600,
                marginBottom: 4, lineHeight: 1.3,
              }}>{cs.title}</div>
              <div style={{
                color: "rgba(255,255,255,0.4)", fontSize: 13, fontWeight: 400,
              }}>{cs.tag}</div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   PROCESS
───────────────────────────────────────── */
function Process() {
  return (
    <section id="process" className="process-section" style={{ background: "#f5f4ef", padding: "100px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ marginBottom: 60 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#1a1a2e", display: "inline-block" }} />
            <span style={{ color: "#555", fontSize: 13, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>My Process</span>
          </div>
          <h2 style={{
            color: "#0d1b2a", fontSize: "clamp(26px, 4vw, 48px)", fontWeight: 700,
            margin: 0, lineHeight: 1.2, maxWidth: 700,
          }}>
            No flowcharts here.<br />
            Every client and every project is different, and one-size-fits-all processes tend to fit no one particularly well.
          </h2>
        </div>

        <div className="process-card" style={{
          background: "#fff", borderRadius: 24,
          border: "1px solid rgba(0,0,0,0.08)", padding: "40px",
        }}>
          <h3 style={{ color: "#0d1b2a", fontSize: 18, fontWeight: 700, marginTop: 0, marginBottom: 36 }}>
            Common Steps for Most Projects
          </h3>

          <div className="process-grid">
            {PROCESS_STEPS.map((step, i) => (
              <div key={i}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: "#f0efe8", display: "flex",
                  alignItems: "center", justifyContent: "center",
                  fontSize: 20, marginBottom: 14,
                  border: "1px solid rgba(0,0,0,0.08)",
                }}>
                  {i === 0 ? (
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                      <rect x="3" y="3" width="8" height="8" rx="1" stroke="#0d1b2a" strokeWidth="1.5" />
                      <rect x="13" y="3" width="8" height="8" rx="1" stroke="#0d1b2a" strokeWidth="1.5" />
                      <rect x="3" y="13" width="8" height="8" rx="1" stroke="#0d1b2a" strokeWidth="1.5" />
                      <rect x="13" y="13" width="8" height="8" rx="1" stroke="#0d1b2a" strokeWidth="1.5" />
                    </svg>
                  ) : i === 1 ? (
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="9" stroke="#0d1b2a" strokeWidth="1.5" strokeDasharray="3 3" />
                      <circle cx="12" cy="12" r="4" stroke="#0d1b2a" strokeWidth="1.5" />
                      <circle cx="12" cy="12" r="1.5" fill="#0d1b2a" />
                    </svg>
                  ) : i === 2 ? (
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="9" stroke="#0d1b2a" strokeWidth="1.5" />
                      <path d="M12 7v5l3 3" stroke="#0d1b2a" strokeWidth="1.5" strokeLinecap="round" />
                      <circle cx="12" cy="12" r="2" fill="#0d1b2a" />
                    </svg>
                  ) : (
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="9" stroke="#0d1b2a" strokeWidth="1.5" />
                      <path d="M8 12a4 4 0 0 1 4-4" stroke="#0d1b2a" strokeWidth="1.5" strokeLinecap="round" />
                      <path d="M12 8a4 4 0 0 1 4 4" stroke="#0d1b2a" strokeWidth="1.5" strokeLinecap="round" />
                      <circle cx="12" cy="12" r="5" stroke="#0d1b2a" strokeWidth="1" strokeDasharray="2 2" />
                    </svg>
                  )}
                </div>
                <h4 style={{ color: "#0d1b2a", fontSize: 14, fontWeight: 700, margin: "0 0 10px", lineHeight: 1.4 }}>
                  {step.title}
                </h4>
                <p style={{ color: "#666", fontSize: 13, lineHeight: 1.7, margin: 0 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   CONTACT
───────────────────────────────────────── */
function Contact() {

  return (
    <footer id="contact" className="contact-section" style={{ background: "#1a1a1a", padding: "80px 24px 40px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 60, marginBottom: 60 }}>
          <div>
            <h2 style={{
              color: "#fff", fontSize: "clamp(36px, 6vw, 80px)",
              fontWeight: 800, margin: "0 0 16px", lineHeight: 1, letterSpacing: -2,
            }}>
              Let's<br />Get IN<br /><span style={{ color: ACCENT }}>TOUCH</span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 16, lineHeight: 1.7 }}>
              Have a project in mind? I'd love to hear about it. Let's create something amazing together.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20, justifyContent: "center" }}>
            {/* Email */}
            <a href="mailto:divya.rs098@gmail.com" style={{
              display: "flex", alignItems: "center", gap: 20,
              background: "#252525", border: `1px solid rgba(255,255,255,0.1)`,
              borderRadius: 20, padding: "24px 28px",
              textDecoration: "none",
              transition: "border-color 0.2s, background 0.2s",
            }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "rgba(235,255,87,0.5)";
                e.currentTarget.style.background = "#2e2e2e";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                e.currentTarget.style.background = "#252525";
              }}
            >
              <div style={{
                width: 48, height: 48, borderRadius: 14,
                background: "rgba(235,255,87,0.1)", border: `1px solid rgba(235,255,87,0.25)`,
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
                  <rect x="2" y="4" width="20" height="16" rx="3" stroke={ACCENT} strokeWidth="1.6"/>
                  <path d="M2 8l10 6 10-6" stroke={ACCENT} strokeWidth="1.6" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 4 }}>Email</div>
                <div style={{ color: "#fff", fontSize: 16, fontWeight: 600 }}>divya.rs098@gmail.com</div>
              </div>
              <div style={{ marginLeft: "auto", color: ACCENT, fontSize: 20 }}>↗</div>
            </a>

            {/* Phone */}
            <a href="tel:+919667783060" style={{
              display: "flex", alignItems: "center", gap: 20,
              background: "#252525", border: `1px solid rgba(255,255,255,0.1)`,
              borderRadius: 20, padding: "24px 28px",
              textDecoration: "none",
              transition: "border-color 0.2s, background 0.2s",
            }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "rgba(235,255,87,0.5)";
                e.currentTarget.style.background = "#2e2e2e";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                e.currentTarget.style.background = "#252525";
              }}
            >
              <div style={{
                width: 48, height: 48, borderRadius: 14,
                background: "rgba(235,255,87,0.1)", border: `1px solid rgba(235,255,87,0.25)`,
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
                  <path d="M6.5 2h11A1.5 1.5 0 0 1 19 3.5v17a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20.5v-17A1.5 1.5 0 0 1 6.5 2Z" stroke={ACCENT} strokeWidth="1.6"/>
                  <circle cx="12" cy="19" r="1" fill={ACCENT}/>
                </svg>
              </div>
              <div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 4 }}>Phone</div>
                <div style={{ color: "#fff", fontSize: 16, fontWeight: 600 }}>+91 9667783060</div>
              </div>
              <div style={{ marginLeft: "auto", color: ACCENT, fontSize: 20 }}>↗</div>
            </a>
          </div>
        </div>

        {/* <div className="contact-footer-row" style={{
          borderTop: `1px solid rgba(255,255,255,0.1)`,
          paddingTop: 32,
          display: "flex", flexWrap: "wrap",
          alignItems: "center", justifyContent: "space-between", gap: 16,
        }}>
          <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 14 }}>
            2026 @ Portfolio. All rights reserved
          </span>
          <div style={{ display: "flex", gap: 24 }}>
            {["About Me", "My Work", "Contact Me"].map(l => (
              <button key={l} onClick={() => {
                const map = { "About Me": "#about", "My Work": "#casestudy", "Contact Me": "#contact" };
                document.querySelector(map[l])?.scrollIntoView({ behavior: "smooth" });
              }} style={{
                background: "none", border: "none", color: "rgba(255,255,255,0.5)",
                fontSize: 14, cursor: "pointer", fontFamily: "inherit",
              }}
                onMouseEnter={e => e.target.style.color = "#fff"}
                onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.5)"}
              >{l}</button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 16 }}>
            {["Privacy Policy", "Terms & Conditions"].map((l, i) => (
              <span key={l} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <button style={{
                  background: "none", border: "none", color: "rgba(255,255,255,0.4)",
                  fontSize: 14, cursor: "pointer", fontFamily: "inherit",
                }}>{l}</button>
                {i === 0 && <span style={{ color: "rgba(255,255,255,0.2)" }}>|</span>}
              </span>
            ))}
          </div>
        </div> */}
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────
   APP ROOT
───────────────────────────────────────── */
export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); });
      },
      { threshold: 0.3 }
    );
    ["hero", "about", "casestudy", "process", "contact"].forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ fontFamily: "'Inter', 'Helvetica Neue', sans-serif", background: BG }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { overflow-x: hidden; }
        ::placeholder { color: rgba(255,255,255,0.3) !important; }
        .hide-scrollbar::-webkit-scrollbar { display: none; }

        /* ── Desktop nav / hamburger ── */
        @media (max-width: 640px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }

        /* ── About grid: stack on mobile ── */
        .about-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 60px;
          align-items: center;
        }
        .about-skills-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        @media (max-width: 640px) {
          .about-grid { gap: 36px; }
          .about-skills-grid { grid-template-columns: 1fr 1fr; gap: 10px; }
        }

        /* ── Case study grid ── */
        .cs-grid {
          grid-template-columns: repeat(3, 1fr);
        }
        .cs-grid-item:hover .cs-grid-img {
          transform: scale(1.04);
        }
        .cs-grid-item:hover .cs-grid-overlay {
          background: rgba(0,0,0,0.18) !important;
        }
        .cs-grid-item:hover .cs-grid-img-wrap {
          outline: 2px solid rgba(235,255,87,0.35);
          outline-offset: -2px;
        }
        @media (max-width: 768px) {
          .cs-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 480px) {
          .cs-grid { grid-template-columns: 1fr !important; padding: 0 16px !important; }
        }

        /* ── Case study page: full-page detail ── */
        .cs-page-content { padding: 40px 20px 80px; }
        .cs-cover-img { height: 420px; }
        @media (max-width: 640px) {
          .cs-page-content { padding: 28px 16px 60px; }
          .cs-cover-img { height: 220px !important; }
          .cs-page-content h1 { font-size: 24px !important; }
          .cs-page-content p { font-size: 15px !important; }
        }

        /* ── Process grid: 2 cols on mobile ── */
        .process-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 40px;
        }
        @media (max-width: 480px) {
          .process-grid { grid-template-columns: 1fr 1fr; gap: 24px; }
          .process-section { padding: 60px 16px !important; }
          .process-card { padding: 24px 16px !important; }
        }

        /* ── Contact: stack name/email inputs on mobile ── */
        .contact-inputs-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        @media (max-width: 480px) {
          .contact-inputs-row { grid-template-columns: 1fr; }
          .contact-section { padding: 60px 16px 32px !important; }
          .contact-footer-row { flex-direction: column; gap: 12px; text-align: center; }
        }

        @media (max-width: 480px) {
          .hero-section { padding: 100px 16px 60px !important; }
          .hero-buttons { flex-direction: column; align-items: center; }
          .hero-buttons a, .hero-buttons button { width: 100%; justify-content: center; text-align: center; }
          .about-section { padding: 60px 16px !important; }
        }
      `}</style>
      <Navbar activeSection={activeSection} />
      <Hero />
      <About />
      <CaseStudies />
      <Process />
      <Contact />
    </div>
  );
}