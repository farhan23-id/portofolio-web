'use client';

import { useActionState } from 'react';
import { sendContact } from '@/app/actions/contact';
import { REASONS, type ContactState } from '@/lib/contact';

// TODO: GANTI dengan emailmu
const EMAIL = 'emailmu@domain.com';

const initialState: ContactState = { status: 'idle', message: '' };

const fieldClass =
  'mt-1 w-full border-b bg-transparent pb-2 text-body-lg text-white outline-none transition-colors duration-300 focus:border-white/70 placeholder:text-white/45 sm:mt-2 sm:pb-3 [@media(pointer:coarse)]:min-h-[calc(48*var(--px))]';

function ContactMe() {
  const [state, formAction, isPending] = useActionState(
    sendContact,
    initialState
  );
  const errors = state.errors ?? {};
  const border = (hasError: boolean) =>
    hasError ? 'border-red-400' : 'border-white/25';

  return (
    <section
      id="contact"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden py-4 sm:py-16 lg:py-[7svh]"
    >
      {/* TODO: GANTI placeholder ini dengan background langit milikmu, misalnya:
          <video autoPlay loop muted playsInline poster="/images/form-sky.webp"
            className="absolute inset-0 h-full w-full object-cover">
            <source src="/video/form-sky.mp4" type="video/mp4" />
          </video>
          atau cukup <Image fill className="object-cover" /> */}
      <div aria-hidden className="absolute inset-0 bg-[#cfd8e3]" />

      <div className="relative mx-auto w-full max-w-canvas px-6 sm:px-10 lg:px-margin">
        <div
          id="start-project"
          data-cursor-invert="true"
          className="relative bg-night px-6 py-5 [box-shadow:0_calc(18*var(--px))_calc(40*var(--px))_calc(-12*var(--px))_rgba(10,10,10,0.28)] sm:px-10 sm:py-12 lg:mx-auto lg:w-3/5 lg:min-w-[calc(680*var(--px))] lg:px-[calc(52*var(--px))] lg:py-[calc(40*var(--px))]"
        >
          <span className="text-label text-night-muted">
            (LEAVE YOUR DETAILS)
          </span>

          {/* TODO: ubah judul sesuai seleramu */}
          <h2 className="pt-3 text-section font-medium text-canvas uppercase sm:pt-8 lg:pt-[calc(16*var(--px))] lg:text-[calc(68*var(--px))]">
            Let&apos;s talk
          </h2>

          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-2 sm:pt-4 lg:pt-[calc(14*var(--px))]">
            <span className="text-body text-night-muted">Or just write:</span>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center border-b border-white/30 pb-[calc(2*var(--px))] text-body text-canvas transition-colors duration-300 hover:border-white sm:text-body-lg [@media(pointer:coarse)]:min-h-[calc(48*var(--px))]"
            >
              {EMAIL}
            </a>
          </div>

          <form action={formAction} noValidate>
            {/* honeypot: sembunyikan dari manusia */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="sr-only"
            />

            <div className="grid grid-cols-1 gap-y-4 pt-4 sm:gap-y-7 sm:pt-7 lg:grid-cols-2 lg:gap-x-[calc(35*var(--px))] lg:pt-[calc(34*var(--px))]">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-label text-night-muted"
                >
                  NAME
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  defaultValue={state.values?.name ?? ''}
                  aria-invalid={!!errors.name}
                  aria-describedby={
                    errors.name ? 'contact-name-error' : undefined
                  }
                  className={`${fieldClass} ${border(!!errors.name)}`}
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    className="mt-2 text-label text-red-400"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-label text-night-muted"
                >
                  EMAIL
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="name@company.com"
                  defaultValue={state.values?.email ?? ''}
                  aria-invalid={!!errors.email}
                  aria-describedby={
                    errors.email ? 'contact-email-error' : undefined
                  }
                  className={`${fieldClass} ${border(!!errors.email)}`}
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    className="mt-2 text-label text-red-400"
                  >
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="pt-4 sm:pt-7 lg:pt-[calc(34*var(--px))]">
              <label
                htmlFor="contact-reason"
                className="block text-label text-night-muted"
              >
                REASON
              </label>
              <select
                id="contact-reason"
                name="reason"
                defaultValue={state.values?.reason ?? REASONS[0]}
                className={`${fieldClass} ${border(false)} cursor-pointer [&>option]:text-ink`}
              >
                {REASONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-4 sm:pt-7 lg:pt-[calc(34*var(--px))]">
              <label
                htmlFor="contact-message"
                className="block text-label text-night-muted"
              >
                MESSAGE
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={2}
                placeholder="A few words"
                defaultValue={state.values?.message ?? ''}
                aria-invalid={!!errors.message}
                aria-describedby={
                  errors.message ? 'contact-message-error' : undefined
                }
                className={`${fieldClass} ${border(!!errors.message)} resize-none`}
              />
              {errors.message && (
                <p
                  id="contact-message-error"
                  className="mt-2 text-label text-red-400"
                >
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-col items-start gap-4 pt-5 pb-3 sm:flex-row sm:items-center sm:gap-[calc(36*var(--px))] sm:pt-9 lg:pt-[calc(36*var(--px))] lg:pb-[calc(10*var(--px))]">
              <button
                type="submit"
                disabled={isPending}
                className="group/btn inline-flex w-fit shrink-0 items-center gap-3 border border-white bg-white px-[calc(15*var(--px))] py-[calc(9*var(--px))] text-body leading-[1.5] font-medium whitespace-nowrap text-night transition-[background-color,color,border-color] duration-300 hover:bg-transparent hover:text-white disabled:cursor-not-allowed disabled:opacity-60 [@media(pointer:coarse)]:min-h-[calc(48*var(--px))]"
              >
                {isPending ? 'Sending…' : 'Send Details'}
                <svg
                  aria-hidden
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover/btn:-rotate-45"
                >
                  <path d="M2 8h12M9 3l5 5-5 5" />
                </svg>
              </button>

              <p
                aria-live="polite"
                className={`text-label ${
                  state.status === 'error'
                    ? 'text-red-400'
                    : state.status === 'success'
                      ? 'text-canvas'
                      : 'text-night-muted'
                }`}
              >
                {state.message ||
                  'No spam. A real reply, usually the same day.'}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactMe;
