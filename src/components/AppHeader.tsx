interface AppHeaderProps {
  onLogoClick?: () => void;
}

export function AppHeader({ onLogoClick }: AppHeaderProps) {
  return (
    <header className="relative z-20 w-full pt-safe">
      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin pt-space-lg pb-space-xs flex items-center justify-center">
        {onLogoClick ? (
          <button
            type="button"
            onClick={onLogoClick}
            aria-label="PromptWars 2026 — Return to certificate form"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container cursor-pointer transition-opacity hover:opacity-90"
          >
            <img
              src="/assets/logo.png"
              alt="PromptWars 2026 · MIT, Moradabad · Welcome to the new era of building"
              className="w-[240px] sm:w-[320px] md:w-[360px] h-auto block select-none"
            />
          </button>
        ) : (
          <img
            src="/assets/logo.png"
            alt="PromptWars 2026 · MIT, Moradabad · Welcome to the new era of building"
            className="w-[240px] sm:w-[320px] md:w-[360px] h-auto block select-none"
          />
        )}
      </div>
    </header>
  );
}
