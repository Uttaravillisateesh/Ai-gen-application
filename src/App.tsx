import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-black relative flex flex-col items-center overflow-hidden cursor-crosshair">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 crt-scanlines opacity-20 z-50" />
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-screen" />
        <div className="absolute top-1/4 left-1/4 w-1/2 h-px bg-[#00ffff] opacity-20 animate-[screen-tear_0.1s_infinite]" />
        <div className="absolute bottom-1/3 right-1/4 w-1/3 h-px bg-[#ff00ff] opacity-20 animate-[screen-tear_0.05s_infinite]" />
      </div>

      {/* Header */}
      <header className="w-full max-w-7xl px-8 py-4 flex justify-between items-center z-10 border-b-4 border-white bg-black">
        <div className="flex items-center gap-6">
          <div className="text-4xl font-black bg-white text-black px-2 skew-x-[-12deg]">
             N.R_
          </div>
          <div className="flex flex-col">
            <h1 className="text-2xl font-black tracking-tighter uppercase leading-none glitch-text" data-text="NEON_RHYTHM">NEON_RHYTHM</h1>
            <span className="text-[10px] font-mono font-bold tracking-[0.5em] text-[#ff00ff] uppercase">SYSTEM_LINK: ACTIVE</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-12 font-mono text-[10px] font-bold tracking-[0.2em] text-[#00ffff] uppercase">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#00ffff] animate-ping" />
            CORE: STABLE
          </div>
          <div className="bg-white text-black px-2 py-1">UNAUTHORIZED_ACCESS_DETECTED</div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl px-4 py-12 flex flex-col lg:flex-row items-center justify-between gap-16 z-10">
        {/* Snake Game Section */}
        <motion.section 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 flex flex-col items-center relative"
        >
          <div className="absolute -inset-4 bg-white/5 border border-white opacity-20 rotate-1 shadow-[10px_10px_0_#00ffff]" />
          <div className="bg-black relative z-10">
            <SnakeGame />
          </div>
        </motion.section>

        {/* Music Player Section */}
        <motion.section 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full lg:w-auto flex flex-col items-center gap-12"
        >
          <MusicPlayer />
          
          <div className="w-full bg-black pixel-border border-white p-6 shadow-[-8px_8px_0px_#00ffff]">
            <h4 className="text-[#ff00ff] font-mono text-[10px] uppercase font-bold tracking-[0.4em] mb-6 border-b border-dashed border-zinc-800 pb-2">UPCOMING_SIGNAL_PACKETS</h4>
            <div className="space-y-6">
              {[1, 2].map((i) => (
                <div key={i} className="flex items-center gap-4 group cursor-wait">
                  <div className="w-12 h-12 border-2 border-dashed border-zinc-800 flex items-center justify-center text-[#ff00ff]/40 text-xl font-black">?</div>
                  <div className="flex-1 border-b border-zinc-900 pb-2">
                    <div className="h-4 w-32 bg-zinc-900 mb-2 group-hover:bg-[#ff00ff]/20 transition-colors" />
                    <div className="h-2 w-20 bg-zinc-950" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      </main>

      {/* Footer / Status Bar */}
      <footer className="w-full px-8 py-4 z-10 flex justify-between items-center border-t-4 border-white bg-black">
        <div className="font-mono text-[9px] text-[#00ffff] max-w-lg uppercase leading-relaxed font-bold tracking-widest bg-[#ff00ff]/10 px-2">
          LOGS: SECTOR_7_UNSTABLE // BITRATE_OVERFLOW // ENCRYPTION: AES_256_GLITCH_MOD
        </div>
        
        <div className="flex gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div 
              key={i}
              animate={{ opacity: [0.2, 1, 0.2] }} 
              transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
              className="w-4 h-4 bg-white" 
            />
          ))}
        </div>
      </footer>
    </div>
  );
}
