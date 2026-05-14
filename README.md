# PRISM — Word Refraction Game

A daily word game where a hidden **core word** has three completely different meanings. Sort 12 surrounding words into 3 "lenses" of 4 to reveal it.

## How to Play

1. 12 words orbit a central glowing orb
2. Select 4 words you think share a hidden lens
3. Submit — the lens locks in with a color if correct
4. Reveal all 3 lenses to uncover the core word
5. Your **Clarity** meter starts at 100% — mistakes cost clarity

## Scoring

| Clarity | Grade |
|---------|-------|
| 100% | Perfect |
| 75%+ | Sharp |
| 50%+ | Clear |
| 25%+ | Hazy |
| 0%+ | Clouded |

## Setup

```bash
npm install
npm run dev
```

For AI-generated puzzles, add your Anthropic API key:
```bash
cp .env.example .env
# Edit .env with your key
```

## Project Structure

```
src/
  App.jsx              # Main game component
  constants.js         # Lens colors & CSS keyframes
  data/
    puzzles.js         # 6 hand-crafted starter puzzles
  utils/
    radial.js          # Trigonometric orbit layout
    generatePuzzle.js  # Anthropic API puzzle generation
  components/
    ClarityMeter.jsx   # 20-segment clarity bar
    CoreOrb.jsx        # Central animated orb + reveal
    WordButton.jsx     # Radial word buttons
    LensSlot.jsx       # Lens collection slots
    Particles.jsx      # Burst particles on correct guess
    ScoreScreen.jsx    # End-of-game results
```

## Starter Puzzles

| Core | Lenses |
|------|--------|
| STAR | Sky · Fame · Symbols |
| CROWN | Royalty · Dentistry · Achievement |
| FIRE | Combustion · Dismissal · Launch |
| BANK | Finance · Riverside · Storage |
| SPRING | Season · Mechanism · Water source |
| LIGHT | Illumination · Weight · Pale shades |
