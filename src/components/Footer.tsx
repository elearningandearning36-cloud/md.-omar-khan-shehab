import { CANDIDATE } from '../data/cvData';

export function Footer() {
  return (
    <footer className="bg-[#0A0D14] border-t border-white/10 py-10 print:hidden">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <div className="font-display text-lg font-semibold tracking-tight text-[#F8FAFC]">
              {CANDIDATE.fullName}
            </div>
            <p className="text-xs text-slate-400 mt-1">{CANDIDATE.titleLine}</p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-sm text-slate-300"
          >
            <a href="#skills" className="hover:text-[#E5B84B] transition-colors">
              Capabilities
            </a>
            <a href="#education" className="hover:text-[#E5B84B] transition-colors">
              Education
            </a>
            <a href="#profile" className="hover:text-[#E5B84B] transition-colors">
              Dossier
            </a>
            <a href="#contact" className="hover:text-[#E5B84B] transition-colors">
              Contact
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <span>&copy; 2026 {CANDIDATE.fullName}. All rights reserved.</span>
          <span>
            {CANDIDATE.contact.address} · {CANDIDATE.contact.email}
          </span>
        </div>
      </div>
    </footer>
  );
}
