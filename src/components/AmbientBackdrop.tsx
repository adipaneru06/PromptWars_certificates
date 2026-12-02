import { type CSSProperties, useMemo } from 'react';

interface MotionStyle extends CSSProperties {
  '--r0': string;
  '--r1': string;
  '--r2': string;
  '--r3': string;
  '--dx1': string;
  '--dy1': string;
  '--dx2': string;
  '--dy2': string;
  '--dx3': string;
  '--dy3': string;
  '--dur': string;
  '--delay': string;
}

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function createRandomMotionStyle(baseRotate = 0, range = 65): MotionStyle {
  const dx1 = randomBetween(-range, range);
  const dy1 = randomBetween(-range, range);
  const dx2 = randomBetween(-range, range);
  const dy2 = randomBetween(-range, range);
  const dx3 = randomBetween(-range, range);
  const dy3 = randomBetween(-range, range);

  const r1 = baseRotate + randomBetween(-22, 22);
  const r2 = baseRotate + randomBetween(-22, 22);
  const r3 = baseRotate + randomBetween(-22, 22);

  const dur = randomBetween(11, 22);
  const delay = -randomBetween(0, dur);

  return {
    '--r0': `${baseRotate}deg`,
    '--r1': `${r1.toFixed(1)}deg`,
    '--r2': `${r2.toFixed(1)}deg`,
    '--r3': `${r3.toFixed(1)}deg`,
    '--dx1': `${dx1.toFixed(1)}px`,
    '--dy1': `${dy1.toFixed(1)}px`,
    '--dx2': `${dx2.toFixed(1)}px`,
    '--dy2': `${dy2.toFixed(1)}px`,
    '--dx3': `${dx3.toFixed(1)}px`,
    '--dy3': `${dy3.toFixed(1)}px`,
    '--dur': `${dur.toFixed(2)}s`,
    '--delay': `${delay.toFixed(2)}s`,
  };
}

