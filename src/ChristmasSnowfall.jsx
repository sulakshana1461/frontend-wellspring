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

export default function ChristmasSnowfall({ theme = 'light' }) {
  return (
    <div
      className={`christmas-snow-layer snow-theme-${theme}`}
      aria-hidden="true"
    >
      {SNOWFLAKES.map((flake) => (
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
