/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCcw, Undo2, Music, Music2, Volume2, VolumeX, ExternalLink } from 'lucide-react';

// --- Constants & Types ---

type ColorKey = 'red' | 'blue' | 'green' | 'yellow' | 'purple' | 'orange' | 'pink' | 'teal' | 'brown' | 'indigo';

const COLOR_LIST: ColorKey[] = ['red', 'blue', 'green', 'yellow', 'purple', 'orange', 'pink', 'teal', 'brown', 'indigo'];
const MAX_LEVELS = 500;
const BOTTLE_CAPACITY = 4;

const COLOR_GRADIENTS: Record<ColorKey, string> = {
  red: 'linear-gradient(180deg, #ff8a8a 0%, #ff4d4d 50%, #d63031 100%)',
  blue: 'linear-gradient(180deg, #74b9ff 0%, #0984e3 50%, #0652dd 100%)',
  green: 'linear-gradient(180deg, #55efc4 0%, #00b894 50%, #009432 100%)',
  yellow: 'linear-gradient(180deg, #ffeaa7 0%, #fdcb6e 50%, #f1c40f 100%)',
  purple: 'linear-gradient(180deg, #a29bfe 0%, #6c5ce7 50%, #4834d4 100%)',
  orange: 'linear-gradient(180deg, #fab1a0 0%, #e17055 50%, #d35400 100%)',
  pink: 'linear-gradient(180deg, #fd79a8 0%, #e84393 50%, #c02739 100%)',
  teal: 'linear-gradient(180deg, #81ecec 0%, #00cec9 50%, #008080 100%)',
  brown: 'linear-gradient(180deg, #e5d5c5 0%, #8d6e63 50%, #5d4037 100%)',
  indigo: 'linear-gradient(180deg, #a29bfe 0%, #6c5ce7 50%, #30336b 100%)',
};

interface BottleProps {
  colors: ColorKey[];
  isSelected: boolean;
  onClick: () => void;
}

