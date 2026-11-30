import React, { useState } from 'react';
import { FileText, X, Download, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';

const CV_PATH = '/Smriti_CV.pdf';

export default function ResumeModal() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
    confetti({
      particleCount: 20,
      spread: 45,
      origin: { x: 0.9, y: 0.9 },
      colors: ['#c084fc', '#a855f7', '#ffffff'],
    });
  };

  return (
    <>
      {/* Floating Bottom-Right Pill Button */}
      <button
        onClick={handleOpen}
        className="floating-resume-pill"
        aria-label="View Resume"
        title="View & Download CV"
      >
        <span className="resume-text">RESUME</span>
        <FileText size={16} className="resume-icon" />
      </button>

      {/* CV Viewer Modal */}
      {isOpen && (
        <div className="resume-modal-backdrop" onClick={() => setIsOpen(false)}>
          <div
            className="resume-modal-container resume-modal-pdf"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Smriti Basnet Curriculum Vitae"
          >
            <div className="resume-modal-header">
              <div className="resume-title-wrap">
                <span className="resume-eyebrow">CURRICULUM VITAE</span>
                <h3 className="resume-name">Smriti Basnet</h3>
                <p className="resume-role">Computer Science with AI • Full-Stack &amp; Python Developer</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="resume-close-btn"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="resume-pdf-body">
              <iframe
                src={`${CV_PATH}#view=FitH`}
                title="Smriti Basnet CV"
                className="resume-pdf-frame"
              />
            </div>

            <div className="resume-modal-footer">
              <a
                href={CV_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="resume-secondary-btn"
              >
                <ExternalLink size={16} />
                <span>Open in New Tab</span>
              </a>

              <a
                href={CV_PATH}
                download="Smriti_CV.pdf"
                className="resume-primary-btn"
              >
                <Download size={16} />
                <span>Download CV (PDF)</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
