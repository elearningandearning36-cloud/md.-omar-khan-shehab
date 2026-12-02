import { CANDIDATE, EDUCATION, KEY_STRENGTHS } from '../data/cvData';

export function EducationSection() {
  return (
    <section id="education" className="py-20 bg-[#0A0D14] border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#E5B84B] mb-2">
              Academic Credentials
            </p>
            <h2
              className="font-display text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[#F8FAFC] mb-8"
              style={{ textWrap: 'balance' }}
            >
              Science education with strong analytical foundations.
            </h2>

            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <article
                  key={edu.degree}
                  className="p-6 lg:p-7 rounded-xl border border-white/10 bg-[#111622] flex flex-col sm:flex-row sm:items-center justify-between gap-6"
                >
                  <div>
                    <div className="text-xs text-slate-400 font-mono tabular-nums mb-1.5">
                      {edu.year} · {edu.stream} Stream
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#F8FAFC] mb-1">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-medium text-slate-200">{edu.institution}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{edu.location}</p>
                  </div>

                  <div className="sm:text-right shrink-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-white/10">
                    <div className="text-xs text-slate-400 mb-0.5">Verified Result</div>
                    <div className="font-mono text-2xl font-semibold text-[#E5B84B] tabular-nums">
                      GPA {edu.gpa}
                    </div>
                    <div className="font-mono text-xs text-slate-400 tabular-nums">
                      Scale {edu.scale}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 p-6 lg:p-8 rounded-xl border border-white/10 bg-[#111622]">
            <div className="pb-5 border-b border-white/10">
              <p className="text-xs font-medium text-[#E5B84B] mb-1">
                Professional Readiness
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#F8FAFC]">
                {CANDIDATE.experienceStatus.status}
              </h3>
              <p className="text-sm text-slate-300/90 leading-relaxed mt-3">
                {CANDIDATE.experienceStatus.summary}
              </p>
            </div>

            <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {KEY_STRENGTHS.map((strength) => (
                <div
                  key={strength.index}
                  className="p-4 rounded-lg border border-white/10 bg-[#0A0D14]"
                >
                  <div className="font-mono text-xs text-[#E5B84B] font-medium tabular-nums mb-1">
                    {strength.index}
                  </div>
                  <h4 className="text-sm font-semibold text-[#F8FAFC] mb-1">
                    {strength.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {strength.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
