export const LENS = [
  { key: 'amber',   hue: '#f59e0b', glow: 'rgba(245,158,11,0.6)',  muted: 'rgba(245,158,11,0.12)', text: '#fde68a' },
  { key: 'magenta', hue: '#ec4899', glow: 'rgba(236,72,153,0.6)',  muted: 'rgba(236,72,153,0.12)', text: '#fbcfe8' },
  { key: 'cyan',    hue: '#06b6d4', glow: 'rgba(6,182,212,0.6)',   muted: 'rgba(6,182,212,0.12)',  text: '#a5f3fc' },
];

export const KEYFRAMES = `
@keyframes orbPulse {
  0%,100% { transform: scale(1); opacity:0.8; }
  50% { transform: scale(1.07); opacity:1; }
}
@keyframes orbReveal {
  0% { transform: scale(1); filter: blur(12px); }
  40% { transform: scale(1.3); filter: blur(6px); }
  70% { transform: scale(1.1); filter: blur(0px); }
  100% { transform: scale(1); filter: blur(0px); }
}
@keyframes letterDrop {
  0% { transform: translateY(-20px) scale(0.6); opacity:0; }
  60% { transform: translateY(3px) scale(1.08); opacity:1; }
  100% { transform: translateY(0) scale(1); opacity:1; }
}
@keyframes lensIgnite {
  0% { box-shadow: 0 0 0px transparent; }
  50% { box-shadow: 0 0 40px var(--lens-glow), 0 0 80px var(--lens-glow); }
  100% { box-shadow: 0 0 20px var(--lens-glow); }
}
@keyframes wordSnap {
  0% { transform: scale(1.2); }
  60% { transform: scale(0.9); }
  100% { transform: scale(1); }
}
@keyframes fadeIn {
  from { opacity:0; transform:translateY(8px); }
  to { opacity:1; transform:translateY(0); }
}
@keyframes shake {
  0%,100% { transform: translateX(0); }
  20% { transform: translateX(-6px); }
  40% { transform: translateX(6px); }
  60% { transform: translateX(-4px); }
  80% { transform: translateX(4px); }
}
@keyframes particleFly {
  0%   { transform: translate(0,0) scale(1); opacity:1; }
  100% { transform: translate(var(--px),var(--py)) scale(0); opacity:0; }
}
`;
