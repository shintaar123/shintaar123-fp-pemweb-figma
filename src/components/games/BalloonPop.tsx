import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Trophy, Star } from 'lucide-react';
import type { GameConfig } from '../../App';

interface BalloonPopProps {
  config: GameConfig;
  onBack: () => void;
}

interface Balloon {
  id: number;
  answer: number;
  isCorrect: boolean;
  x: number;
  y: number;
  color: string;
  popped: boolean;
}

export function BalloonPop({ config, onBack }: BalloonPopProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [gameOver, setGameOver] = useState(false);

  const question = config.questions[currentQuestion];
  const colors = ['from-red-400 to-red-600', 'from-blue-400 to-blue-600', 'from-green-400 to-green-600', 'from-yellow-400 to-yellow-600', 'from-purple-400 to-purple-600', 'from-pink-400 to-pink-600'];

  useEffect(() => {
    const newBalloons: Balloon[] = [];
    const answers = question.options || [];
    
    answers.forEach((answer, index) => {
      newBalloons.push({
        id: index,
        answer,
        isCorrect: answer === question.answer,
        x: 15 + (index % 4) * 20 + Math.random() * 10,
        y: 20 + Math.floor(index / 4) * 30,
        color: colors[index % colors.length],
        popped: false,
      });
    });

    setBalloons(newBalloons);
  }, [currentQuestion]);

  const handlePop = (id: number) => {
    const balloon = balloons.find(b => b.id === id);
    if (!balloon || balloon.popped) return;

    setBalloons(balloons.map(b => b.id === id ? { ...b, popped: true } : b));

    if (balloon.isCorrect) {
      setScore(score + 1);
      setTimeout(() => {
        if (currentQuestion < config.questions.length - 1) {
          setCurrentQuestion(currentQuestion + 1);
        } else {
          setGameOver(true);
        }
      }, 1000);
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
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <Trophy className="w-24 h-24 mx-auto mb-6 text-yellow-500" />
          </motion.div>
          <h2 className="mb-4 text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-rose-600">
            All Balloons Popped!
          </h2>
          <div className="mb-6">
            <div className="text-6xl mb-2">{score}/{config.questions.length}</div>
            <p className="text-gray-600">Correct Pops!</p>
          </div>
          <button
            onClick={onBack}
            className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl hover:scale-105 transition-transform"
          >
            New Game
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-sky-300 via-blue-200 to-cyan-300 relative overflow-hidden">
      {/* Clouds */}
      <div className="absolute top-20 left-10 w-32 h-16 bg-white/60 rounded-full blur-sm" />
      <div className="absolute top-40 right-20 w-40 h-20 bg-white/60 rounded-full blur-sm" />
      <div className="absolute top-60 left-1/3 w-36 h-18 bg-white/60 rounded-full blur-sm" />

      <div className="max-w-6xl mx-auto relative z-10">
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

        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 mb-8">
          <div className="text-center">
            <h2 className="mb-4 text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-rose-600">
              Pop the balloon with the correct answer!
            </h2>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="inline-block bg-gradient-to-r from-blue-500 to-purple-500 text-white px-12 py-6 rounded-3xl text-5xl shadow-xl"
            >
              {question.question} = ?
            </motion.div>
          </div>
        </div>

        {/* Balloons */}
        <div className="relative h-96">
          <AnimatePresence>
            {balloons.map((balloon) => (
              !balloon.popped && (
                <motion.div
                  key={balloon.id}
                  initial={{ y: 500, opacity: 0 }}
                  animate={{ 
                    y: [500, `${balloon.y}%`],
                    x: `${balloon.x}%`,
                    opacity: 1,
                    rotate: [0, 10, -10, 0]
                  }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ 
                    y: { duration: 1, ease: 'easeOut' },
                    rotate: { repeat: Infinity, duration: 3 }
                  }}
                  className="absolute cursor-pointer"
                  onClick={() => handlePop(balloon.id)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                >
                  {/* Balloon */}
                  <div className="relative">
                    <div className={`w-24 h-28 bg-gradient-to-br ${balloon.color} rounded-full shadow-2xl relative`}>
                      {/* Shine */}
                      <div className="absolute top-4 left-4 w-6 h-8 bg-white/40 rounded-full" />
                      
                      {/* Answer */}
                      <div className="absolute inset-0 flex items-center justify-center text-white text-2xl">
                        {balloon.answer}
                      </div>
                    </div>
                    
                    {/* String */}
                    <div className="w-0.5 h-32 bg-gray-400 mx-auto" />
                  </div>
                </motion.div>
              )
            ))}
          </AnimatePresence>

          {/* Popped Balloons Effects */}
          {balloons.map((balloon) => (
            balloon.popped && (
              <motion.div
                key={`popped-${balloon.id}`}
                initial={{ scale: 1, opacity: 1 }}
                animate={{ scale: 2, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute text-6xl"
                style={{ left: `${balloon.x}%`, top: `${balloon.y}%` }}
              >
                {balloon.isCorrect ? '🎉' : '💥'}
              </motion.div>
            )
          ))}
        </div>
      </div>
    </div>
  );
}
