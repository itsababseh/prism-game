import React, { useRef } from 'react';
import { LENS } from '../constants';

export default function Particles({ active, originX, originY }) {
  const particles = useRef([]);
  if (active && particles.current.length === 0) {
    particles.current = Array.from({ length: 16 }, (_, i) => ({
      id: i, angle: (360/16)*i, dist: 60 + Math.random()*60,
      size: 3 + Math.random()*4, color: LENS[i % 3].hue,
    }));
  }
  if (!active) { particles.current = []; return null; }
  return (
    <div style={{ position:'absolute', left:0, top:0, width:'100%', height:'100%', pointerEvents:'none', zIndex:20 }}>
      {particles.current.map(p => {
        const rad = p.angle * Math.PI / 180;
        return (
          <div key={p.id} style={{
            position:'absolute', left:`${originX}%`, top:`${originY}%`,
            width:p.size, height:p.size, borderRadius:'50%',
            background:p.color, boxShadow:`0 0 6px ${p.color}`,
            '--px':`${Math.cos(rad)*p.dist}px`, '--py':`${Math.sin(rad)*p.dist}px`,
            animation:'particleFly 0.8s cubic-bezier(0.22,1,0.36,1) both',
            transform:'translate(-50%,-50%)',
          }} />
        );
      })}
    </div>
  );
}
