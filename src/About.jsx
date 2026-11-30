import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Code2, Cpu, Sparkles, Users } from 'lucide-react';
import AiImg from './assets/Ai.jpeg';

const STYLES = `
.ab-section {
  --ab-card: rgba(255, 255, 255, 0.04);
  --ab-border: rgba(168, 85, 247, 0.18);
  --ab-border-hover: rgba(168, 85, 247, 0.55);
  --ab-accent: #a855f7;
  --ab-accent-2: #7c3aed;
  --ab-text: #f4f1fb;
  --ab-muted: #a79fbd;

  width: 100%;
  padding: 5.5rem 2rem 5rem;
  color: var(--ab-text);
}

/* ---------- Header (matches Projects & Achievements) ---------- */
.ab-header {
  position: relative;
  isolation: isolate;
  max-width: 720px;
  margin: 0 auto 3rem;
  text-align: center;
}

.ab-header::before {
  content: '';
  position: absolute;
  z-index: -1;
  top: -70px;
  left: 50%;
  width: 540px;
  height: 260px;
  transform: translateX(-50%);
  background: radial-gradient(closest-side, rgba(124, 58, 237, 0.3), transparent);
  filter: blur(24px);
  pointer-events: none;
}

.ab-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.9rem;
  margin-bottom: 1.1rem;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #c4a6f5;
}

.ab-eyebrow::before,
.ab-eyebrow::after {
  content: '';
  width: 46px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--ab-accent));
}

.ab-eyebrow::after {
  transform: scaleX(-1);
}

.ab-heading {
  margin: 0 0 0.85rem;
  font-size: clamp(1.85rem, 4vw, 2.6rem);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.03em;
}

.ab-gradient-text {
  background: linear-gradient(120deg, #c084fc, #a855f7 50%, #7c3aed);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.ab-sub {
  max-width: 500px;
  margin: 0 auto;
  font-size: 0.95rem;
  line-height: 1.65;
  color: var(--ab-muted);
}

/* ---------- Main Grid ---------- */
.ab-grid {
  max-width: 960px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr);
  gap: 1.5rem;
  align-items: stretch;
}

/* Left: Visual Photo Card */
.ab-photo-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 0.85rem;
  background: var(--ab-card);
  border: 1px solid var(--ab-border);
  border-radius: 20px;
  transition: border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
}

.ab-photo-card:hover {
  border-color: var(--ab-border-hover);
  transform: translateY(-3px);
  box-shadow: 0 20px 45px -24px rgba(124, 58, 237, 0.55);
}

.ab-photo-frame {
  position: relative;
  width: 100%;
  height: 260px;
  border-radius: 14px;
  overflow: hidden;
  background: #140c26;
}

.ab-photo-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.45s ease;
}

.ab-photo-card:hover .ab-photo-frame img {
  transform: scale(1.04);
}

.ab-photo-badge {
  position: absolute;
  bottom: 10px;
  left: 10px;
  right: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 0.75rem;
  background: rgba(12, 8, 22, 0.84);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(168, 85, 247, 0.28);
  border-radius: 10px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #e9d5ff;
}

.ab-live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 8px #10b981;
}

.ab-mini-stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.65rem;
  margin-top: 0.85rem;
}

.ab-mini-stat {
  padding: 0.65rem 0.75rem;
  background: rgba(168, 85, 247, 0.06);
  border: 1px solid rgba(168, 85, 247, 0.14);
  border-radius: 12px;
}

.ab-mini-stat strong {
  display: block;
  font-size: 0.85rem;
  font-weight: 700;
  color: #ffffff;
}

.ab-mini-stat span {
  display: block;
  margin-top: 0.12rem;
  font-size: 0.7rem;
  color: var(--ab-muted);
}

/* Right: Interactive Tab Card */
.ab-panel {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.5rem;
  background: var(--ab-card);
  border: 1px solid var(--ab-border);
  border-radius: 20px;
  transition: border-color 0.25s ease;
}

.ab-panel:hover {
  border-color: var(--ab-border-hover);
}

.ab-tabs {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  padding: 0.3rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(168, 85, 247, 0.16);
  border-radius: 999px;
  width: fit-content;
  margin-bottom: 1.4rem;
}

.ab-tab {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.42rem 0.9rem;
  font: inherit;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--ab-muted);
  background: transparent;
  border: none;
  border-radius: 999px;
  cursor: pointer;
  transition: color 0.2s ease, background 0.2s ease;
}

.ab-tab:hover {
  color: #ffffff;
}

.ab-tab.is-active {
  color: #ffffff;
  background: linear-gradient(135deg, #a855f7, #7c3aed);
  box-shadow: 0 4px 14px -4px rgba(168, 85, 247, 0.7);
}

.ab-tab-body {
  min-height: 170px;
}

.ab-copy {
  margin: 0 0 1rem;
  font-size: 0.94rem;
  line-height: 1.7;
  color: #dcd6ec;
}

.ab-copy:last-child {
  margin-bottom: 0;
}

.ab-copy strong {
  color: #ffffff;
  font-weight: 600;
}

.ab-highlights {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.7rem;
  margin-top: 1.1rem;
}

.ab-hl {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  padding: 0.75rem;
  background: rgba(168, 85, 247, 0.06);
  border: 1px solid rgba(168, 85, 247, 0.14);
  border-radius: 12px;
}

.ab-hl-icon {
  flex: none;
  color: #c084fc;
  margin-top: 2px;
}

.ab-hl strong {
  display: block;
  font-size: 0.82rem;
  color: #ffffff;
}

.ab-hl span {
  display: block;
  margin-top: 0.12rem;
  font-size: 0.74rem;
  color: var(--ab-muted);
}

.ab-stack-groups {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.ab-stack-label {
  display: block;
  margin-bottom: 0.4rem;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #c4a6f5;
}

.ab-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.ab-pill {
  padding: 0.28rem 0.72rem;
  font-size: 0.76rem;
  font-weight: 600;
  color: #e9d5ff;
  background: rgba(168, 85, 247, 0.14);
  border: 1px solid rgba(168, 85, 247, 0.22);
  border-radius: 999px;
}

/* Bottom Actions inside Panel */
.ab-panel-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-top: 1.5rem;
  padding-top: 1.15rem;
  border-top: 1px solid var(--ab-border);
}

.ab-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.ab-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.58rem 1.15rem;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--ab-text);
  text-decoration: none;
  border: 1px solid var(--ab-border);
  border-radius: 999px;
  transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
}

.ab-btn:hover {
  transform: translateY(-2px);
  border-color: var(--ab-border-hover);
  background: rgba(168, 85, 247, 0.12);
}

.ab-btn-main {
  background: linear-gradient(135deg, #a855f7, #7c3aed);
  border-color: rgba(255, 255, 255, 0.18);
  color: #ffffff;
}

.ab-btn-main:hover {
  background: linear-gradient(135deg, #b46cf8, #8b5cf6);
}

/* ---------- Responsive ---------- */
@media (max-width: 820px) {
  .ab-grid {
    grid-template-columns: 1fr;
  }
  .ab-photo-frame {
    height: 240px;
  }
}

@media (max-width: 560px) {
  .ab-section {
    padding: 4.5rem 1.1rem 4rem;
  }
  .ab-highlights {
    grid-template-columns: 1fr;
  }
}
`;

