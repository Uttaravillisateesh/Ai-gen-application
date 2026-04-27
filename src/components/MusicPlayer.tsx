import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, ListMusic, Volume2 } from 'lucide-react';
import { DUMMY_TRACKS } from '../constants';

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            handleNext();
            return 0;
          }
          return prev + (100 / currentTrack.duration);
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTrack]);

  const handleNext = () => {
    setCurrentTrackIndex(prev => (prev + 1) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex(prev => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full max-w-[400px] bg-black pixel-border border-white p-6 shadow-[8px_8px_0px_#ff00ff] relative overflow-hidden">
      <div className="absolute inset-0 crt-scanlines opacity-10 pointer-events-none" />
      
      <div className="flex gap-4 items-center mb-6 relative z-10">
        <div className="relative group">
          <motion.div 
            key={currentTrack.id}
            initial={{ filter: 'blur(10px)', opacity: 0 }}
            animate={{ filter: 'blur(0px)', opacity: 1 }}
            className="w-20 h-20 pixel-border border-[#ff00ff] overflow-hidden bg-zinc-900"
          >
            <img src={currentTrack.albumArt} alt={currentTrack.title} className="w-full h-full object-cover grayscale contrast-200" />
          </motion.div>
          {isPlaying && (
            <div className="absolute inset-0 bg-[#00ffff]/20 animate-pulse" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <motion.h3 
            key={currentTrack.title}
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="text-[#00ffff] font-black text-lg truncate tracking-tight uppercase glitch-text"
            data-text={currentTrack.title}
          >
            {currentTrack.title}
          </motion.h3>
          <motion.p 
            key={currentTrack.artist}
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-[#ff00ff] font-mono text-xs uppercase tracking-widest font-bold"
          >
            [{currentTrack.artist}]
          </motion.p>
        </div>
      </div>

      <div className="space-y-2 mb-6 relative z-10">
        <div className="relative h-4 w-full bg-zinc-900 border-2 border-white overflow-hidden">
          <motion.div 
            className="absolute left-0 top-0 h-full bg-[#00ffff] shadow-[0_0_10px_#00ffff]"
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
          />
        </div>
        <div className="flex justify-between font-mono text-[10px] text-[#00ffff] font-bold uppercase tracking-[0.2em]">
          <span>{formatTime((progress / 100) * currentTrack.duration)}</span>
          <span>{formatTime(currentTrack.duration)}</span>
        </div>
      </div>

      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-6">
          <button onClick={handlePrev} className="text-[#ff00ff] hover:text-white transition-colors">
            <SkipBack size={24} fill="currentColor" />
          </button>
          
          <motion.button 
            whileHover={{ scale: 1.1, skew: "-10deg" }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-16 h-16 bg-[#00ffff] text-black flex items-center justify-center shadow-[4px_4px_0px_#ff00ff] hover:bg-white transition-all"
          >
            {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="translate-x-0.5" />}
          </motion.button>

          <button onClick={handleNext} className="text-[#ff00ff] hover:text-white transition-colors">
            <SkipForward size={24} fill="currentColor" />
          </button>
        </div>
      </div>

      {/* Visualizer bars */}
      <div className="flex items-end justify-between gap-1 mt-8 h-12 opacity-80 border-t-2 border-dashed border-zinc-800 pt-2">
        {Array.from({ length: 24 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              height: isPlaying ? [10, 48, 12, 36, 8] : 4,
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 0.2 + Math.random() * 0.3,
              delay: i * 0.05
            }}
            className={`w-2 ${i % 2 === 0 ? 'bg-[#00ffff]' : 'bg-[#ff00ff]'}`}
          />
        ))}
      </div>
    </div>
  );
};
