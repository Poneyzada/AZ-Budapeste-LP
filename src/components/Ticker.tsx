import React from 'react';

const WORDS = [
  'ARTE AUTORAL', 'FINE LINE', 'BLACKWORK', 'REALISMO',
  'PIERCING', 'RIO DE JANEIRO', 'EXCLUSIVIDADE', 'AZ BUDAPESTE',
  'ARTE AUTORAL', 'FINE LINE', 'BLACKWORK', 'REALISMO',
  'PIERCING', 'RIO DE JANEIRO', 'EXCLUSIVIDADE', 'AZ BUDAPESTE',
];

const Dot = () => (
  <span className="mx-8 text-white/20 text-xl font-black select-none">✦</span>
);

export const Ticker: React.FC = () => {
  return (
    <div className="py-6 bg-black border-y border-white/[0.06] overflow-hidden">
      {/* Row 1 — left */}
      <div className="relative flex overflow-hidden mb-3">
        <div className="marquee-track whitespace-nowrap">
          {WORDS.map((w, i) => (
            <React.Fragment key={`a-${i}`}>
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-white/30">
                {w}
              </span>
              <Dot />
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Row 2 — right (reverse) */}
      <div className="relative flex overflow-hidden">
        <div className="marquee-track-reverse whitespace-nowrap">
          {[...WORDS].reverse().map((w, i) => (
            <React.Fragment key={`b-${i}`}>
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-white/15">
                {w}
              </span>
              <Dot />
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};
