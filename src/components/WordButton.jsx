import React, { useRef, useEffect } from 'react';

export default function WordButton({ word, isSelected, solvedColor, position, onClick, shake: doShake, snapAnim }) {
  const ref = useRef(null);
  useEffect(() => {
    if (doShake && ref.current) {
      ref.current.style.animation = 'shake 0.4s ease';
      const t = setTimeout(() => { if (ref.current) ref.current.style.animation = ''; }, 420);
      return () => clearTimeout(t);
    }
  }, [doShake]);
  useEffect(() => {
    if (snapAnim && ref.current) {
      ref.current.style.animation = 'wordSnap 0.35s ease';
      const t = setTimeout(() => { if (ref.current) ref.current.style.animation = ''; }, 360);
      return () => clearTimeout(t);
    }
  }, [snapAnim]);

  if (solvedColor) return (
    <div ref={ref} style={{
      position:'absolute', left:`${position.x}%`, top:`${position.y}%`, transform:'translate(-50%,-50%)',
      padding:'5px 10px', borderRadius:20, background:solvedColor.muted,
      border:`1px solid ${solvedColor.hue}60`, color:solvedColor.text,
      fontSize:10, fontWeight:700, letterSpacing:'0.08em', whiteSpace:'nowrap',
      pointerEvents:'none', opacity:0.6, transition:'all 0.5s',
    }}>{word}</div>
  );

  return (
    <button ref={ref} onClick={onClick} style={{
      position:'absolute', left:`${position.x}%`, top:`${position.y}%`, transform:'translate(-50%,-50%)',
      padding:'6px 12px', borderRadius:22,
      background: isSelected ? 'rgba(99,102,241,0.3)' : 'rgba(255,255,255,0.05)',
      border: isSelected ? '1.5px solid rgba(99,102,241,0.8)' : '1.5px solid rgba(255,255,255,0.12)',
      color: isSelected ? '#c7d2fe' : '#cbd5e1',
      fontSize:11, fontWeight: isSelected ? 700 : 500, letterSpacing:'0.07em',
      cursor:'pointer', whiteSpace:'nowrap',
      boxShadow: isSelected ? '0 0 16px rgba(99,102,241,0.4)' : 'none',
      transition:'all 0.2s cubic-bezier(0.22,1,0.36,1)',
    }}
    onMouseEnter={e => { if (!isSelected) e.currentTarget.style.borderColor='rgba(255,255,255,0.3)'; }}
    onMouseLeave={e => { if (!isSelected) e.currentTarget.style.borderColor='rgba(255,255,255,0.12)'; }}
    >{word}</button>
  );
}
