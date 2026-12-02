import { type FormEvent, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  Info,
  Loader2,
  MapPin,
  X,
} from 'lucide-react';
import { isRegisteredParticipant } from '../data/participants';
import {
  MAX_NAME_LENGTH,
  normalizeParticipantName,
  validateParticipantName,
} from '../lib/renderCertificate';

interface GeneratorPageProps {
  initialName: string;
  isGenerating: boolean;
  generationError: string | null;
  onGenerate: (normalizedName: string) => Promise<void>;
}

const NOT_PARTICIPATED_MESSAGE = 'You have not participated in the event.';

export function GeneratorPage({
  initialName,
  isGenerating,
  generationError,
  onGenerate,
}: GeneratorPageProps) {
  const [rawName, setRawName] = useState(initialName);
  const [hasInteracted, setHasInteracted] = useState(initialName.length > 0);
  const [submittedAttempt, setSubmittedAttempt] = useState(false);
  const [notParticipatedError, setNotParticipatedError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const normalized = normalizeParticipantName(rawName);
  const validation = validateParticipantName(rawName);

  const shouldShowFormatError =
    !validation.valid && (rawName.length > 0 || hasInteracted || submittedAttempt);
  const activeErrorMessage = shouldShowFormatError
    ? validation.error
    : notParticipatedError
      ? NOT_PARTICIPATED_MESSAGE
      : generationError;
  const hasActiveError = Boolean(activeErrorMessage);
  const isCounterError =
    normalized.length > MAX_NAME_LENGTH || shouldShowFormatError || notParticipatedError;

  const handleChange = (value: string) => {
    setRawName(value);
    if (notParticipatedError) {
      setNotParticipatedError(false);
    }
    if (!hasInteracted && value.length > 0) {
      setHasInteracted(true);
    }
  };

  const handleClear = () => {
    setRawName('');
    setHasInteracted(false);
    setSubmittedAttempt(false);
    setNotParticipatedError(false);
    inputRef.current?.focus();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmittedAttempt(true);

    const result = validateParticipantName(rawName);
    if (!result.valid) {
      setNotParticipatedError(false);
      inputRef.current?.focus();
      return;
    }

    if (!isRegisteredParticipant(result.normalized)) {
      setNotParticipatedError(true);
      inputRef.current?.focus();
      return;
    }

    setNotParticipatedError(false);
    await onGenerate(result.normalized);
  };

  return (
    <section
      aria-labelledby="generator-heading"
      className="flex flex-col w-full relative items-center justify-center py-space-md sm:py-space-lg"
    >
      {/* Headline Section */}
      <div className="relative z-10 flex flex-col items-center text-center gap-space-xs mb-space-sm max-w-2xl">
        <div className="inline-flex items-center gap-2 px-space-md py-1 rounded-full bg-surface-container-high/80 border border-white/[0.08] backdrop-blur-md mb-space-xs">
          <span className="inline-block w-2 h-2 rounded-full bg-secondary animate-pulse" />
          <span className="font-label-sm text-label-sm text-secondary tracking-widest uppercase">
            PromptWars × CSSS · 31 Oct 2026
          </span>
        </div>

        <h1
          id="generator-heading"
          className="font-headline-lg-mobile sm:font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-[#f0f0f0] tracking-tight max-w-[330px] sm:max-w-2xl"
        >
          Get your PromptWars{' '}
          <span className="bg-gradient-to-r from-[#ff7daf] to-[#ffd427] bg-clip-text text-transparent">
            certificate
          </span>
        </h1>

        <p className="font-body-sm sm:font-body-md text-body-sm sm:text-body-md text-[#a0a0a0] max-w-md">
          Type your name exactly as you want it printed.
        </p>
      </div>

      {/* Centered Gradient Sphere (scaled down cleanly on mobile, zero text overlap) */}
      <div
        aria-hidden="true"
        className="relative flex items-center justify-center w-[220px] h-[220px] sm:w-[340px] sm:h-[340px] md:w-[420px] md:h-[420px] mt-2 mb-0 sm:my-[-12px] select-none pointer-events-none"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-[#ff7daf]/30 via-[#ffd427]/20 to-transparent rounded-full blur-3xl scale-110" />
        <div className="absolute w-3/4 h-3/4 bg-[#ff7daf]/20 rounded-full blur-2xl -top-4" />
        <img
          src="/assets/sphere.png"
          alt=""
          className="relative z-10 w-full h-full object-contain drop-shadow-[0_0_45px_rgba(255,125,175,0.32)]"
        />
      </div>

      {/* Interactive Frosted Glass Card Overlapping Bottom Edge of Sphere */}
      <div className="relative z-20 w-full max-w-[480px] -mt-7 sm:-mt-16 md:-mt-20">
        <div className="bg-surface-container/80 backdrop-blur-xl rounded-[22px] sm:rounded-[24px] p-space-lg sm:p-8 border border-white/[0.08] shadow-2xl flex flex-col text-left transition-all duration-300">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-space-md">
            {/* Name Input Group */}
            <div className="flex flex-col gap-space-xs">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="participant-name"
                  className="font-label-md text-label-md text-on-surface font-mono flex items-center gap-1.5"
                >
                  <span>Full name</span>
                  <span className="text-primary-container" aria-hidden="true">
                    *
                  </span>
                </label>

                <span
                  aria-live="polite"
                  className={`font-label-sm text-label-sm font-mono transition-colors ${
                    isCounterError ? 'text-error font-bold' : 'text-on-surface-variant'
                  }`}
                >
                  {normalized.length} / {MAX_NAME_LENGTH}
                </span>
              </div>

              <div className="relative flex items-center">
                {/* 16px font-size prevents touch browser auto-zoom on focus */}
                <input
                  ref={inputRef}
                  id="participant-name"
                  name="participantName"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={rawName}
                  onChange={(e) => handleChange(e.target.value)}
                  onBlur={() => setHasInteracted(true)}
                  disabled={isGenerating}
                  aria-invalid={hasActiveError}
                  aria-describedby="name-feedback"
                  className={`w-full min-h-[48px] font-sans text-[16px] leading-[22px] rounded-full pl-5 pr-16 py-3 border outline-none transition-all shadow-inner placeholder:text-[#777777] focus-visible:ring-2 disabled:opacity-60 ${
                    hasActiveError
                      ? 'bg-error-container/25 border-error text-error focus:border-error focus-visible:ring-error/30'
                      : 'bg-white/[0.04] border-white/[0.08] text-on-surface focus:bg-white/[0.07] focus:border-[#ff7daf] focus-visible:ring-[#ff7daf]/30'
                  }`}
                />

                <div className="absolute right-3 flex items-center gap-1.5">
                  {rawName.length > 0 && !isGenerating ? (
                    <button
                      type="button"
                      onClick={handleClear}
                      aria-label="Clear name"
                      className="w-7 h-7 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  ) : null}

                  {hasActiveError ? (
                    <AlertCircle
                      className="w-[18px] h-[18px] text-error pointer-events-none"
                      aria-hidden="true"
                    />
                  ) : validation.valid ? (
                    <CheckCircle2
                      className="w-[18px] h-[18px] text-secondary pointer-events-none"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
              </div>

              {/* Helper or Error Feedback */}
              <div className="min-h-[20px] px-2 flex items-center">
                {activeErrorMessage ? (
                  <p
                    id="name-feedback"
                    role="alert"
                    className="font-label-sm text-label-sm text-error font-mono flex items-center gap-1.5"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{activeErrorMessage}</span>
                  </p>
                ) : (
                  <p
                    id="name-feedback"
                    className="font-label-sm text-label-sm text-on-surface-variant font-mono flex items-center gap-1.5"
                  >
                    <Info className="w-3.5 h-3.5 shrink-0 text-tertiary" aria-hidden="true" />
                    <span>Check spelling before you download</span>
                  </p>
                )}
              </div>
            </div>

            {/* Honest Event Info Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-xs p-space-sm rounded-lg bg-surface-container-lowest/55 border border-white/[0.06]">
              <div className="flex items-center gap-2 min-w-0">
                <Award className="w-4 h-4 text-primary-container shrink-0" aria-hidden="true" />
                <span className="font-label-sm text-label-sm text-on-surface truncate">
                  Certificate of Participation
                </span>
              </div>
              <div className="flex items-center gap-2 min-w-0 sm:justify-center">
                <Calendar className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                <span className="font-label-sm text-label-sm text-on-surface-variant truncate">
                  31 Oct 2026
                </span>
              </div>
              <div className="flex items-center gap-2 min-w-0 sm:justify-end">
                <MapPin className="w-4 h-4 text-tertiary shrink-0" aria-hidden="true" />
                <span className="font-label-sm text-label-sm text-on-surface-variant truncate">
                  MIT, Moradabad
                </span>
              </div>
            </div>

            {/* Primary Gradient Pill CTA */}
            <button
              type="submit"
              disabled={isGenerating}
              className="group relative w-full min-h-[48px] overflow-hidden rounded-full py-3.5 px-6 sm:px-8 font-headline-sm text-base font-bold tracking-tight text-[#1e1e1e] bg-gradient-to-r from-[#ff7daf] to-[#ffd427] transition-all duration-300 hover:-translate-y-[1px] hover:shadow-[0_0_24px_rgba(255,125,175,0.4)] active:scale-[0.98] disabled:opacity-90 disabled:cursor-wait flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd427] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1e1e1e]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
              />
              {isGenerating ? (
                <span className="relative z-10 flex items-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                  <span>Generating certificate...</span>
                </span>
              ) : (
                <span className="relative z-10 flex items-center gap-2">
                  <span>Generate certificate</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
