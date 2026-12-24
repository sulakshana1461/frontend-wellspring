import './ChristmasSnowfall.css';

// Deterministic lightweight flake set so snow starts gently across the viewport immediately
const SNOWFLAKES = Array.from({ length: 38 }, (_, i) => {
  const left = ((i * 29 + 7) % 98) + 1; // 1% - 99%
  const isCrystal = i % 3 === 0;
  const size = isCrystal ? 10 + (i % 5) * 2.2 : 3.5 + (i % 4) * 1.4;
  const duration = 10 + (i % 7) * 1.9; // 10s - 21.4s gentle fall
  const delay = -((i * 1.7) % duration); // negative delay so flakes are already mid-air on load
  const sway = (i % 2 === 0 ? 1 : -1) * (16 + (i % 4) * 9); // gentle horizontal drift
  const opacity = isCrystal ? 0.38 + (i % 4) * 0.12 : 0.45 + (i % 4) * 0.13;

  return {
    id: i,
    isCrystal,
    style: {
      left: `${left}%`,
      fontSize: isCrystal ? `${size}px` : undefined,
      width: isCrystal ? undefined : `${size}px`,
      height: isCrystal ? undefined : `${size}px`,
      opacity,
      '--snow-duration': `${duration}s`,
      '--snow-delay': `${delay}s`,
      '--snow-sway': `${sway}px`,
      '--snow-sway-duration': `${4 + (i % 4) * 1.3}s`
    }
  };
});

// Compact, calm flake set tailored for subpage top headers (zero workspace distraction)
const HEADER_SNOWFLAKES = Array.from({ length: 16 }, (_, i) => {
  const left = ((i * 23 + 4) % 96) + 2; // 2% - 98%
  const isCrystal = i % 3 === 0;
  const size = isCrystal ? 8.5 + (i % 3) * 1.8 : 2.6 + (i % 3) * 1.1;
  const duration = 5.2 + (i % 5) * 1.15; // 5.2s - 9.8s gentle drift across header height
  const delay = -((i * 1.1) % duration);
  const sway = (i % 2 === 0 ? 1 : -1) * (8 + (i % 3) * 5);
  const opacity = isCrystal ? 0.34 + (i % 3) * 0.1 : 0.4 + (i % 3) * 0.12;

  return {
    id: i,
    isCrystal,
    style: {
      left: `${left}%`,
      fontSize: isCrystal ? `${size}px` : undefined,
      width: isCrystal ? undefined : `${size}px`,
      height: isCrystal ? undefined : `${size}px`,
      opacity,
      '--snow-duration': `${duration}s`,
      '--snow-delay': `${delay}s`,
      '--snow-sway': `${sway}px`
    }
  };
});

export default function ChristmasSnowfall({ theme = 'light', variant = 'page' }) {
  const isHeader = variant === 'header';
  const flakes = isHeader ? HEADER_SNOWFLAKES : SNOWFLAKES;
  const effectiveTheme = isHeader ? 'dark' : theme;

  return (
    <div
      className={`christmas-snow-layer snow-variant-${variant} snow-theme-${effectiveTheme}`}
      aria-hidden="true"
    >
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className={`christmas-flake ${flake.isCrystal ? 'flake-crystal' : 'flake-dot'}`}
          style={flake.style}
        >
          {flake.isCrystal ? '❄' : ''}
        </span>
      ))}
    </div>
  );
}
