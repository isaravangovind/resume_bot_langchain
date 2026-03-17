import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CandidateProfile } from '@/types/candidate.types';
import FocusTrap from 'focus-trap-react';
import { sanitizeHtml } from '@/lib/utils/sanitize';

function ModalHeader({ candidate, onClose }: { candidate?: CandidateProfile | null; onClose: () => void }) {
  return (
    <div className="sticky top-0 bg-bg-card p-4 border-b border-white/[0.04] flex items-start justify-between gap-4">
      <div>
        <h2 className="text-lg font-semibold">{candidate?.name || 'Candidate'}</h2>
        {candidate?.title ? <div className="text-xs text-text-muted">{candidate.title} — {candidate.company}</div> : null}
      </div>
      <div>
        <button aria-label="Close modal" onClick={onClose} className="p-2 rounded hover:bg-white/[0.02]">✕</button>
      </div>
    </div>
  );
}

function ContactSection({ candidate }: { candidate?: CandidateProfile | null }) {
  if (!candidate) return null;
  const items: { label: string; value?: string }[] = [
    { label: 'Email', value: candidate.email },
    { label: 'Phone', value: candidate.phoneNumber },
    { label: 'Location', value: candidate.location },
  ];
  return (
    <section className="p-4">
      <h3 className="text-sm font-medium mb-2">Contact</h3>
      <div className="flex flex-col gap-1 text-sm text-text-muted">
        {items.map((it) => (
          it.value ? <div key={it.label}><span className="font-medium text-text-primary mr-2">{it.label}:</span>{it.value}</div> : null
        ))}
      </div>
    </section>
  );
}

function SkillsSection({ candidate }: { candidate?: CandidateProfile | null }) {
  if (!candidate?.skills || !Array.isArray(candidate.skills) || candidate.skills.length === 0) return null;
  return (
    <section className="p-4">
      <h3 className="text-sm font-medium mb-2">Skills</h3>
      <div className="flex flex-wrap gap-2">
        {candidate.skills.map((s) => (
          <span key={s} className="text-xs px-2 py-1 rounded bg-indigo-500/10 text-indigo-300">{s}</span>
        ))}
      </div>
    </section>
  );
}

function ExperienceSection({ candidate }: { candidate?: CandidateProfile | null }) {
  if (!candidate?.experience || !Array.isArray(candidate.experience) || candidate.experience.length === 0) return null;
  return (
    <section className="p-4">
      <h3 className="text-sm font-medium mb-2">Experience</h3>
      <ol className="flex flex-col gap-3">
        {candidate.experience.map((e, i) => (
          <li key={i} className="text-sm">
            <div className="font-medium">{e.title} — {e.company}</div>
            <div className="text-xs text-text-muted">{e.duration}</div>
            {e.description ? <p className="text-sm mt-1 text-text-primary">{e.description}</p> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}

function EducationSection({ candidate }: { candidate?: CandidateProfile | null }) {
  if (!candidate?.education || !Array.isArray(candidate.education) || candidate.education.length === 0) return null;
  return (
    <section className="p-4">
      <h3 className="text-sm font-medium mb-2">Education</h3>
      <ul className="flex flex-col gap-2 text-sm text-text-primary">
        {candidate.education.map((ed, i) => (
          <li key={i}>
            <div className="font-medium">{ed.degree}</div>
            <div className="text-xs text-text-muted">{ed.institution} {ed.year ? `· ${ed.year}` : ''}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ProjectsSection({ candidate }: { candidate?: CandidateProfile | null }) {
  if (!candidate?.projects || !Array.isArray(candidate.projects) || candidate.projects.length === 0) return null;
  return (
    <section className="p-4">
      <h3 className="text-sm font-medium mb-2">Projects</h3>
      <div className="flex flex-col gap-3 text-sm">
        {candidate.projects.map((p, i) => (
          <div key={i}>
            <div className="font-medium">{p.title}</div>
            <div className="text-xs text-text-muted">{p.description}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CertificationsSection({ candidate }: { candidate?: CandidateProfile | null }) {
  if (!candidate?.certifications || candidate.certifications.length === 0) return null;
  return (
    <section className="p-4">
      <h3 className="text-sm font-medium mb-2">Certifications</h3>
      <div className="flex flex-wrap gap-2">
        {candidate.certifications.map((c) => (
          <span key={c} className="text-xs px-2 py-1 rounded bg-white/[0.03]">{c}</span>
        ))}
      </div>
    </section>
  );
}

export function CandidateModal({
  isOpen,
  candidate,
  loading,
  closeModal,
}: {
  isOpen: boolean;
  candidate: CandidateProfile | null;
  loading: boolean;
  closeModal: () => void;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') closeModal();
    }
    if (isOpen) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, closeModal]);

  // simple focus trap: focus modal on open
  useEffect(() => {
    if (isOpen) ref.current?.focus();
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={closeModal} />
          <FocusTrap active={isOpen}>
            <motion.div
              initial={{ scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.16 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="candidate-modal-title"
              tabIndex={-1}
              ref={ref}
              className="relative z-50 w-full max-w-2xl max-h-[88vh] bg-bg-card rounded-lg overflow-y-auto shadow-lg"
            >
              <ModalHeader candidate={candidate} onClose={closeModal} />

              {loading ? (
                <div className="p-6">
                  <div className="h-4 bg-white/[0.04] rounded mb-3 w-3/4 animate-pulse" />
                  <div className="h-4 bg-white/[0.04] rounded mb-3 w-1/2 animate-pulse" />
                  <div className="h-48 bg-white/[0.02] rounded animate-pulse" />
                </div>
              ) : (
                <div>
                  <ContactSection candidate={candidate} />
                  <SkillsSection candidate={candidate} />
                  <ExperienceSection candidate={candidate} />
                  <EducationSection candidate={candidate} />
                  <ProjectsSection candidate={candidate} />
                  <CertificationsSection candidate={candidate} />
                  <div className="p-4 text-xs text-text-muted">Processed at: {candidate?.processedAt || '—'}</div>

                  {candidate?.text ? (
                    <section className="p-4">
                      <h3 className="text-sm font-medium mb-2">Full text</h3>
                      <div className="text-sm text-text-primary" dangerouslySetInnerHTML={{ __html: sanitizeHtml(candidate.text) }} />
                    </section>
                  ) : null}
                </div>
              )}
            </motion.div>
          </FocusTrap>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default CandidateModal;
