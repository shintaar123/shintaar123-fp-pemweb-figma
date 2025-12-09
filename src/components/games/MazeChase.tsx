import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Trophy, Star, ArrowUp, ArrowDown, ArrowLeftIcon, ArrowRight } from 'lucide-react';
import type { GameConfig } from '../../App';

interface MazeChaseProps {
  config: GameConfig;
  onBack: () => void;
}

interface Position {
  x: number;
  y: number;
}

export function MazeChase({ config, onBack }: MazeChaseProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [playerPos, setPlayerPos] = useState<Position>({ x: 0, y: 0 });
  const [targetPos, setTargetPos] = useState<Position>({ x: 4, y: 4 });
  const [wrongAnswers, setWrongAnswers] = useState<Position[]>([]);
  const [gameOver, setGameOver] = useState(false);
  const [collected, setCollected] = useState(false);

  const gridSize = 5;
  const question = config.questions[currentQuestion];

  useEffect(() => {
    // Place correct answer and wrong answers
    const newTargetPos = {
      x: Math.floor(Math.random() * gridSize),
      y: Math.floor(Math.random() * gridSize),
    };
    setTargetPos(newTargetPos);

    const wrongPos: Position[] = [];
    const wrongOpts = question.options?.filter(o => o !== question.answer).slice(0, 3) || [];
    
    wrongOpts.forEach(() => {
      let pos: Position;
      do {
        pos = {
          x: Math.floor(Math.random() * gridSize),
          y: Math.floor(Math.random() * gridSize),
        };
      } while (
        (pos.x === 0 && pos.y === 0) ||
        (pos.x === newTargetPos.x && pos.y === newTargetPos.y) ||
        wrongPos.some(p => p.x === pos.x && p.y === pos.y)
      );
      wrongPos.push(pos);
    });

    setWrongAnswers(wrongPos);
    setPlayerPos({ x: 0, y: 0 });
    setCollected(false);
  }, [currentQuestion]);

  const movePlayer = (dx: number, dy: number) => {
    const newX = Math.max(0, Math.min(gridSize - 1, playerPos.x + dx));
    const newY = Math.max(0, Math.min(gridSize - 1, playerPos.y + dy));
    setPlayerPos({ x: newX, y: newY });

    // Check if player reached target
    if (newX === targetPos.x && newY === targetPos.y) {
      setCollected(true);
      setScore(score + 1);
      setTimeout(() => {
        if (currentQuestion < config.questions.length - 1) {
          setCurrentQuestion(currentQuestion + 1);
        } else {
          setGameOver(true);
        }
      }, 1000);
    }

    // Check if player hit wrong answer
    if (wrongAnswers.some(p => p.x === newX && p.y === newY)) {
      setTimeout(() => {
        if (currentQuestion < config.questions.length - 1) {
          setCurrentQuestion(currentQuestion + 1);
        } else {
          setGameOver(true);
        }
      }, 1000);
    }
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (collected) return;
      switch (e.key) {
        case 'ArrowUp':
          movePlayer(0, -1);
          break;
        case 'ArrowDown':
          movePlayer(0, 1);
          break;
        case 'ArrowLeft':
          movePlayer(-1, 0);
          break;
        case 'ArrowRight':
          movePlayer(1, 0);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [playerPos, collected]);

  if (gameOver) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', duration: 0.8 }}
          className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-12 text-center max-w-md"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <Trophy className="w-24 h-24 mx-auto mb-6 text-yellow-500" />
          </motion.div>
          <h2 className="mb-4 text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600">
            Maze Complete!
          </h2>
          <div className="mb-6">
            <div className="text-6xl mb-2">{score}/{config.questions.length}</div>
            <p className="text-gray-600">Correct Answers Found!</p>
          </div>
          <button
            onClick={onBack}
            className="w-full py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl hover:scale-105 transition-transform"
          >
            New Game
          </button>
        </motion.div>
      </div>
    );
  }

  const wrongAnswerValues = question.options?.filter(o => o !== question.answer).slice(0, 3) || [];

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </motion.button>

          <div className="flex items-center gap-4">
            <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
              <span className="text-gray-600">Question </span>
              <span>{currentQuestion + 1}/{config.questions.length}</span>
            </div>
            <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-400 px-6 py-3 rounded-full shadow-lg text-white">
              <Star className="w-5 h-5" />
              <span>{score}</span>
            </div>
          </div>
        </div>

        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <h2 className="mb-4 text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600">
              Navigate to collect the correct answer!
            </h2>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="inline-block bg-gradient-to-r from-blue-500 to-purple-500 text-white px-12 py-6 rounded-3xl text-5xl shadow-xl"
            >
              {question.question} = ?
            </motion.div>
          </div>

          {/* Maze Grid */}
          <div className="grid gap-2 mb-8" style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}>
            {Array.from({ length: gridSize * gridSize }).map((_, index) => {
              const x = index % gridSize;
              const y = Math.floor(index / gridSize);
              const isPlayer = playerPos.x === x && playerPos.y === y;
              const isTarget = targetPos.x === x && targetPos.y === y;
              const wrongAnswerIndex = wrongAnswers.findIndex(p => p.x === x && p.y === y);
              const isWrongAnswer = wrongAnswerIndex !== -1;

              return (
                <motion.div
                  key={index}
                  className="aspect-square bg-gradient-to-br from-teal-100 to-cyan-100 rounded-xl border-2 border-teal-300 flex items-center justify-center relative overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                >
                  {/* Grid Pattern */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="w-full h-full" style={{ 
                      backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,.1) 10px, rgba(0,0,0,.1) 20px)'
                    }} />
                  </div>

                  {/* Player */}
                  {isPlayer && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1, rotate: 360 }}
                      className="text-5xl z-10"
                    >
                      🏃
                    </motion.div>
                  )}

                  {/* Target (Correct Answer) */}
                  {isTarget && !collected && (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                      transition={{ repeat: Infinity, duration: 1 }}
                      className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-green-400 to-teal-400 rounded-xl"
                    >
                      <div className="text-3xl text-white">{question.answer}</div>
                      <div className="text-2xl">✓</div>
                    </motion.div>
                  )}

                  {/* Wrong Answers */}
                  {isWrongAnswer && (
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-red-400 to-pink-400 rounded-xl"
                    >
                      <div className="text-3xl text-white">{wrongAnswerValues[wrongAnswerIndex]}</div>
                      <div className="text-2xl">✗</div>
                    </motion.div>
                  )}

                  {/* Collected Effect */}
                  {isTarget && collected && (
                    <motion.div
                      initial={{ scale: 1 }}
                      animate={{ scale: 0, rotate: 360 }}
                      className="absolute inset-0 flex items-center justify-center text-6xl"
                    >
                      ⭐
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4">
            <div className="grid grid-cols-3 gap-2">
              <div />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => movePlayer(0, -1)}
                disabled={collected}
                className="w-16 h-16 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl shadow-lg disabled:opacity-50"
              >
                <ArrowUp className="w-6 h-6 mx-auto" />
              </motion.button>
              <div />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => movePlayer(-1, 0)}
                disabled={collected}
                className="w-16 h-16 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl shadow-lg disabled:opacity-50"
              >
                <ArrowLeftIcon className="w-6 h-6 mx-auto" />
              </motion.button>
              <div />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => movePlayer(1, 0)}
                disabled={collected}
                className="w-16 h-16 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl shadow-lg disabled:opacity-50"
              >
                <ArrowRight className="w-6 h-6 mx-auto" />
              </motion.button>
              <div />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => movePlayer(0, 1)}
                disabled={collected}
                className="w-16 h-16 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl shadow-lg disabled:opacity-50"
              >
                <ArrowDown className="w-6 h-6 mx-auto" />
              </motion.button>
              <div />
            </div>
          </div>
          <p className="text-center mt-4 text-gray-600">Use arrow keys or buttons to move</p>
        </div>
      </div>
    </div>
  );
}
