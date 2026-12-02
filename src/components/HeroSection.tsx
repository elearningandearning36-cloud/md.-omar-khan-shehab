import { ArrowRight, FileText, Printer } from 'lucide-react';
import {
  CANDIDATE,
  HERO_HIGHLIGHTS,
  PORTRAIT_IMAGE_PATH,
} from '../data/cvData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onContactClick: () => void;
  onOpenCvModal: () => void;
}

export function HeroSection({ onContactClick, onOpenCvModal }: HeroSectionProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      id="top"
      className="pt-14 pb-16 lg:pt-20 lg:pb-24 border-b border-white/10 bg-[#0A0D14]"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#E5B84B] mb-4">
                {CANDIDATE.availability}
              </p>

              <h1
                className="font-display font-semibold tracking-[-0.025em] text-[#F8FAFC] leading-[1.05] mb-4"
                style={{
                  fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                {CANDIDATE.fullName}
              </h1>

              <p className="text-base sm:text-lg font-medium text-slate-300 mb-6">
                {CANDIDATE.titleLine}
              </p>

              <p className="text-base text-slate-300/90 leading-relaxed max-w-2xl mb-8">
                {CANDIDATE.objective}
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-slate-400 pb-8 mb-8 border-b border-white/10 tabular-nums">
                <a
                  href={`mailto:${CANDIDATE.contact.email}`}
                  className="hover:text-[#E5B84B] transition-colors"
                >
                  {CANDIDATE.contact.email}
                </a>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <a
                  href={CANDIDATE.contact.phoneHref}
                  className="hover:text-[#E5B84B] transition-colors"
                >
                  {CANDIDATE.contact.phone}
                </a>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span>{CANDIDATE.contact.address}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 print:hidden">
              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0A0D14] bg-[#E5B84B] hover:bg-[#F0C860] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Schedule Interview
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenCvModal}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#F8FAFC] bg-[#111622] border border-white/15 hover:border-[#E5B84B]/60 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#E5B84B]" aria-hidden="true" />
                View Official CV
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center justify-center gap-2 px-3 py-3 text-sm font-medium text-slate-300 hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                Print / PDF
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 rounded-xl border border-white/10 bg-[#111622] p-7 sm:p-8 flex flex-col justify-between">
              <div className="flex flex-col items-center text-center pb-6 border-b border-white/10">
                <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden ring-2 ring-[#E5B84B]/60 bg-[#0A0D14] mb-5">
                  <ResilientImage
                    src={PORTRAIT_IMAGE_PATH}
                    alt={`Portrait of ${CANDIDATE.fullName}`}
                    fallbackTitle={CANDIDATE.fullName}
                    className="w-full h-full object-cover"
                  />
                </div>

                <h2 className="font-display text-xl font-semibold text-[#F8FAFC] tracking-tight">
                  {CANDIDATE.fullName}
                </h2>
                <p className="text-xs font-medium text-[#E5B84B] mt-1">
                  Entry-Level Candidate · Science Graduate
                </p>
              </div>

              <dl className="py-5 space-y-3 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-slate-400">Location</dt>
                  <dd className="font-medium text-slate-100 text-right">
                    {CANDIDATE.contact.address}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-slate-400">Primary Focus</dt>
                  <dd className="font-medium text-slate-100 text-right">
                    Design · Web · Data
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-slate-400">Languages</dt>
                  <dd className="font-medium text-slate-100 text-right">
                    Bengali, English, Hindi
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-slate-400">Experience</dt>
                  <dd className="font-mono text-xs font-medium text-[#E5B84B] text-right">
                    Fresher · Immediate Start
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={onOpenCvModal}
                className="w-full px-4 py-2.5 text-xs font-medium text-slate-200 bg-[#0A0D14] border border-white/15 hover:border-[#E5B84B]/60 rounded-md transition-colors cursor-pointer print:hidden"
              >
                Open Full-Resolution CV Sheet
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-10 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="flex flex-col">
              <span className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#E5B84B] tabular-nums">
                {item.value}
              </span>
              <span className="mt-1.5 text-sm font-medium text-[#F8FAFC]">{item.label}</span>
              <span className="mt-1 text-xs text-slate-400 leading-relaxed">{item.context}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
