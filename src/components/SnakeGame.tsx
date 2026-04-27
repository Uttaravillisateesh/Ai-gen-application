import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Direction, Position, GameState } from '../types';
import { GRID_SIZE, INITIAL_SPEED, MIN_SPEED, SPEED_INCREMENT } from '../constants';
import { Trophy, RefreshCcw, Pause, Play } from 'lucide-react';

export const SnakeGame: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    snake: [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }],
    food: { x: 5, y: 5 },
    direction: 'UP',
    isGameOver: false,
    score: 0,
    highScore: parseInt(localStorage.getItem('snakeHighScore') || '0'),
    speed: INITIAL_SPEED,
    isPaused: false,
  });

  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((snake: Position[]): Position => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const onSnake = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setGameState(prev => ({
      ...prev,
      snake: [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }],
      food: { x: 5, y: 5 },
      direction: 'UP',
      isGameOver: false,
      score: 0,
      speed: INITIAL_SPEED,
      isPaused: false,
    }));
  };

  const moveSnake = useCallback(() => {
    if (gameState.isGameOver || gameState.isPaused) return;

    setGameState(prev => {
      const head = { ...prev.snake[0] };

      switch (prev.direction) {
        case 'UP': head.y -= 1; break;
        case 'DOWN': head.y += 1; break;
        case 'LEFT': head.x -= 1; break;
        case 'RIGHT': head.x += 1; break;
      }

      // Check wall collision
      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        return { ...prev, isGameOver: true };
      }

      // Check self collision
      if (prev.snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        return { ...prev, isGameOver: true };
      }

      const newSnake = [head, ...prev.snake];

      // Check food collision
      if (head.x === prev.food.x && head.y === prev.food.y) {
        const newScore = prev.score + 10;
        const newHighScore = Math.max(newScore, prev.highScore);
        if (newHighScore > prev.highScore) {
          localStorage.setItem('snakeHighScore', newHighScore.toString());
        }
        return {
          ...prev,
          snake: newSnake,
          food: generateFood(newSnake),
          score: newScore,
          highScore: newHighScore,
          speed: Math.max(MIN_SPEED, prev.speed - SPEED_INCREMENT),
        };
      }

      newSnake.pop();
      return { ...prev, snake: newSnake };
    });
  }, [gameState.isGameOver, gameState.isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (gameState.direction !== 'DOWN') setGameState(prev => ({ ...prev, direction: 'UP' }));
          break;
        case 'ArrowDown':
          if (gameState.direction !== 'UP') setGameState(prev => ({ ...prev, direction: 'DOWN' }));
          break;
        case 'ArrowLeft':
          if (gameState.direction !== 'RIGHT') setGameState(prev => ({ ...prev, direction: 'LEFT' }));
          break;
        case 'ArrowRight':
          if (gameState.direction !== 'LEFT') setGameState(prev => ({ ...prev, direction: 'RIGHT' }));
          break;
        case ' ':
          setGameState(prev => ({ ...prev, isPaused: !prev.isPaused }));
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState.direction]);

  useEffect(() => {
    gameLoopRef.current = setInterval(moveSnake, gameState.speed);
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, gameState.speed]);

  return (
    <div className="flex flex-col items-center gap-6 p-4">
      {/* HUD */}
      <div className="flex justify-between w-full max-w-[400px] font-mono">
        <div className="flex flex-col items-start bg-black p-3 pixel-border border-[#00ffff] text-[#00ffff]">
          <span className="text-[10px] tracking-widest text-[#ff00ff] font-bold">DATA_SCORE</span>
          <span className="text-3xl font-black glitch-text" data-text={gameState.score}>{gameState.score}</span>
        </div>
        <div className="flex flex-col items-end bg-black p-3 pixel-border border-[#ff00ff] text-[#00ffff]">
          <span className="text-[10px] tracking-widest text-[#00ffff] font-bold">HIGH_MEM</span>
          <div className="flex items-center gap-2">
            <Trophy size={16} className="text-[#ff00ff]" />
            <span className="text-3xl font-black">{gameState.highScore}</span>
          </div>
        </div>
      </div>

      {/* Game Board */}
      <div 
        className="relative bg-zinc-950 border-8 border-white rounded-none overflow-hidden shadow-[8px_8px_0px_#ff00ff]"
        style={{ 
          width: 'min(90vw, 400px)', 
          height: 'min(90vw, 400px)',
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
        }}
      >
        {/* CRT Scanlines overlay */}
        <div className="absolute inset-0 crt-scanlines z-30 opacity-30" />

        {/* Snake */}
        {gameState.snake.map((segment, index) => (
          <motion.div
            key={`${index}-${segment.x}-${segment.y}`}
            initial={false}
            animate={{ 
              gridColumnStart: segment.x + 1, 
              gridRowStart: segment.y + 1,
              scale: 1,
            }}
            className={`z-10 ${
              index === 0 ? 'bg-[#00ffff] shadow-[0_0_15px_#00ffff]' : 'bg-[#ff00ff]'
            }`}
            style={{ 
              clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
              filter: `hue-rotate(${index * 5}deg)`
            }}
          />
        ))}

        {/* Food */}
        <motion.div
          animate={{ 
            opacity: [1, 0.5, 1],
            scale: [0.8, 1.1, 0.8],
          }}
          transition={{ repeat: Infinity, duration: 0.2 }}
          style={{ 
            gridColumnStart: gameState.food.x + 1, 
            gridRowStart: gameState.food.y + 1 
          }}
          className="bg-white m-1 shadow-[0_0_20px_#fff]"
        />

        {/* Overlay Screens */}
        <AnimatePresence>
          {gameState.isGameOver && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#ff00ff]/90 flex flex-col items-center justify-center z-40 backdrop-blur-sm"
            >
              <h2 className="text-5xl font-black text-black mb-2 uppercase tracking-tighter italic glitch-text" data-text="SYSTEM HALT">SYSTEM HALT</h2>
              <p className="text-white font-mono mb-8 uppercase text-xs tracking-[0.3em] bg-black px-2">FATAL ERROR DETECTED</p>
              <button 
                onClick={resetGame}
                className="px-10 py-4 bg-black text-[#00ffff] font-black uppercase tracking-widest pixel-border border-[#00ffff] hover:bg-[#00ffff] hover:text-black transition-all active:translate-y-1 active:shadow-none"
              >
                <div className="flex items-center gap-2">
                  <RefreshCcw size={20} />
                  REBOOT_ENV
                </div>
              </button>
            </motion.div>
          )}

          {gameState.isPaused && !gameState.isGameOver && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#00ffff]/20 flex flex-col items-center justify-center z-40 backdrop-blur-[2px]"
            >
              <div className="bg-black p-8 pixel-border border-[#00ffff] animate-[screen-tear_0.2s_infinite]">
                <Play size={48} className="text-[#ff00ff] fill-current translate-x-1" />
              </div>
              <p className="mt-4 text-[#00ffff] font-mono uppercase tracking-[0.5em] text-sm bg-black px-4">SIGNAL_PAUSED</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#ff00ff] font-mono bg-black p-2 pixel-border border-[#ff00ff]">
        LOGS: [ARROWS]: NAV // [SPACE]: INT_PAUSE // [REBOOT]: RESTART
      </div>
    </div>
  );
};
