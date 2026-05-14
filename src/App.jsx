import React, { useState, useEffect, useRef } from 'react';
import { LENS, KEYFRAMES } from './constants';
import { STARTER_PUZZLES } from './data/puzzles';
import { radialPos } from './utils/radial';
import { generatePuzzle } from './utils/generatePuzzle';
import ClarityMeter from './components/ClarityMeter';
import CoreOrb from './components/CoreOrb';
import WordButton from './components/WordButton';
import LensSlot from './components/LensSlot';
import Particles from './components/Particles';
import ScoreScreen from './components/ScoreScreen';

export default function PRISM() {
  const [puzzleIndex, setPuzzleIndex] = useState(0);
  const [puzzle, setPuzzle]           = useState(STARTER_PUZZLES[0]);
  const [selected, setSelected]       = useState([]);
  const [solved, setSolved]           = useState([]);
  const [clarity, setClarity]         = useState(100);
  const [phase, setPhase]             = useState('playing');
  const [feedback, setFeedback]       = useState(null);
  const [shakeWords, setShakeWords]   = useState([]);
  const [snapWords, setSnapWords]     = useState([]);
  const [particles, setParticles]     = useState(false);
  const [generating, setGenerating]   = useState(false);
  const [genError, setGenError]       = useState(null);
  const revealTimer = useRef(null);

  const allWords = puzzle.lenses.flatMap(l => l.words);
  const solvedWordMap = {};
  solved.forEach(s => s.words.forEach(w => { solvedWordMap[w] = s.lensIndex; }));
  const solvedLensIndexes = solved.map(s => s.lensIndex);
  const positions = allWords.map((_, i) => radialPos(i, 12, 34));

  function resetGame(p) {
    setPuzzle(p); setSelected([]); setSolved([]); setClarity(100);
    setPhase('playing'); setFeedback(null); setShakeWords([]);
    setSnapWords([]); setParticles(false); clearTimeout(revealTimer.current);
  }

  function toggleWord(word) {
    if (phase !== 'playing' || solvedWordMap[word] !== undefined) return;
    setSelected(prev => prev.includes(word) ? prev.filter(w => w !== word) : prev.length < 4 ? [...prev, word] : prev);
  }

  function showFeedback(text, type, duration = 2000) {
    setFeedback({ text, type });
    setTimeout(() => setFeedback(null), duration);
  }

  function submitGroup() {
    if (selected.length !== 4 || phase !== 'playing') return;
    let matched = null, almostIndex = null;
    for (let li = 0; li < puzzle.lenses.length; li++) {
      if (solved.some(s => s.lensIndex === li)) continue;
      const overlap = selected.filter(w => puzzle.lenses[li].words.includes(w)).length;
      if (overlap === 4) { matched = li; break; }
      if (overlap === 3) almostIndex = li;
    }
    if (matched !== null) {
      const newSolved = [...solved, { lensIndex: matched, words: [...selected], theme: puzzle.lenses[matched].theme }];
      setSnapWords([...selected]);
      setTimeout(() => setSnapWords([]), 400);
      setSolved(newSolved);
      setSelected([]);
      showFeedback(newSolved.length === 3 ? 'All three lenses — brilliant.' : 'Lens locked in.', 'success', 1800);
      setParticles(true);
      setTimeout(() => setParticles(false), 900);
      if (newSolved.length === 3) {
        setTimeout(() => {
          setPhase('revealing');
          revealTimer.current = setTimeout(() => {
            setPhase('revealed');
            setTimeout(() => setPhase('score'), 3000);
          }, 1400);
        }, 800);
      }
    } else if (almostIndex !== null) {
      setClarity(c => Math.max(0, c - 10));
      setShakeWords([...selected]);
      setTimeout(() => setShakeWords([]), 450);
      showFeedback('One word is in the wrong lens.', 'almost');
    } else {
      setClarity(c => Math.max(0, c - 25));
      setShakeWords([...selected]);
      setTimeout(() => setShakeWords([]), 450);
      showFeedback("These don't share a lens.", 'miss');
      setSelected([]);
    }
  }

  async function handleGenerate() {
    setGenerating(true); setGenError(null);
    try {
      resetGame(await generatePuzzle());
    } catch {
      setGenError('Generation failed — playing a classic instead.');
      resetGame(STARTER_PUZZLES[Math.floor(Math.random() * STARTER_PUZZLES.length)]);
    } finally { setGenerating(false); }
  }

  function handleNext() {
    const next = (puzzleIndex + 1) % STARTER_PUZZLES.length;
    setPuzzleIndex(next); resetGame(STARTER_PUZZLES[next]);
  }

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Enter') submitGroup();
      if (e.key === 'Escape') setSelected([]);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected, phase, puzzle, solved]);

  const canSubmit = selected.length === 4 && phase === 'playing';

  return (
    <>
      <style>{KEYFRAMES}</style>
      <div style={{ minHeight:'100vh', background:'#020414', display:'flex', flexDirection:'column', alignItems:'center', fontFamily:'"Inter",system-ui,sans-serif', padding:'16px 12px 32px', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'fixed', inset:0, pointerEvents:'none', zIndex:0, background:'radial-gradient(ellipse 80% 50% at 50% 20%, rgba(99,102,241,0.07) 0%, transparent 70%)' }} />

        {/* Header */}
        <div style={{ width:'100%', maxWidth:640, display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:16, position:'relative', zIndex:5 }}>
          <div>
            <div style={{ fontSize:20, fontWeight:900, letterSpacing:'0.18em', background:'linear-gradient(135deg, #c7d2fe 0%, #a5b4fc 50%, #818cf8 100%)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>PRISM</div>
            <div style={{ fontSize:9, letterSpacing:'0.2em', color:'#334155', textTransform:'uppercase', marginTop:-1 }}>Word Refraction Game</div>
          </div>
          <ClarityMeter value={clarity} />
        </div>

        {phase === 'playing' && (
          <div style={{ fontSize:11, color:'#475569', letterSpacing:'0.08em', marginBottom:8, textAlign:'center', position:'relative', zIndex:5 }}>
            Group 4 words that share a hidden lens · Select 4 then submit
          </div>
        )}

        {/* Feedback toast */}
        {feedback && (
          <div style={{
            position:'fixed', top:80, left:'50%', transform:'translateX(-50%)', zIndex:100,
            padding:'8px 20px', borderRadius:20,
            background: feedback.type==='success' ? 'rgba(6,182,212,0.15)' : feedback.type==='almost' ? 'rgba(245,158,11,0.15)' : 'rgba(239,68,68,0.15)',
            border:`1px solid ${feedback.type==='success'?'rgba(6,182,212,0.4)':feedback.type==='almost'?'rgba(245,158,11,0.4)':'rgba(239,68,68,0.4)'}`,
            color: feedback.type==='success'?'#67e8f9':feedback.type==='almost'?'#fde68a':'#fca5a5',
            fontSize:12, fontWeight:600, letterSpacing:'0.06em',
            animation:'fadeIn 0.3s ease both', whiteSpace:'nowrap',
          }}>{feedback.text}</div>
        )}

        {/* Radial arena */}
        <div style={{ position:'relative', width:'min(95vw, 560px)', paddingTop:'min(95vw, 560px)', marginBottom:16, zIndex:5 }}>
          <div style={{ position:'absolute', inset:0 }}>
            <div style={{ position:'absolute', left:'50%', top:'50%', transform:'translate(-50%,-50%)', width:'68%', height:'68%', borderRadius:'50%', border:'1px solid rgba(99,102,241,0.12)', boxShadow:'0 0 40px rgba(99,102,241,0.05)' }} />
            {allWords.map((word, i) => (
              <WordButton key={word} word={word} isSelected={selected.includes(word)}
                solvedColor={solvedWordMap[word] !== undefined ? LENS[solvedWordMap[word]] : null}
                position={positions[i]} onClick={() => toggleWord(word)}
                shake={shakeWords.includes(word)} snapAnim={snapWords.includes(word)} />
            ))}
            <CoreOrb core={puzzle.core} phase={phase} solvedIndexes={solvedLensIndexes} />
            <Particles active={particles} originX={50} originY={50} />
          </div>
        </div>

        {/* Lens slots */}
        <div style={{ width:'100%', maxWidth:580, display:'flex', gap:8, marginBottom:16, position:'relative', zIndex:5 }}>
          {puzzle.lenses.map((lens, i) => {
            const s = solved.find(sl => sl.lensIndex === i);
            return <LensSlot key={i} lensIndex={i} theme={s ? lens.theme : ''} words={s ? s.words : []} color={LENS[i]} isSolved={!!s} isActive={selected.length > 0} />;
          })}
        </div>

        {/* Controls */}
        <div style={{ display:'flex', gap:10, alignItems:'center', position:'relative', zIndex:5 }}>
          <button onClick={() => setSelected([])} disabled={!selected.length} style={{ padding:'9px 18px', borderRadius:20, background:'transparent', border:`1.5px solid ${selected.length?'rgba(255,255,255,0.2)':'rgba(255,255,255,0.07)'}`, color:selected.length?'#94a3b8':'#334155', fontSize:11, letterSpacing:'0.06em', cursor:selected.length?'pointer':'default', transition:'all 0.2s' }}>Clear</button>
          <button onClick={submitGroup} disabled={!canSubmit} style={{ padding:'9px 28px', borderRadius:20, background:canSubmit?'linear-gradient(135deg, #6366f1, #8b5cf6)':'rgba(255,255,255,0.05)', border:canSubmit?'none':'1.5px solid rgba(255,255,255,0.07)', color:canSubmit?'#fff':'#334155', fontSize:11, fontWeight:700, letterSpacing:'0.08em', cursor:canSubmit?'pointer':'default', boxShadow:canSubmit?'0 0 20px rgba(99,102,241,0.5)':'none', transition:'all 0.3s cubic-bezier(0.22,1,0.36,1)', transform:canSubmit?'scale(1)':'scale(0.97)' }}>
            {selected.length === 4 ? 'Submit Lens →' : `Select ${4 - selected.length} more`}
          </button>
          <button onClick={handleGenerate} disabled={generating || phase !== 'playing'} style={{ padding:'9px 16px', borderRadius:20, background:'transparent', border:'1.5px solid rgba(99,102,241,0.25)', color:generating?'#475569':'#818cf8', fontSize:11, letterSpacing:'0.06em', cursor:generating?'default':'pointer', transition:'all 0.2s' }}>{generating ? 'Generating…' : '✦ New'}</button>
        </div>
        {genError && <div style={{ marginTop:8, fontSize:11, color:'#64748b', animation:'fadeIn 0.3s ease' }}>{genError}</div>}

        {phase === 'score' && <ScoreScreen puzzle={puzzle} clarity={clarity} onNext={handleNext} onRetry={() => resetGame(puzzle)} />}
      </div>
    </>
  );
}