export function AmbientBackdrop() {
  const motions = useMemo(
    () => ({
      snippet1: createRandomMotionStyle(0, 42),
      snippet2: createRandomMotionStyle(0, 42),
      snippet3: createRandomMotionStyle(0, 42),
      snippet4: createRandomMotionStyle(0, 42),
      braces: createRandomMotionStyle(-12, 75),
      sparkleTop: createRandomMotionStyle(12, 70),
      speech: createRandomMotionStyle(12, 60),
      gear: createRandomMotionStyle(-45, 75),
      slashes: createRandomMotionStyle(6, 70),
      plus: createRandomMotionStyle(0, 65),
      semicolon: createRandomMotionStyle(12, 70),
      brackets: createRandomMotionStyle(-6, 75),
      hash: createRandomMotionStyle(12, 70),
      arrow: createRandomMotionStyle(-12, 75),
      sparkleBottom: createRandomMotionStyle(45, 70),
    }),
    [],
  );

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none select-none z-0 overflow-hidden"
    >
      {/* Warm solar-neon ambient radial blurs positioned below the logo */}
      <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px]" />
      <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[130px]" />

      {/* Faint monospace code snippets (desktop & tablet margins) */}
      <div
        style={motions.snippet1}
        className="hidden md:block absolute top-28 left-12 text-primary/20 font-label-lg text-label-lg tracking-widest font-mono animate-float-wander"
      >
        &lt;/prompt_core&gt;
      </div>
      <div
        style={motions.snippet2}
        className="hidden md:block absolute top-1/3 right-16 text-tertiary/20 font-label-lg text-label-lg font-mono animate-float-wander"
      >
        {'{ status: 200 }'}
      </div>
      <div
        style={motions.snippet3}
        className="hidden md:block absolute bottom-1/4 left-20 text-on-surface-variant/20 font-label-lg text-label-lg font-mono animate-float-wander"
      >
        [2026]::PROMPTWARS_CSSS
      </div>
      <div
        style={motions.snippet4}
        className="hidden md:block absolute bottom-40 right-28 text-primary/20 font-label-lg text-label-lg font-mono animate-float-wander"
      >
        &lt;tokens.stream* /&gt;
      </div>

      {/* Floating monoline vector glyphs with randomized organic motion */}
      {/* Curly braces - top left */}
      <svg
        style={motions.braces}
        className="absolute top-[14%] left-[6%] w-10 h-10 sm:w-11 sm:h-11 text-primary opacity-25 animate-float-wander"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 48 48"
      >
        <path
          d="M18 8C14 8 12 11 12 16V20C12 23 9 24 6 24C9 24 12 25 12 28V32C12 37 14 40 18 40"
          strokeLinecap="round"
        />
        <path
          d="M30 8C34 8 36 11 36 16V20C36 23 39 24 42 24C39 24 36 25 36 28V32C36 37 34 40 30 40"
          strokeLinecap="round"
        />
      </svg>

      {/* Sparkle star - upper left */}
      <svg
        style={motions.sparkleTop}
        className="absolute top-[22%] left-[16%] w-7 h-7 sm:w-8 sm:h-8 text-secondary opacity-30 animate-float-wander"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
      >
        <path
          d="M12 2C12 8 8 12 2 12C8 12 12 16 12 22C12 16 16 12 22 12C16 12 12 8 12 2Z"
          strokeLinejoin="round"
        />
      </svg>

      {/* Speech bubble - mid left */}
      <svg
        style={motions.speech}
        className="hidden sm:block absolute top-[39%] left-[3%] w-8 h-8 text-on-surface opacity-15 animate-float-wander"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
      >
        <path
          d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Gear outline - lower left */}
      <svg
        style={motions.gear}
        className="absolute top-[54%] left-[5%] w-10 h-10 sm:w-12 sm:h-12 text-on-surface opacity-20 animate-float-wander"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="3.5" />
        <path
          d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
          strokeLinejoin="round"
        />
      </svg>

      {/* Double slash - bottom left */}
      <svg
        style={motions.slashes}
        className="absolute bottom-[20%] left-[13%] w-9 h-9 sm:w-10 sm:h-10 text-primary opacity-25 animate-float-wander"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 36 36"
      >
        <line strokeLinecap="round" x1="12" x2="20" y1="30" y2="6" />
        <line strokeLinecap="round" x1="20" x2="28" y1="30" y2="6" />
      </svg>

      {/* Plus cross - lower left */}
      <svg
        style={motions.plus}
        className="hidden sm:block absolute bottom-[10%] left-[22%] w-7 h-7 text-secondary opacity-30 animate-float-wander"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
      >
        <path d="M12 4V20M4 12H20" strokeLinecap="round" />
      </svg>

      {/* Semicolon - top right */}
      <div
        style={motions.semicolon}
        className="absolute top-[15%] right-[10%] font-label-lg text-[36px] sm:text-[40px] text-tertiary opacity-25 leading-none animate-float-wander"
      >
        ;
      </div>

      {/* Square brackets - upper right */}
      <svg
        style={motions.brackets}
        className="absolute top-[25%] right-[15%] w-8 h-8 sm:w-9 sm:h-9 text-on-surface opacity-25 animate-float-wander"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 32 32"
      >
        <path d="M10 6H6V26H10" strokeLinecap="round" />
        <path d="M22 6H26V26H22" strokeLinecap="round" />
      </svg>

      {/* Hash / octothorpe - mid right */}
      <svg
        style={motions.hash}
        className="absolute top-[48%] right-[7%] w-9 h-9 sm:w-10 sm:h-10 text-secondary opacity-25 animate-float-wander"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 32 32"
      >
        <line strokeLinecap="round" x1="8" x2="6" y1="4" y2="28" />
        <line strokeLinecap="round" x1="22" x2="20" y1="4" y2="28" />
        <line strokeLinecap="round" x1="4" x2="28" y1="12" y2="10" />
        <line strokeLinecap="round" x1="4" x2="28" y1="22" y2="20" />
      </svg>

      {/* Arrow - lower right */}
      <svg
        style={motions.arrow}
        className="hidden sm:block absolute bottom-[22%] right-[16%] w-11 h-11 text-primary opacity-25 animate-float-wander"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 36 36"
      >
        <path
          d="M6 18H28M20 10L28 18L20 26"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Sparkle - bottom right */}
      <svg
        style={motions.sparkleBottom}
        className="absolute bottom-[12%] right-[8%] w-7 h-7 sm:w-8 sm:h-8 text-secondary opacity-30 animate-float-wander"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
      >
        <path
          d="M12 2C12 8 8 12 2 12C8 12 12 16 12 22C12 16 16 12 22 12C16 12 12 8 12 2Z"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
