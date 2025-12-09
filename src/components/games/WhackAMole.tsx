import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Trophy, Star } from 'lucide-react';
import type { GameConfig } from '../../App';

interface WhackAMoleProps {
  config: GameConfig;
  onBack: () => void;
}

interface Mole {
  id: number;
  answer: number;
  isCorrect: boolean;
  isActive: boolean;
  isWhacked: boolean;
}

export function WhackAMole({ config, onBack }: WhackAMoleProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [moles, setMoles] = useState<Mole[]>([]);
  const [gameOver, setGameOver] = useState(false);
  const [timeLeft, setTimeLeft] = useState(3);
  const [roundActive, setRoundActive] = useState(false);

  const question = config.questions[currentQuestion];

  useEffect(() => {
    if (roundActive && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (roundActive && timeLeft === 0) {
      handleNextQuestion();
    }
  }, [timeLeft, roundActive]);

  const startRound = () => {
    const positions = Array.from({ length: 9 }, (_, i) => i);
    const shuffled = positions.sort(() => Math.random() - 0.5);
    
    const newMoles: Mole[] = [];
    const correctPosition = shuffled[0];
    const wrongAnswers = question.options?.filter(o => o !== question.answer) || [];
    
    for (let i = 0; i < 9; i++) {
      const isCorrect = i === correctPosition;
      const answer = isCorrect 
        ? question.answer 
        : wrongAnswers[Math.floor(Math.random() * wrongAnswers.length)] || question.answer + i;
      
      newMoles.push({
        id: i,
        answer,
        isCorrect,
        isActive: false,
        isWhacked: false,
      });
    }

    setMoles(newMoles);
    setTimeLeft(3);
    setRoundActive(true);

    // Pop up moles randomly
    setTimeout(() => {
      setMoles(prev => prev.map(m => ({ ...m, isActive: Math.random() > 0.3 })));
    }, 300);
  };

  useEffect(() => {
    startRound();
  }, [currentQuestion]);

  const handleWhack = (id: number) => {
    const mole = moles.find(m => m.id === id);
    if (!mole || mole.isWhacked || !mole.isActive) return;

    setMoles(moles.map(m => m.id === id ? { ...m, isWhacked: true } : m));

    if (mole.isCorrect) {
      setScore(score + 1);
      setTimeout(() => handleNextQuestion(), 500);
    }
  };

  const handleNextQuestion = () => {
    setRoundActive(false);
    if (currentQuestion < config.questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
      }, 500);
    } else {
      setGameOver(true);
    }
  };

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
          <h2 className="mb-4 text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-pink-600">
            Game Over!
          </h2>
          <div className="mb-6">
            <div className="text-6xl mb-2">{score}/{config.questions.length}</div>
            <p className="text-gray-600">Moles Whacked!</p>
          </div>
          <button
            onClick={onBack}
            className="w-full py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl hover:scale-105 transition-transform"
          >
            New Game
          </button>
        </motion.div>
      </div>
    );
  }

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
            <div className="bg-gradient-to-r from-red-400 to-orange-400 px-6 py-3 rounded-full shadow-lg text-white">
              Time: {timeLeft}s
            </div>
            <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-400 px-6 py-3 rounded-full shadow-lg text-white">
              <Star className="w-5 h-5" />
              <span>{score}</span>
            </div>
          </div>
        </div>

        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <h2 className="mb-4 text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-pink-600">
              Whack the mole with the correct answer!
            </h2>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="inline-block bg-gradient-to-r from-blue-500 to-purple-500 text-white px-12 py-6 rounded-3xl text-5xl shadow-xl"
            >
              {question.question} = ?
            </motion.div>
          </div>

          {/* Mole Grid */}
          <div className="grid grid-cols-3 gap-6">
            {moles.map((mole) => (
              <div key={mole.id} className="relative h-32">
                {/* Hole */}
                <div className="absolute bottom-0 w-full h-16 bg-gradient-to-b from-green-800 to-green-900 rounded-full" />
                
                {/* Mole */}
                <AnimatePresence>
                  {mole.isActive && !mole.isWhacked && (
                    <motion.button
                      initial={{ y: 100 }}
                      animate={{ y: 0 }}
                      exit={{ y: 100 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                      whileHover={{ scale: 1.1 }}
                      onClick={() => handleWhack(mole.id)}
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-24"
                    >
                      <div className={`w-full h-full rounded-full ${
                        mole.isCorrect 
                          ? 'bg-gradient-to-b from-amber-700 to-amber-900' 
                          : 'bg-gradient-to-b from-gray-600 to-gray-800'
                      } shadow-xl relative`}>
                        {/* Mole Face */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                          <div className="flex gap-2 mb-1">
                            <div className="w-2 h-2 bg-black rounded-full" />
                            <div className="w-2 h-2 bg-black rounded-full" />
                          </div>
                          <div className="w-4 h-3 bg-pink-400 rounded-full mb-1" />
                          <div className="text-sm">{mole.answer}</div>
                        </div>
                      </div>
                    </motion.button>
                  )}
                </AnimatePresence>

                {/* Whacked Effect */}
                {mole.isWhacked && (
                  <motion.div
                    initial={{ scale: 1 }}
                    animate={{ scale: 0, rotate: 180 }}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 text-6xl"
                  >
                    {mole.isCorrect ? '⭐' : '💥'}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