const TABS = [
  { id: 'overview', label: 'Overview', icon: Sparkles },
  { id: 'stack', label: 'Tech Stack', icon: Code2 },
  { id: 'beyond', label: 'Community', icon: Users },
];

export default function About() {
  const [tab, setTab] = useState('overview');

  return (
    <section className="ab-section" aria-label="About Smriti Basnet">
      <style>{STYLES}</style>

      <header className="ab-header">
        <span className="ab-eyebrow">About Me</span>
        <h1 className="ab-heading">
          Turning ideas into{' '}
          <span className="ab-gradient-text">intelligent systems.</span>
        </h1>
        <p className="ab-sub">
          CS with AI undergraduate at Sunway College Kathmandu — building ML pipelines,
          Python backends, and clean interfaces.
        </p>
      </header>

      <div className="ab-grid">
        {/* Left: Photo + Compact Snapshot */}
        <aside className="ab-photo-card">
          <div className="ab-photo-frame">
            <img src={AiImg} alt="Smriti Basnet — AI & Software Engineering" />
            <div className="ab-photo-badge">
              <span>Sunway / BCU • CS &amp; AI</span>
              <span className="ab-live-dot" title="Open to opportunities" />
            </div>
          </div>

          <div className="ab-mini-stats">
            <div className="ab-mini-stat">
              <strong>TechSprint &apos;26</strong>
              <span>National Winner</span>
            </div>
            <div className="ab-mini-stat">
              <strong>SSRC AI Club</strong>
              <span>AI Coordinator</span>
            </div>
          </div>
        </aside>

        {/* Right: Clean Interactive Tab Card */}
        <article className="ab-panel">
          <div>
            <div className="ab-tabs" role="tablist" aria-label="About details">
              {TABS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={tab === id}
                  className={`ab-tab${tab === id ? ' is-active' : ''}`}
                  onClick={() => setTab(id)}
                >
                  <Icon size={14} />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            <div className="ab-tab-body">
              {tab === 'overview' && (
                <>
                  <p className="ab-copy">
                    I&apos;m pursuing my <strong>BSc (Hons) in Computer Science with AI</strong>{' '}
                    at Sunway College Kathmandu (Birmingham City University), focused on turning
                    research ideas into fast, reliable products.
                  </p>
                  <div className="ab-highlights">
                    <div className="ab-hl">
                      <Cpu size={16} className="ab-hl-icon" />
                      <div>
                        <strong>AI &amp; MLOps</strong>
                        <span>Fraud detection, NLP &amp; Gemini agents</span>
                      </div>
                    </div>
                    <div className="ab-hl">
                      <Award size={16} className="ab-hl-icon" />
                      <div>
                        <strong>Hackathon Builder</strong>
                        <span>Rapid 48-hour prototypes to stage</span>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {tab === 'stack' && (
                <div className="ab-stack-groups">
                  <div>
                    <span className="ab-stack-label">AI &amp; Data</span>
                    <div className="ab-pills">
                      {['Python', 'PyTorch', 'Scikit-learn', 'Gemini API', 'MLflow', 'Airflow'].map(
                        (t) => (
                          <span key={t} className="ab-pill">
                            {t}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                  <div>
                    <span className="ab-stack-label">Web &amp; Cloud</span>
                    <div className="ab-pills">
                      {['FastAPI', 'Django', 'React', 'PostgreSQL', 'Docker', 'AWS'].map((t) => (
                        <span key={t} className="ab-pill">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {tab === 'beyond' && (
                <>
                  <p className="ab-copy">
                    As an <strong>AI Executive Member &amp; Coordinator</strong> at SSRC AI Club,
                    I organize hands-on AI workshops and college hackathons — including the{' '}
                    <strong>Sunway Intra-College Hackathon 2025</strong>.
                  </p>
                  <p className="ab-copy">
                    I also advocate for digital literacy through initiatives like{' '}
                    <strong>Sachet Nari</strong>, helping women build everyday tech confidence.
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="ab-panel-foot">
            <div className="ab-actions">
              <Link to="/projects" className="ab-btn ab-btn-main">
                <span>View Projects</span>
                <ArrowRight size={14} />
              </Link>
              <Link to="/achievements" className="ab-btn">
                <span>Achievements</span>
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
