import React from 'react';

export default function LensSlot({ lensIndex, theme, words, color, isSolved, isActive }) {
  const borderCol = isSolved ? color.hue : isActive ? color.hue+'60' : 'rgba(255,255,255,0.1)';
  const bg        = isSolved ? color.muted : isActive ? color.muted+'60' : 'rgba(255,255,255,0.03)';
  return (
    <div style={{
      flex:1, minWidth:0, borderRadius:12, border:`1.5px solid ${borderCol}`,
      background:bg, padding:'10px 12px',
      boxShadow: isSolved ? `0 0 20px ${color.glow}` : 'none',
      transition:'all 0.5s cubic-bezier(0.22,1,0.36,1)',
      '--lens-glow': color.glow,
      animation: isSolved ? 'lensIgnite 0.8s ease forwards' : 'none',
    }}>
      <div style={{ fontSize:9, letterSpacing:'0.12em', textTransform:'uppercase', color: isSolved ? color.text : '#475569', marginBottom:6 }}>
        {isSolved ? theme : `Lens ${lensIndex + 1}`}
      </div>
      <div style={{ display:'flex', flexWrap:'wrap', gap:4, minHeight:24 }}>
        {words.map(w => (
          <span key={w} style={{
            fontSize:10, fontWeight:700, letterSpacing:'0.07em',
            padding:'2px 8px', borderRadius:12,
            background: isSolved ? color.hue+'30' : 'transparent',
            color: isSolved ? color.text : 'transparent',
            border:`1px solid ${isSolved ? color.hue+'50' : 'transparent'}`,
            animation: isSolved ? 'fadeIn 0.3s ease both' : 'none',
          }}>{w}</span>
        ))}
      </div>
    </div>
  );
}
