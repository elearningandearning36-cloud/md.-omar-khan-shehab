import { useEffect, useState, type FormEvent, type RefObject } from 'react';
import { Check, CheckCircle2, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { CANDIDATE, type InquiryTopic } from '../data/cvData';

interface ContactSectionProps {
  preselectedTopic?: InquiryTopic;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

const INQUIRY_TOPICS: InquiryTopic[] = [
  'Entry-Level Job Opportunity',
  'Graphic Design Project',
  'Web Development & SEO',
  'Data Entry & Office Support',
];

interface FormErrors {
  senderName?: string;
  senderEmail?: string;
  organization?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({
  preselectedTopic,
  nameInputRef,
}: ContactSectionProps) {
  const [topic, setTopic] = useState<InquiryTopic>(
    preselectedTopic ?? 'Entry-Level Job Opportunity'
  );
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [submitted, setSubmitted] = useState<{
    senderName: string;
    senderEmail: string;
    organization: string;
    topic: InquiryTopic;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedTopic) {
      setTopic(preselectedTopic);
    }
  }, [preselectedTopic]);

  const copyValue = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; ignore silently
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!senderName.trim() || senderName.trim().length < 2) {
      nextErrors.senderName = 'Please enter your name.';
    }
    if (!senderEmail.trim() || !EMAIL_REGEX.test(senderEmail.trim())) {
      nextErrors.senderEmail = 'Please provide a valid email address.';
    }
    if (!organization.trim()) {
      nextErrors.organization = 'Please enter your company or organization.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please write a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted({
      senderName: senderName.trim(),
      senderEmail: senderEmail.trim(),
      organization: organization.trim(),
      topic,
      message: message.trim(),
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setSenderName('');
    setSenderEmail('');
    setOrganization('');
    setMessage('');
    setErrors({});
  };

  const buildMailtoHref = () => {
    if (!submitted) return `mailto:${CANDIDATE.contact.email}`;
    const subject = encodeURIComponent(
      `${submitted.topic} — ${submitted.organization}`
    );
    const body = encodeURIComponent(
      `Hello Md. Omar Khan Shehab,\n\nName: ${submitted.senderName}\nOrganization: ${submitted.organization}\nReply Email: ${submitted.senderEmail}\n\n${submitted.message}`
    );
    return `mailto:${CANDIDATE.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-20 bg-[#0A0D14]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#E5B84B] mb-2">
              Direct Contact
            </p>
            <h2
              className="font-display text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[#F8FAFC] mb-4"
              style={{ textWrap: 'balance' }}
            >
              Arrange an interview or project discussion.
            </h2>
            <p className="text-base text-slate-300/90 leading-relaxed mb-8">
              Available for full-time entry-level positions, apprenticeships, and remote
              assignments in Graphic Design, Web Development, and Data Entry.
            </p>

            <div className="space-y-4">
              <div className="p-5 rounded-xl border border-white/10 bg-[#111622] flex items-center justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-[#E5B84B] shrink-0 mt-1" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-xs text-slate-400 mb-0.5">Email Address</div>
                    <a
                      href={`mailto:${CANDIDATE.contact.email}`}
                      className="text-sm font-medium text-[#F8FAFC] hover:text-[#E5B84B] break-all transition-colors"
                    >
                      {CANDIDATE.contact.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue(CANDIDATE.contact.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-200 bg-[#0A0D14] border border-white/15 hover:border-[#E5B84B]/60 rounded-md shrink-0 cursor-pointer transition-colors"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#E5B84B]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-5 rounded-xl border border-white/10 bg-[#111622] flex items-center justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <Phone className="w-4 h-4 text-[#E5B84B] shrink-0 mt-1" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-xs text-slate-400 mb-0.5">Phone / Direct Call</div>
                    <a
                      href={CANDIDATE.contact.phoneHref}
                      className="font-mono text-sm font-medium text-[#F8FAFC] hover:text-[#E5B84B] tabular-nums transition-colors"
                    >
                      {CANDIDATE.contact.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue(CANDIDATE.contact.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-200 bg-[#0A0D14] border border-white/15 hover:border-[#E5B84B]/60 rounded-md shrink-0 cursor-pointer transition-colors"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#E5B84B]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-5 rounded-xl border border-white/10 bg-[#111622] flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#E5B84B] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <div className="text-xs text-slate-400 mb-0.5">Current Address</div>
                  <div className="text-sm font-medium text-[#F8FAFC]">
                    {CANDIDATE.contact.address}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-8 lg:p-10 rounded-xl border border-white/10 bg-[#111622]">
              {submitted ? (
                <div className="py-4" role="status" aria-live="polite">
                  <div className="flex items-center gap-2.5 text-[#E5B84B] mb-4">
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-xs font-medium">
                      INQUIRY READY TO SEND
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#F8FAFC] mb-3">
                    Thank you, {submitted.senderName}.
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    Your inquiry regarding{' '}
                    <span className="font-medium text-white">{submitted.topic}</span>{' '}
                    is formatted and ready. Click below to open your email application
                    directly addressed to{' '}
                    <span className="font-medium text-[#E5B84B]">
                      {CANDIDATE.contact.email}
                    </span>
                    .
                  </p>

                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0A0D14] bg-[#E5B84B] hover:bg-[#F0C860] rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      Send via Email App
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-3 text-sm font-medium text-slate-200 bg-[#0A0D14] border border-white/15 hover:border-white/35 rounded-md transition-colors cursor-pointer"
                    >
                      Write Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-2">
                      Purpose of Contact
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {INQUIRY_TOPICS.map((item) => {
                        const selected = topic === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setTopic(item)}
                            aria-pressed={selected}
                            className={`px-3.5 py-2.5 text-xs font-medium rounded-md border text-left transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[#E5B84B] text-[#0A0D14] border-[#E5B84B] font-semibold'
                                : 'bg-[#0A0D14] text-slate-300 border-white/15 hover:border-white/30'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        ref={nameInputRef}
                        id="contact-name"
                        type="text"
                        value={senderName}
                        onChange={(e) => {
                          setSenderName(e.target.value);
                          if (errors.senderName)
                            setErrors((prev) => ({ ...prev, senderName: undefined }));
                        }}
                        placeholder="Hiring Manager or Client Name"
                        aria-invalid={Boolean(errors.senderName)}
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-[#0A0D14] text-[#F8FAFC] placeholder:text-slate-500 transition-colors ${
                          errors.senderName
                            ? 'border-red-400'
                            : 'border-white/15 focus:border-[#E5B84B]'
                        }`}
                      />
                      {errors.senderName && (
                        <p role="alert" className="mt-1.5 text-xs text-red-400">
                          {errors.senderName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={senderEmail}
                        onChange={(e) => {
                          setSenderEmail(e.target.value);
                          if (errors.senderEmail)
                            setErrors((prev) => ({ ...prev, senderEmail: undefined }));
                        }}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.senderEmail)}
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-[#0A0D14] text-[#F8FAFC] placeholder:text-slate-500 transition-colors ${
                          errors.senderEmail
                            ? 'border-red-400'
                            : 'border-white/15 focus:border-[#E5B84B]'
                        }`}
                      />
                      {errors.senderEmail && (
                        <p role="alert" className="mt-1.5 text-xs text-red-400">
                          {errors.senderEmail}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Company or Organization
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={organization}
                      onChange={(e) => {
                        setOrganization(e.target.value);
                        if (errors.organization)
                          setErrors((prev) => ({ ...prev, organization: undefined }));
                      }}
                      placeholder="Organization Name"
                      aria-invalid={Boolean(errors.organization)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-[#0A0D14] text-[#F8FAFC] placeholder:text-slate-500 transition-colors ${
                        errors.organization
                          ? 'border-red-400'
                          : 'border-white/15 focus:border-[#E5B84B]'
                      }`}
                    />
                    {errors.organization && (
                      <p role="alert" className="mt-1.5 text-xs text-red-400">
                        {errors.organization}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message)
                          setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Share details about the role, interview schedule, or task requirements."
                      aria-invalid={Boolean(errors.message)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-[#0A0D14] text-[#F8FAFC] placeholder:text-slate-500 transition-colors resize-y ${
                        errors.message
                          ? 'border-red-400'
                          : 'border-white/15 focus:border-[#E5B84B]'
                      }`}
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1.5 text-xs text-red-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="text-xs text-slate-400">
                      Direct reach to {CANDIDATE.contact.email}
                    </span>
                    <button
                      type="submit"
                      className="px-6 py-3 text-sm font-semibold text-[#0A0D14] bg-[#E5B84B] hover:bg-[#F0C860] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Prepare Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
