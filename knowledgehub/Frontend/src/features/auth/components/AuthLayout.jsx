import "../styles/auth.css";

/**
 * Shared Raycast-inspired dark SaaS authentication layout.
 * Fits cleanly within a single viewport without vertical scrolling on standard screens.
 */
function AuthLayout({
  title,
  subtitle,
  children,
  footerPrompt,
  footerActionLabel,
  onFooterAction,
  onGoogleClick,
}) {
  return (
    <div className="kh-auth-root relative flex flex-col">
      {/* Ambient radial glow */}
      <div
        aria-hidden="true"
        className="kh-ambient-glow pointer-events-none fixed inset-0 z-0"
      />

      {/* Minimal top brand bar (floating on sm+ so it takes zero vertical flow) */}
      <header className="relative sm:fixed sm:top-0 sm:left-0 z-20 w-full sm:w-auto px-4 pt-3 pb-1 sm:px-6 sm:py-5 flex items-center">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-[8px] bg-[#1B1E22] border border-[#292D32] flex items-center justify-center text-[#A78BFA]">
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 2L4 7v10l8 5 8-5V7l-8-5z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 12l8-5M12 12v10M12 12L4 7"
              />
            </svg>
          </div>
          <span className="text-[14px] font-semibold tracking-tight text-[#F5F5F5]">
            Knowledge Hub
          </span>
        </div>
      </header>

      {/* Centered authentication card */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-3 sm:px-6 sm:py-6">
        <div className="relative w-full max-w-[420px]">
          {/* Subtle localized card glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-[260px] sm:w-[320px] h-[180px] rounded-full bg-[#A78BFA]/10 blur-[85px]"
          />

          <section
            aria-labelledby="auth-heading"
            className="kh-auth-card relative z-10 w-full p-5 sm:p-6"
          >
            {/* Card header */}
            <div className="flex flex-col items-center text-center mb-4">
              <div className="w-9 h-9 rounded-[9px] bg-[#1B1E22] border border-[#292D32] flex items-center justify-center text-[#A78BFA] mb-3 shadow-sm">
                <svg
                  className="w-4.5 h-4.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 2L4 7v10l8 5 8-5V7l-8-5z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 12l8-5M12 12v10M12 12L4 7"
                  />
                  <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                </svg>
              </div>
              <h1
                id="auth-heading"
                className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] text-[#F5F5F5] leading-tight"
              >
                {title}
              </h1>
              <p className="mt-1 text-[13px] text-[#A1A1AA] leading-snug">
                {subtitle}
              </p>
            </div>

            {/* Form content */}
            {children}

            {/* OR Divider */}
            <div className="relative flex items-center my-3.5" role="separator">
              <div className="flex-grow h-px bg-[#292D32]" />
              <span className="px-3 text-[11px] font-medium uppercase tracking-widest text-[#A1A1AA]">
                OR
              </span>
              <div className="flex-grow h-px bg-[#292D32]" />
            </div>

            {/* Continue with Google (UI-only) */}
            <button
              type="button"
              onClick={onGoogleClick}
              className="kh-btn-secondary w-full px-4 py-2 text-[14px] flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  fill="#EA4335"
                />
              </svg>
              <span>Continue with Google</span>
            </button>

            {/* Footer switch link */}
            <p className="mt-4 text-center text-[13px] text-[#A1A1AA]">
              {footerPrompt}{" "}
              <button
                type="button"
                onClick={onFooterAction}
                className="text-[#A78BFA] hover:text-[#C4B5FD] hover:underline font-medium cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#A78BFA] focus-visible:outline-offset-2 rounded"
              >
                {footerActionLabel}
              </button>
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}

export default AuthLayout;
