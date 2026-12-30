import { useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { PLATFORM_OPTIONS, PLACEHOLDER_TAG } from '../data/siteData';
import {
  validateBetaSignup,
  type BetaSignupErrors,
  type PlatformOption,
} from '../utils/siteLogic';

interface SubmittedRecord {
  name: string;
  email: string;
  platform: PlatformOption;
  pcSpec: string;
}

export function BetaFormSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [platform, setPlatform] = useState<PlatformOption | ''>('PC (Windows)');
  const [pcSpec, setPcSpec] = useState('');
  const [errors, setErrors] = useState<BetaSignupErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedRecord | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateBetaSignup({ name, email, platform, pcSpec });

    if (!result.valid || !result.sanitized) {
      setErrors(result.errors);
      setSubmitted(null);
      return;
    }

    setErrors({});
    setSubmitted(result.sanitized);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPlatform('PC (Windows)');
    setPcSpec('');
    setErrors({});
    setSubmitted(null);
  };

  return (
    <section
      id="beta"
      aria-labelledby="beta-heading"
      className="border-b border-[#2E3136] bg-[#111214]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#B5B0A6]">
              05. Beta signup (mock) <span aria-hidden="true">·</span> {PLACEHOLDER_TAG}
            </p>
            <h2
              id="beta-heading"
              className="mt-2 font-display text-4xl font-bold tracking-tight text-[#EFECE6] sm:text-5xl"
            >
              Beta tester signup mock
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#D1CCC2]">
              This form is a front-end reference only for GRAFT: West Yorkshire. Submitting
              validates your inputs locally and displays a confirmation reading{' '}
              <strong className="text-[#EFECE6]">“mock form, nothing sent”</strong>.
            </p>
            <dl className="mt-6 space-y-3 border-t border-[#2E3136] pt-5 text-sm">
              <div>
                <dt className="text-xs text-[#B5B0A6]">Planned targets</dt>
                <dd className="text-[#EFECE6]">PC (Windows), Steam Deck, and Linux</dd>
              </div>
              <div>
                <dt className="text-xs text-[#B5B0A6]">Backend status</dt>
                <dd className="text-[#EFECE6]">None connected — no data is stored or emailed</dd>
              </div>
            </dl>
          </div>

          <div className="border border-[#2E3136] bg-[#17191C] p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col gap-5"
              >
                <div className="flex items-start gap-3 border-b border-[#2E3136] pb-4">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#F0A93E]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#EFECE6]">
                      mock form, nothing sent
                    </h3>
                    <p className="mt-1 text-sm text-[#D1CCC2]">
                      Validation passed locally. No network request was made and nothing was
                      saved.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#B5B0A6]">Name</dt>
                    <dd className="mt-0.5 font-semibold text-[#EFECE6]">{submitted.name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#B5B0A6]">Email</dt>
                    <dd className="mt-0.5 font-mono text-xs text-[#EFECE6] break-all">
                      {submitted.email}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#B5B0A6]">Platform</dt>
                    <dd className="mt-0.5 font-semibold text-[#EFECE6]">{submitted.platform}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#B5B0A6]">PC / Hardware spec</dt>
                    <dd className="mt-0.5 text-[#D1CCC2]">{submitted.pcSpec}</dd>
                  </div>
                </dl>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#4A4F57] px-5 py-2.5 text-sm font-semibold text-[#EFECE6] hover:border-[#F0A93E] hover:text-[#F0A93E]"
                  >
                    Reset mock form
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="beta-name"
                      className="block text-sm font-semibold text-[#EFECE6]"
                    >
                      Name
                    </label>
                    <input
                      id="beta-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Samira Patel"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'beta-name-error' : undefined}
                      className="mt-1.5 block min-h-[44px] w-full rounded-sm border border-[#35383F] bg-[#111214] px-3.5 py-2.5 text-sm text-[#EFECE6] placeholder:text-[#78746C] focus:border-[#F0A93E]"
                    />
                    {errors.name && (
                      <p
                        id="beta-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F5B95B]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="beta-email"
                      className="block text-sm font-semibold text-[#EFECE6]"
                    >
                      Email
                    </label>
                    <input
                      id="beta-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'beta-email-error' : undefined}
                      className="mt-1.5 block min-h-[44px] w-full rounded-sm border border-[#35383F] bg-[#111214] px-3.5 py-2.5 text-sm text-[#EFECE6] placeholder:text-[#78746C] focus:border-[#F0A93E]"
                    />
                    {errors.email && (
                      <p
                        id="beta-email-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F5B95B]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="beta-platform"
                    className="block text-sm font-semibold text-[#EFECE6]"
                  >
                    Platform
                  </label>
                  <select
                    id="beta-platform"
                    name="platform"
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value as PlatformOption | '')}
                    aria-invalid={Boolean(errors.platform)}
                    aria-describedby={errors.platform ? 'beta-platform-error' : undefined}
                    className="mt-1.5 block min-h-[44px] w-full rounded-sm border border-[#35383F] bg-[#111214] px-3.5 py-2.5 text-sm text-[#EFECE6] focus:border-[#F0A93E]"
                  >
                    <option value="">Select platform</option>
                    {PLATFORM_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.platform && (
                    <p
                      id="beta-platform-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F5B95B]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.platform}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="beta-spec"
                    className="block text-sm font-semibold text-[#EFECE6]"
                  >
                    PC / hardware spec
                  </label>
                  <textarea
                    id="beta-spec"
                    name="pcSpec"
                    rows={3}
                    value={pcSpec}
                    onChange={(e) => setPcSpec(e.target.value)}
                    placeholder="e.g. Ryzen 5 5600, RTX 3060, 16GB RAM, or Steam Deck OLED 512GB"
                    aria-invalid={Boolean(errors.pcSpec)}
                    aria-describedby={errors.pcSpec ? 'beta-spec-error' : undefined}
                    className="mt-1.5 block w-full rounded-sm border border-[#35383F] bg-[#111214] px-3.5 py-2.5 text-sm text-[#EFECE6] placeholder:text-[#78746C] focus:border-[#F0A93E]"
                  />
                  {errors.pcSpec && (
                    <p
                      id="beta-spec-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F5B95B]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.pcSpec}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-sm bg-[#D98A1F] px-6 py-2.5 text-sm font-semibold text-[#111214] hover:bg-[#F0A93E] transition-colors"
                  >
                    Submit mock signup
                  </button>
                  <p className="font-mono text-xs text-[#918C82]">
                    No data leaves this page
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
