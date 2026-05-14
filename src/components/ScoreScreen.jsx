import React from 'react';
import { LENS } from '../constants';

export default function ScoreScreen({ puzzle, clarity, onNext, onRetry }) {
  const grade = clarity >= 100 ? 'Perfect' : clarity >= 75 ? 'Sharp' : clarity >= 50 ? 'Clear' : clarity >= 25 ? 'Hazy' : 'Clouded';
  const gradeColor = clarity >= 100 ? '#06b6d4' : clarity >= 75 ? '#22c55e' : clarity >= 50 ? '#f59e0b' : clarity >= 25 ? '#f97316' : '#ef4444';
  return (
    <div style={{
      position:'absolute', inset:0, zIndex:50, background:'rgba(2,4,20,0.97)',
      display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
      gap:24, padding:32, animation:'fadeIn 0.6s ease both',
    }}>
      <div style={{ fontSize:11, letterSpacing:'0.2em', color:'#475569', textTransform:'uppercase' }}>{puzzle.flavor}</div>
      <div style={{ textAlign:'center' }}>
        <div style={{ fontSize:60, fontWeight:900, letterSpacing:'0.04em',
          background:'linear-gradient(135deg, #c7d2fe, #818cf8, #6366f1)',
          WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', lineHeight:1,
        }}>{puzzle.core}</div>
        <div style={{ fontSize:11, color:'#64748b', marginTop:4, letterSpacing:'0.1em' }}>was the core word</div>
      </div>
      <div style={{ textAlign:'center' }}>
        <div style={{ fontSize:36, fontWeight:800, color:gradeColor, textShadow:`0 0 20px ${gradeColor}80` }}>{grade}</div>
        <div style={{ fontSize:13, color:'#64748b', marginTop:2 }}>{clarity}% clarity remaining</div>
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:8, width:'100%', maxWidth:320 }}>
        {puzzle.lenses.map((lens, i) => (
          <div key={i} style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 14px', borderRadius:10, background:LENS[i].muted, border:`1px solid ${LENS[i].hue}40` }}>
            <div style={{ width:8, height:8, borderRadius:'50%', background:LENS[i].hue, boxShadow:`0 0 8px ${LENS[i].glow}`, flexShrink:0 }} />
            <div>
              <div style={{ fontSize:10, fontWeight:700, color:LENS[i].text, letterSpacing:'0.08em' }}>{lens.theme}</div>
              <div style={{ fontSize:10, color:'#64748b' }}>{lens.words.join(' · ')}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display:'flex', gap:12 }}>
        <button onClick={onRetry} style={{ padding:'10px 20px', borderRadius:22, background:'transparent', border:'1.5px solid rgba(255,255,255,0.15)', color:'#94a3b8', fontSize:12, cursor:'pointer', letterSpacing:'0.06em' }}>Try Again</button>
        <button onClick={onNext} style={{ padding:'10px 24px', borderRadius:22, background:'linear-gradient(135deg, #6366f1, #8b5cf6)', border:'none', color:'#fff', fontSize:12, fontWeight:700, cursor:'pointer', letterSpacing:'0.06em', boxShadow:'0 0 20px rgba(99,102,241,0.5)' }}>Next Puzzle →</button>
      </div>
    </div>
  );
}
