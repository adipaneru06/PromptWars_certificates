export function AppFooter() {
  return (
    <footer className="relative z-10 w-full bg-[#1b1b1c]/90 backdrop-blur-md border-t border-white/[0.06] py-space-lg mt-auto">
      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin flex flex-col sm:flex-row items-center justify-between gap-space-sm">
        <p className="text-on-surface-variant font-label-md text-label-md font-mono">
          Organised by CSSS, MIT Moradabad
        </p>
        <div className="flex items-center gap-space-md text-on-surface-variant font-label-sm text-label-sm font-mono">
          <span>PROMPTWARS × CSSS</span>
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-secondary" />
          <span>31 OCT 2026</span>
        </div>
      </div>
    </footer>
  );
}
