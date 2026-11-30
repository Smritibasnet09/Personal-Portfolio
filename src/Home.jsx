import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from './Hero';
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  Mic,
  ShieldAlert,
  Bot,
} from 'lucide-react';
import confetti from 'canvas-confetti';

/* ── 3 featured projects only ───────────────────────────────── */
const FEATURED = [
  {
    id: 'merohisab',
    icon: Mic,
    color: '#a855f7',
    bg: 'rgba(168,85,247,0.1)',
    border: 'rgba(168,85,247,0.28)',
    label: 'AI · NLP',
    title: 'MeroHisab',
    desc: 'Voice-first AI business assistant for small shopkeepers — record sales, expenses and credit in natural language.',
    github: 'https://github.com/MeroHisab/MeroHisab',
  },
  {
    id: 'fraud',
    icon: ShieldAlert,
    color: '#c084fc',
    bg: 'rgba(192,132,252,0.1)',
    border: 'rgba(192,132,252,0.28)',
    label: 'ML · MLOps',
    title: 'Fraud Detection System',
    desc: 'Real-time financial fraud classification pipeline with CatBoost, Evidently AI drift monitoring and Airflow retraining.',
    github: 'https://github.com/Smritibasnet09',
  },
  {
    id: 'nyano',
    icon: Bot,
    color: '#38bdf8',
    bg: 'rgba(56,189,248,0.1)',
    border: 'rgba(56,189,248,0.28)',
    label: 'Generative AI',
    title: 'Nyano Kokh',
    desc: 'Nyano Kokh is a smart blanket monitoring system that tracks temperature in real time to ensure warmth, comfort, and safety.',
    github: 'https://github.com/Smritibasnet09',
  },
];

/* ─────────────────────────────────────────────────────────────── */

export default function Home() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('basnetsmriti62@gmail.com');
    setCopied(true);
    confetti({
      particleCount: 28,
      spread: 55,
      origin: { y: 0.85 },
      colors: ['#c084fc', '#a855f7', '#38bdf8'],
    });
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="home-page-container">

      {/* ── HERO ── */}
      <Hero />

      {/* ── FEATURED PROJECTS ── */}
      <section className="hm-projects" aria-label="Featured Projects">
        <div className="hm-sec-top">
          <div>
            <span className="hm-eyebrow">Featured Work</span>
            <h2 className="hm-sec-title">Projects I'm proud of.</h2>
          </div>
          <Link to="/projects" className="hm-see-all">
            See all projects <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="hm-cards">
          {FEATURED.map((p) => {
            const Icon = p.icon;
            return (
              <article
                key={p.id}
                className="hm-card"
                style={{ '--c': p.color, '--bg': p.bg, '--br': p.border }}
              >
                <div className="hm-card-top">
                  <div className="hm-card-icon">
                    <Icon size={18} strokeWidth={1.7} />
                  </div>
                  <span className="hm-card-label">{p.label}</span>
                </div>
                <h3 className="hm-card-title">{p.title}</h3>
                <p className="hm-card-desc">{p.desc}</p>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hm-card-link"
                >
                  <Github size={13} />
                  <span>Source</span>
                  <ArrowUpRight size={12} />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      {/* ── CONTACT CTA ── */}
      <section className="hm-cta" aria-label="Contact">
        <div className="hm-cta-inner">
          <span className="hm-cta-status">
            <span className="hm-ping" />
            <span className="hm-ping-solid" />
            Open to opportunities
          </span>

          <h2 className="hm-cta-title">
            Let's work <span className="title-purple-gradient">together.</span>
          </h2>
          <p className="hm-cta-sub">
            Available for AI/ML, full-stack, and software engineering roles — remote or in Kathmandu.
          </p>

          <div className="hm-cta-actions">
            <Link to="/contact" className="hm-btn-primary">
              Get in touch <ArrowRight size={15} />
            </Link>

            <button
              onClick={handleCopy}
              className={`hm-btn-email ${copied ? 'hm-btn-email--done' : ''}`}
              type="button"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? 'Copied!' : 'basnetsmriti62@gmail.com'}</span>
            </button>
          </div>

          <div className="hm-cta-socials">
            <a href="https://github.com/Smritibasnet09" target="_blank" rel="noopener noreferrer" className="hm-social-link">
              <Github size={16} /> GitHub
            </a>
            <span className="hm-social-sep" />
            <a href="https://www.linkedin.com/in/smriti-basnet-51478131a/" target="_blank" rel="noopener noreferrer" className="hm-social-link">
              <Linkedin size={16} /> LinkedIn
            </a>
            <span className="hm-social-sep" />
            <a href="mailto:basnetsmriti62@gmail.com" className="hm-social-link">
              <Mail size={16} /> Email
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
