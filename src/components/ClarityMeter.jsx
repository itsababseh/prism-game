import React from 'react';

export default function ClarityMeter({ value }) {
  const segments = 20;
  const filled = Math.round((value / 100) * segments);
  const color = value > 60 ? '#06b6d4' : value > 30 ? '#f59e0b' : '#ef4444';
  return (
    <div style={{ display:'flex', alignItems:'center', gap:8 }}>
      <span style={{ fontSize:11, letterSpacing:'0.12em', color:'#64748b', textTransform:'uppercase' }}>Clarity</span>
      <div style={{ display:'flex', gap:2 }}>
        {Array.from({ length: segments }, (_, i) => (
          <div key={i} style={{
            width:10, height:16, borderRadius:2,
            background: i < filled ? color : 'rgba(255,255,255,0.08)',
            transition:'background 0.4s ease',
            boxShadow: i < filled ? `0 0 6px ${color}80` : 'none',
          }} />
        ))}
      </div>
      <span style={{ fontSize:13, fontWeight:700, color, minWidth:36, textAlign:'right', transition:'color 0.4s' }}>{value}%</span>
    </div>
  );
}
