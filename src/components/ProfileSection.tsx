import { CANDIDATE } from '../data/cvData';

export function ProfileSection() {
  return (
    <section id="profile" className="py-20 bg-[#0D1119] border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="max-w-xl mb-12">
          <p className="text-xs font-medium text-[#E5B84B] mb-2">
            Candidate Dossier
          </p>
          <h2
            className="font-display text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[#F8FAFC]"
            style={{ textWrap: 'balance' }}
          >
            Personal profile, language fluency, and interests.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 p-6 lg:p-8 rounded-xl border border-white/10 bg-[#111622]">
            <h3 className="font-display text-xl font-semibold text-[#F8FAFC] pb-4 border-b border-white/10 mb-6">
              Personal Details
            </h3>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
              {CANDIDATE.personalDetails.map((detail) => (
                <div key={detail.label} className="pb-4 border-b border-white/10">
                  <dt className="text-xs text-slate-400 mb-1">{detail.label}</dt>
                  <dd className="text-sm font-medium text-[#F8FAFC] font-mono tabular-nums">
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="p-6 lg:p-8 rounded-xl border border-white/10 bg-[#111622] flex-1">
              <h3 className="font-display text-xl font-semibold text-[#F8FAFC] pb-4 border-b border-white/10 mb-5">
                Languages
              </h3>
              <ul className="space-y-3.5">
                {CANDIDATE.languages.map((language) => (
                  <li
                    key={language.name}
                    className="flex items-center justify-between text-sm pb-3.5 border-b border-white/10 last:border-b-0 last:pb-0"
                  >
                    <span className="font-semibold text-[#F8FAFC]">{language.name}</span>
                    <span className="font-mono text-xs text-slate-400">
                      {language.note}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 lg:p-8 rounded-xl border border-white/10 bg-[#111622] flex-1">
              <h3 className="font-display text-xl font-semibold text-[#F8FAFC] pb-4 border-b border-white/10 mb-5">
                Hobbies &amp; Interests
              </h3>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold text-[#F8FAFC]">
                {CANDIDATE.hobbies.map((hobby, index) => (
                  <span key={hobby} className="inline-flex items-center gap-3">
                    <span>{hobby}</span>
                    {index < CANDIDATE.hobbies.length - 1 && (
                      <span aria-hidden="true" className="text-[#E5B84B]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-xs text-slate-400 leading-relaxed">
                Team coordination through cricket and structured daily typing practice
                support focus, speed, and reliability on the job.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
