import { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { CANDIDATE, CV_IMAGE_PATH } from '../data/cvData';
import { ResilientImage } from './ResilientImage';

interface CvLightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CvLightboxModal({ isOpen, onClose }: CvLightboxModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-lightbox-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[92vh] bg-[#111622] rounded-xl border border-white/15 overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-4 bg-[#111622]">
          <div className="min-w-0">
            <h2
              id="cv-lightbox-title"
              className="font-display text-base font-semibold text-[#F8FAFC] truncate"
            >
              {CANDIDATE.fullName} — Official CV
            </h2>
            <p className="text-xs text-slate-400 truncate">{CANDIDATE.titleLine}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={CV_IMAGE_PATH}
              download="Md_Omar_Khan_Shehab_CV.png"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0A0D14] bg-[#E5B84B] hover:bg-[#F0C860] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Download CV
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/15 text-slate-200 hover:text-white hover:border-white/35 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-[#0A0D14] p-4 sm:p-6 flex justify-center">
          <ResilientImage
            src={CV_IMAGE_PATH}
            alt="Full curriculum vitae of Md. Omar Khan Shehab"
            fallbackTitle="Md. Omar Khan Shehab — CV Document"
            className="max-w-full h-auto rounded border border-white/10 bg-white"
          />
        </div>
      </div>
    </div>
  );
}
