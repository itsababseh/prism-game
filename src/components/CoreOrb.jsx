import React from 'react';
import { LENS } from '../constants';

export default function CoreOrb({ core, phase, solvedIndexes }) {
  const isRevealing = phase === 'revealing';
  const isRevealed  = phase === 'revealed' || phase === 'score';
  const orbGlow = solvedIndexes.length === 0 ? 'rgba(100,120,200,0.3)'
    : solvedIndexes.length === 1 ? LENS[solvedIndexes[0]].glow
    : solvedIndexes.length === 2 ? LENS[solvedIndexes[1]].glow
    : '#ffffff50';

  return (
    <div style={{
      position:'absolute', left:'50%', top:'50%', transform:'translate(-50%,-50%)',
      width: isRevealed ? 110 : 80, height: isRevealed ? 110 : 80,
      borderRadius:'50%',
      background: isRevealed
        ? 'radial-gradient(circle at 40% 35%, #ffffff, #c7d2fe, #818cf8)'
        : 'radial-gradient(circle at 40% 35%, #3730a3, #1e1b4b, #0f0e1a)',
      boxShadow: `0 0 30px ${orbGlow}, 0 0 60px ${orbGlow}, inset 0 0 20px rgba(0,0,0,0.4)`,
      display:'flex', alignItems:'center', justifyContent:'center',
      animation: isRevealing ? 'orbReveal 1.2s cubic-bezier(0.22,1,0.36,1) forwards'
               : isRevealed  ? 'none' : 'orbPulse 3s ease-in-out infinite',
      transition:'width 0.6s, height 0.6s, background 0.8s, box-shadow 0.6s',
      zIndex:10,
    }}>
      {isRevealed ? (
        <div style={{ display:'flex', gap:2 }}>
          {core.split('').map((ch, i) => (
            <span key={i} style={{
              display:'inline-block', fontSize:18, fontWeight:900, color:'#1e1b4b',
              letterSpacing:'0.05em',
              animation:`letterDrop 0.5s cubic-bezier(0.22,1,0.36,1) ${i*0.08}s both`,
            }}>{ch}</span>
          ))}
        </div>
      ) : (
        <div style={{ width:28, height:28, borderRadius:'50%', background:'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.4), transparent)', filter:'blur(2px)' }} />
      )}
    </div>
  );
}