const Bottle: React.FC<BottleProps> = ({ colors, isSelected, onClick }) => {
  return (
    <motion.div 
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      animate={{ 
        y: isSelected ? -40 : 0,
        scale: isSelected ? 1.1 : 1,
        rotate: isSelected ? [0, -1, 1, 0] : 0
      }}
      transition={{
        rotate: isSelected ? { repeat: Infinity, duration: 2.5, ease: "easeInOut" } : { duration: 0.2 }
      }}
      className={`relative w-20 md:w-24 cursor-pointer group`}
    >
      {/* Bottle Rim (Lip) */}
      <div className="w-[45%] h-2 bg-white/40 backdrop-blur-md mx-auto rounded-full border border-white/50 relative z-20 shadow-sm" />
      
      {/* Bottle Neck */}
      <div className="w-[35%] h-8 bg-white/20 backdrop-blur-md mx-auto border-x-2 border-white/30 relative -top-[2px] z-10" />
      
      {/* Bottle Body */}
      <div className={`
        h-48 md:h-56 bg-white/10 backdrop-blur-lg rounded-b-[3.5rem] rounded-t-lg border-x-4 border-b-4 overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 relative
        ${isSelected ? 'border-yellow-400/80 shadow-[0_0_40px_rgba(250,204,21,0.5)]' : 'border-white/20'}
      `}>
        {/* Glass vertical reflection */}
        <div className="absolute top-0 left-3 w-1.5 h-full bg-white/15 blur-[2px] z-30" />
        <div className="absolute top-0 right-3 w-0.5 h-full bg-white/5 blur-[1px] z-30" />
        
        {/* Top shine */}
        <div className="absolute top-4 left-4 w-12 h-4 bg-white/10 rounded-full blur-md -rotate-12 z-30" />

        <div className="h-full flex flex-col-reverse">
          {/* Render layers */}
          {Array.from({ length: BOTTLE_CAPACITY }).map((_, i) => {
            const color = colors[i];
            const isTop = i === colors.length - 1;
            
            return (
              <motion.div 
                key={i}
                initial={false}
                animate={{ 
                  height: color ? '100%' : '0%',
                  background: color ? COLOR_GRADIENTS[color] : 'transparent',
                  opacity: color ? 1 : 0
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="flex-1 relative flex items-center justify-center border-t border-white/10"
              >
                {color && (
                  <div className="absolute inset-0 overflow-hidden">
                    {/* Bubbles effect - more subtle and varied */}
                    <motion.div 
                      animate={{ y: [-10, -100], opacity: [0, 0.6, 0] }}
                      transition={{ repeat: Infinity, duration: 2 + Math.random() * 2, delay: Math.random() * 2 }}
                      className="absolute bottom-0 left-[20%] w-1 h-1 bg-white/40 rounded-full blur-[0.5px]" 
                    />
                    <motion.div 
                      animate={{ y: [-10, -80], opacity: [0, 0.4, 0] }}
                      transition={{ repeat: Infinity, duration: 3 + Math.random() * 2, delay: Math.random() * 2 }}
                      className="absolute bottom-0 right-[30%] w-1.5 h-1.5 bg-white/30 rounded-full blur-[1px]" 
                    />
                  </div>
                )}
                
                {/* Surface highlight & wave effect */}
                {color && isTop && (
                   <motion.div 
                    animate={{ y: [0, -1, 0] }}
                    transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                    className="absolute top-0 left-0 right-0 h-1.5 bg-white/50 z-20 shadow-[0_0_10px_rgba(255,255,255,0.3)]" 
                   />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Selection Glow Ring */}
      <AnimatePresence>
        {isSelected && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1.15 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute -inset-6 border-2 border-yellow-400/20 rounded-[4rem] -z-10 blur-xl bg-yellow-400/5"
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

const PLANT_STAGES = ['🌱', '🌿', '🌸', '🌻', '🌟🌳', '👑🏆'];
const STAGE_NAMES = ['Seedling', 'Sprout', 'Blooming', 'Sunflower', 'Magic Tree', 'Grandmaster'];

// --- Audio Helper ---

class AudioSystem {
  private ctx: AudioContext | null = null;
  private musicInterval: number | null = null;
  public enabled: boolean = true;

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public playBeep(freq: number, duration: number, volume: number = 0.1) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(now + duration);
  }

  public sfxPour() { this.playBeep(620, 0.12, 0.05); }
  public sfxWin() { 
    this.playBeep(880, 0.2, 0.1); 
    setTimeout(() => this.playBeep(1200, 0.25, 0.1), 100);
  }
  public sfxClick() { this.playBeep(440, 0.05, 0.03); }

  public startMusic() {
    if (!this.enabled) return;
    if (this.musicInterval) clearInterval(this.musicInterval);
    
    this.musicInterval = window.setInterval(() => {
      if (!this.enabled) return;
      this.playBeep(523, 0.3, 0.02); // C
      setTimeout(() => { if(this.enabled) this.playBeep(659, 0.35, 0.02); }, 500);
      setTimeout(() => { if(this.enabled) this.playBeep(784, 0.4, 0.02); }, 1100);
    }, 2800);
  }

  public stopMusic() {
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }
}

const audio = new AudioSystem();

// --- Level Generation Logic ---

function generateLevel(levelIdx: number): ColorKey[][] {
  let numColors, extraEmpty, scrambleSteps;

  if (levelIdx < 80) {          // beginner
    numColors = 2 + Math.floor(levelIdx / 40);
    extraEmpty = 1;
    scrambleSteps = 40 + Math.floor(levelIdx / 8);
  } else if (levelIdx < 200) {  // intermediate
    numColors = 3 + Math.floor((levelIdx - 80) / 40);
    extraEmpty = 1 + Math.floor((levelIdx - 80) / 100);
    scrambleSteps = 60 + Math.floor(levelIdx / 6);
  } else if (levelIdx < 350) {  // advanced
    numColors = 4 + Math.floor((levelIdx - 200) / 50);
    extraEmpty = 2;
    scrambleSteps = 80 + Math.floor(levelIdx / 5);
  } else {                       // expert
    numColors = 6 + Math.floor((levelIdx - 350) / 50);
    extraEmpty = 3;
    scrambleSteps = 100 + Math.floor(levelIdx / 4);
  }

  // limits
  numColors = Math.min(Math.max(numColors, 2), 10);
  extraEmpty = Math.min(Math.max(extraEmpty, 1), 3);
  scrambleSteps = Math.min(scrambleSteps, 200);
  
  // Create solved state
  let bottles: ColorKey[][] = [];
  for (let i = 0; i < numColors; i++) {
    const color = COLOR_LIST[i % COLOR_LIST.length];
    bottles.push(Array(BOTTLE_CAPACITY).fill(color));
  }
  for (let i = 0; i < extraEmpty; i++) {
    bottles.push([]);
  }

  // Scramble
  for (let step = 0; step < scrambleSteps; step++) {
    let validMoves: [number, number][] = [];
    for (let i = 0; i < bottles.length; i++) {
      if (bottles[i].length === 0) continue;
      for (let j = 0; j < bottles.length; j++) {
        if (i === j) continue;
        if (bottles[j].length === BOTTLE_CAPACITY) continue;
        const srcTop = bottles[i][bottles[i].length - 1];
        if (bottles[j].length === 0 || bottles[j][bottles[j].length - 1] === srcTop) {
          validMoves.push([i, j]);
        }
      }
    }
    if (validMoves.length === 0) break;
    const [from, to] = validMoves[Math.floor(Math.random() * validMoves.length)];
    const color = bottles[from].pop()!;
    bottles[to].push(color);
  }

  return bottles;
}

// --- Main Component ---

export default function App() {
  const [currentLevel, setCurrentLevel] = useState(() => {
    const saved = localStorage.getItem('waterSortProgress');
    if (saved) {
      const data = JSON.parse(saved);
      return data.level || 0;
    }
    return 0;
  });
  const [bottles, setBottles] = useState<ColorKey[][]>([]);
  const [history, setHistory] = useState<ColorKey[][][]>([]);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [message, setMessage] = useState("💧 Tap a bottle → tap another to pour");
  const [isWin, setIsWin] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [isInitialized, setIsInitialized] = useState(false);

  const totalColors = new Set(bottles.flat()).size;
  const solvedCount = bottles.filter(b => b.length === BOTTLE_CAPACITY && b.every(c => c === b[0])).length;
  const progress = totalColors > 0 ? (solvedCount / totalColors) * 100 : 0;

  useEffect(() => {
    localStorage.setItem('waterSortProgress', JSON.stringify({ level: currentLevel }));
  }, [currentLevel]);

  const loadLevel = useCallback((idx: number) => {
    const data = generateLevel(idx);
    setBottles(data);
    setHistory([]);
    setSelectedIdx(null);
    setIsWin(false);
    setMessage(`Level ${idx + 1} started! Good luck`);
  }, []);

  useEffect(() => {
    loadLevel(currentLevel);
  }, [currentLevel, loadLevel]);

  const toggleMusic = () => {
    const newState = !musicEnabled;
    setMusicEnabled(newState);
    audio.enabled = newState;
    if (newState) {
      audio.startMusic();
    } else {
      audio.stopMusic();
    }
    audio.sfxClick();
  };

  const handleInteraction = () => {
    if (!isInitialized) {
      setIsInitialized(true);
      if (musicEnabled) audio.startMusic();
    }
  };

  const checkWin = (currentBottles: ColorKey[][]) => {
    let sorted = true;
    for (let bottle of currentBottles) {
      if (bottle.length === 0) continue;
      const first = bottle[0];
      if (bottle.length !== BOTTLE_CAPACITY || !bottle.every(c => c === first)) {
        sorted = false;
        break;
      }
    }

    if (sorted) {
      setIsWin(true);
      audio.sfxWin();
      if (currentLevel + 1 < MAX_LEVELS) {
        setMessage(`✨ Level ${currentLevel + 1} COMPLETE! Loading next... ✨`);
        setTimeout(() => {
          setCurrentLevel(prev => prev + 1);
        }, 2000);
      } else {
        setMessage("🏆 YOU BEAT ALL 500 LEVELS! 🏆");
      }
    }
  };

  const handlePour = (fromIdx: number, toIdx: number) => {
    if (fromIdx === toIdx) {
      setSelectedIdx(null);
      return;
    }

    const fromBottle = [...bottles[fromIdx]];
    const toBottle = [...bottles[toIdx]];

    if (fromBottle.length === 0) return;
    if (toBottle.length >= BOTTLE_CAPACITY) {
      setMessage("Target bottle is full!");
      setSelectedIdx(null);
      return;
    }

    const fromTopColor = fromBottle[fromBottle.length - 1];
    if (toBottle.length > 0) {
      const toTopColor = toBottle[toBottle.length - 1];
      if (fromTopColor !== toTopColor) {
        setMessage("Colors don't match!");
        setSelectedIdx(null);
        return;
      }
    }

    // Save history
    setHistory(prev => [...prev, bottles.map(b => [...b])].slice(-40));

    // Perform pour
    const newBottles = bottles.map((b, i) => {
      if (i === fromIdx) {
        const nb = [...b];
        nb.pop();
        return nb;
      }
      if (i === toIdx) {
        const nb = [...b];
        nb.push(fromTopColor);
        return nb;
      }
      return b;
    });

    setBottles(newBottles);
    setSelectedIdx(null);
    audio.sfxPour();
    checkWin(newBottles);
  };

  const handleBottleClick = (idx: number) => {
    handleInteraction();
    if (isWin) return;

    if (selectedIdx === null) {
      if (bottles[idx].length > 0) {
        setSelectedIdx(idx);
        setMessage(`Selected bottle ${idx + 1}`);
        audio.sfxClick();
      }
    } else {
      handlePour(selectedIdx, idx);
    }
  };

  const undo = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setBottles(prev);
    setHistory(prevH => prevH.slice(0, -1));
    setSelectedIdx(null);
    setIsWin(false);
    audio.sfxClick();
    setMessage("Undo successful");
  };

  const reset = () => {
    loadLevel(currentLevel);
    audio.sfxClick();
  };

  const nextLevel = () => {
    if (currentLevel + 1 < MAX_LEVELS) {
      setCurrentLevel(prev => prev + 1);
    }
  };

  const stageIdx = Math.min(Math.floor(currentLevel / 80), PLANT_STAGES.length - 1);

  return (
    <div 
      className="min-h-screen bg-[radial-gradient(circle_at_20%_30%,_#155a7a_0%,_#0a2f44_100%)] flex items-center justify-center p-4 font-sans text-white overflow-x-hidden"
      onClick={handleInteraction}
    >
      <div className="w-full max-w-5xl bg-white/20 backdrop-blur-xl rounded-[4.5rem] p-8 md:p-12 shadow-[0_25px_40px_rgba(0,0,0,0.4),_inset_0_1px_1px_rgba(255,255,255,0.2)] border border-white/30 relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        
        {/* Top Bar */}
        <div className="bg-white/5 backdrop-blur-xl rounded-[3.5rem] p-3 mb-10 flex items-center justify-between gap-4 flex-wrap border border-white/10 shadow-2xl">
          <div className="flex items-center gap-4 bg-white/80 backdrop-blur-md px-6 py-2 rounded-[2.5rem] text-[#1a4d2e] shadow-xl border border-white/50">
            <motion.div 
              key={stageIdx}
              initial={{ scale: 0.5, rotate: -20, filter: 'blur(10px)' }}
              animate={{ scale: 1, rotate: 0, filter: 'blur(0px)' }}
              className="text-4xl md:text-5xl drop-shadow-lg"
            >
              {PLANT_STAGES[stageIdx]}
            </motion.div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.25em] font-black opacity-40">Evolution</span>
              <span className="text-xl font-black leading-tight tracking-tight drop-shadow-sm">{STAGE_NAMES[stageIdx]}</span>
            </div>
          </div>
          
          <div className="relative group overflow-hidden bg-linear-to-br from-[#f7b42c] via-[#fcb045] to-[#f7b42c] px-10 py-4 rounded-[2.5rem] text-[#2c2a1f] font-black text-xl md:text-2xl shadow-[0_10px_20px_rgba(247,180,44,0.3)] border-b-4 border-[#d48c00]">
            <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
            Level {currentLevel + 1}
          </div>

          <button 
            onClick={(e) => { e.stopPropagation(); toggleMusic(); }}
            className="bg-white/10 hover:bg-white/20 p-5 rounded-[2.5rem] text-white backdrop-blur-md border border-white/20 shadow-lg active:scale-95 transition-all"
          >
            {musicEnabled ? <Music size={26} className="drop-shadow-md" /> : <VolumeX size={26} className="drop-shadow-md" />}
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-3 bg-black/20 rounded-full mb-12 overflow-hidden border border-white/5 shadow-inner">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-linear-to-r from-teal-400 to-blue-500 shadow-[0_0_15px_rgba(45,212,191,0.5)]"
          />
        </div>

        {/* Bottles Grid */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 my-10">
          {bottles.map((bottle, idx) => (
            <Bottle 
              key={idx}
              colors={bottle}
              isSelected={selectedIdx === idx}
              onClick={() => handleBottleClick(idx)}
            />
          ))}
        </div>

        {/* Controls */}
        <div className="flex flex-col items-center gap-10">
          <div className="flex gap-8">
            <button 
              onClick={(e) => { e.stopPropagation(); undo(); }}
              disabled={history.length === 0 || isWin}
              className="flex items-center gap-3 bg-white/10 hover:bg-white/20 disabled:opacity-20 disabled:cursor-not-allowed px-12 py-5 rounded-[2.5rem] font-black text-lg backdrop-blur-md border border-white/20 shadow-xl transition-all active:scale-95 group"
            >
              <Undo2 size={24} className="group-hover:-rotate-45 transition-transform" /> Undo
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); reset(); }}
              className="flex items-center gap-3 bg-white/10 hover:bg-white/20 px-12 py-5 rounded-[2.5rem] font-black text-lg backdrop-blur-md border border-white/20 shadow-xl transition-all active:scale-95 group"
            >
              <RotateCcw size={24} className="group-hover:rotate-180 transition-transform duration-500" /> Reset
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div 
              key={message}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              className="bg-white/90 backdrop-blur-md text-[#1a4d2e] px-14 py-5 rounded-[4rem] font-black text-center shadow-2xl border-2 border-white/50 max-w-2xl tracking-tight text-lg"
            >
              {message}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-[#f0e6c5] text-sm flex flex-col gap-3">
          <p>🎮 Created by <a href="https://www.youtube.com/@MrBHGaming" target="_blank" rel="noreferrer" className="text-[#ffdd99] font-bold hover:underline inline-flex items-center gap-1">Mr BH Gaming <ExternalLink size={12} /></a></p>
          <div className="flex items-center justify-center gap-4 text-[10px] uppercase tracking-[0.3em] font-bold opacity-80">
            <span>500 Levels</span>
            <span className="w-1 h-1 bg-white/20 rounded-full" />
            <span>Music & SFX</span>
            <span className="w-1 h-1 bg-white/20 rounded-full" />
            <span>Procedural</span>
          </div>
        </div>

        {/* Win Overlay */}
        <AnimatePresence>
          {isWin && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-6"
            >
              <motion.div 
                initial={{ scale: 0.8, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                className="bg-white/95 rounded-[4rem] p-12 text-center shadow-[0_30px_60px_rgba(0,0,0,0.5)] border-4 border-yellow-400 max-w-md w-full"
              >
                <div className="text-7xl mb-6">🏆</div>
                <h2 className="text-4xl font-black text-[#1a4d2e] mb-2">Level {currentLevel + 1}</h2>
                <p className="text-xl font-bold text-[#2c6e2f] mb-8 uppercase tracking-widest">Completed!</p>
                
                <div className="flex flex-col gap-4">
                  <button 
                    onClick={nextLevel}
                    className="w-full bg-linear-to-r from-[#f7b42c] to-[#fcb045] text-[#2c2a1f] font-black py-5 rounded-[2.5rem] text-2xl shadow-lg hover:scale-105 transition-transform active:scale-95"
                  >
                    Next Level
                  </button>
                  <button 
                    onClick={() => setIsWin(false)}
                    className="w-full bg-gray-200 text-gray-600 font-bold py-4 rounded-[2.5rem] text-lg hover:bg-gray-300 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
              
              {/* Confetti-like particles */}
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ 
                    x: Math.random() * window.innerWidth - window.innerWidth / 2,
                    y: window.innerHeight / 2,
                    rotate: 0,
                    scale: 0
                  }}
                  animate={{ 
                    y: -window.innerHeight,
                    rotate: 360,
                    scale: [0, 1, 0]
                  }}
                  transition={{ 
                    duration: 2 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2
                  }}
                  className="absolute w-4 h-4 rounded-sm pointer-events-none"
                  style={{ 
                    backgroundColor: ['#ff6b6b', '#54a0ff', '#1dd1a1', '#feca57', '#a29bfe'][Math.floor(Math.random() * 5)]
                  }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
