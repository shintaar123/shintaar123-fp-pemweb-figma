import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Trophy, Star } from 'lucide-react';
import type { GameConfig } from '../../App';

interface AirplaneProps {
  config: GameConfig;
  onBack: () => void;
}

interface Plane {
  id: number;
  answer: number;
  isCorrect: boolean;
  x: number;
  y: number;
  shot: boolean;
}

export function Airplane({ config, onBack }: AirplaneProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [planes, setPlanes] = useState<Plane[]>([]);
  const [gameOver, setGameOver] = useState(false);
  const [crosshairPos, setCrosshairPos] = useState({ x: 50, y: 50 });

  const question = config.questions[currentQuestion];

  useEffect(() => {
    const newPlanes: Plane[] = [];
    const answers = question.options || [];
    
    answers.forEach((answer, index) => {
      newPlanes.push({
        id: index,
        answer,
        isCorrect: answer === question.answer,
        x: Math.random() * 80 + 10,
        y: 10 + index * 20,
        shot: false,
      });
    });

    setPlanes(newPlanes);
  }, [currentQuestion]);

  // Animate planes moving
  useEffect(() => {
    const interval = setInterval(() => {
      setPlanes((prev) =>
        prev.map((plane) => ({
          ...plane,
          x: plane.x + 0.5,
        }))
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCrosshairPos({ x, y });
  };

  const handleShoot = (planeId: number) => {
    const plane = planes.find((p) => p.id === planeId);
    if (!plane || plane.shot) return;

    setPlanes(planes.map((p) => (p.id === planeId ? { ...p, shot: true } : p)));

    if (plane.isCorrect) {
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
      <div className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-sky-400 via-blue-300 to-cyan-400">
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
          <h2 className="mb-4 text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-600">
            Mission Complete!
          </h2>
          <div className="mb-6">
            <div className="text-6xl mb-2">{score}/{config.questions.length}</div>
            <p className="text-gray-600">Planes Shot Down!</p>
          </div>
          <button
            onClick={onBack}
            className="w-full py-3 bg-gradient-to-r from-sky-500 to-blue-500 text-white rounded-xl hover:scale-105 transition-transform"
          >
            New Game
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-sky-400 via-blue-300 to-cyan-400">
      <div className="max-w-6xl mx-auto">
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
            <h2 className="mb-4 text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-600">
              Shoot down the plane with the correct answer!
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

        {/* Sky Area */}
        <div
          className="relative h-96 bg-gradient-to-b from-sky-200 to-sky-100 rounded-3xl overflow-hidden cursor-crosshair shadow-2xl"
          onMouseMove={handleMouseMove}
        >
          {/* Clouds */}
          <div className="absolute top-10 left-20 w-24 h-12 bg-white/60 rounded-full blur-sm" />
          <div className="absolute top-32 right-32 w-32 h-16 bg-white/60 rounded-full blur-sm" />
          <div className="absolute top-56 left-1/2 w-28 h-14 bg-white/60 rounded-full blur-sm" />

          {/* Crosshair */}
          <motion.div
            className="absolute w-12 h-12 pointer-events-none z-50"
            style={{
              left: `${crosshairPos.x}%`,
              top: `${crosshairPos.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <div className="relative w-full h-full">
              <div className="absolute top-1/2 left-0 w-full h-0.5 bg-red-500" />
              <div className="absolute top-0 left-1/2 w-0.5 h-full bg-red-500" />
              <div className="absolute top-1/2 left-1/2 w-3 h-3 border-2 border-red-500 rounded-full -translate-x-1/2 -translate-y-1/2" />
            </div>
          </motion.div>

          {/* Planes */}
          <AnimatePresence>
            {planes.map((plane) => (
              !plane.shot && plane.x < 100 && (
                <motion.button
                  key={plane.id}
                  initial={{ x: -100 }}
                  animate={{
                    x: 0,
                    y: 0,
                  }}
                  exit={{ scale: 0, rotate: 180 }}
                  transition={{ duration: 0.5 }}
                  onClick={() => handleShoot(plane.id)}
                  className="absolute"
                  style={{
                    left: `${plane.x}%`,
                    top: `${plane.y}%`,
                  }}
                  whileHover={{ scale: 1.2 }}
                >
                  <div className="relative">
                    {/* Airplane */}
                    <div className={`text-6xl ${plane.isCorrect ? '' : 'opacity-80'}`}>
                      ✈️
                    </div>
                    {/* Answer Badge */}
                    <div className={`absolute -bottom-2 -right-2 px-3 py-1 rounded-full text-white shadow-lg ${
                      plane.isCorrect
                        ? 'bg-gradient-to-r from-green-500 to-teal-500'
                        : 'bg-gradient-to-r from-red-500 to-pink-500'
                    }`}>
                      {plane.answer}
                    </div>
                  </div>
                </motion.button>
              )
            ))}
          </AnimatePresence>

          {/* Shot Effects */}
          {planes.map((plane) => (
            plane.shot && (
              <motion.div
                key={`shot-${plane.id}`}
                initial={{ scale: 1, opacity: 1 }}
                animate={{ scale: 3, opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute text-6xl"
                style={{
                  left: `${plane.x}%`,
                  top: `${plane.y}%`,
                }}
              >
                {plane.isCorrect ? '⭐' : '💥'}
              </motion.div>
            )
          ))}
        </div>

        <p className="text-center mt-4 text-white/90">Click on planes to shoot them down!</p>
      </div>
    </div>
  );
}
