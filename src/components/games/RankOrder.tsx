import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Trophy, Star } from 'lucide-react';
import type { GameConfig } from '../../App';

interface RankOrderProps {
  config: GameConfig;
  onBack: () => void;
}

interface EquationItem {
  id: string;
  equation: string;
  value: number;
}

export function RankOrder({ config, onBack }: RankOrderProps) {
  const [items, setItems] = useState<EquationItem[]>([]);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    if (round < config.questions.length) {
      const currentQuestions = config.questions.slice(round * 5, (round + 1) * 5);
      const newItems = currentQuestions.map((q, i) => ({
        id: `item-${i}`,
        equation: q.question,
        value: q.answer,
      }));
      setItems(newItems.sort(() => Math.random() - 0.5));
      setShowResult(false);
    }
  }, [round, config]);

  const handleDragStart = (id: string) => {
    setDraggedItem(id);
  };

  const handleDragOver = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (!draggedItem || draggedItem === targetId) return;

    const draggedIndex = items.findIndex((item) => item.id === draggedItem);
    const targetIndex = items.findIndex((item) => item.id === targetId);

    const newItems = [...items];
    const [removed] = newItems.splice(draggedIndex, 1);
    newItems.splice(targetIndex, 0, removed);

    setItems(newItems);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
  };

  const checkOrder = () => {
    const correct = items.every((item, index) => {
      if (index === 0) return true;
      return item.value >= items[index - 1].value;
    });

    setIsCorrect(correct);
    setShowResult(true);

    if (correct) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (round < Math.floor(config.questions.length / 5) - 1) {
        setRound(round + 1);
      } else {
        setGameOver(true);
      }
    }, 2000);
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
          <h2 className="mb-4 text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">
            Ranking Complete!
          </h2>
          <div className="mb-6">
            <div className="text-6xl mb-2">{score}/{Math.floor(config.questions.length / 5)}</div>
            <p className="text-gray-600">Perfect Rankings!</p>
          </div>
          <button
            onClick={onBack}
            className="w-full py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl hover:scale-105 transition-transform"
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
              <span className="text-gray-600">Round </span>
              <span>{round + 1}/{Math.floor(config.questions.length / 5)}</span>
            </div>
            <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-400 px-6 py-3 rounded-full shadow-lg text-white">
              <Star className="w-5 h-5" />
              <span>{score}</span>
            </div>
          </div>
        </div>

        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8">
          <h2 className="text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">
            Drag and drop to arrange from smallest to largest!
          </h2>

          <div className="space-y-4 mb-8">
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                draggable={!showResult}
                onDragStart={() => handleDragStart(item.id)}
                onDragOver={(e) => handleDragOver(e, item.id)}
                onDragEnd={handleDragEnd}
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`relative cursor-move ${showResult ? 'cursor-default' : ''}`}
              >
                <div className={`flex items-center gap-4 p-6 rounded-2xl transition-all ${
                  showResult
                    ? isCorrect
                      ? 'bg-gradient-to-r from-green-400 to-teal-400 shadow-xl'
                      : 'bg-gradient-to-r from-red-400 to-pink-400 shadow-xl'
                    : draggedItem === item.id
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-400 shadow-2xl scale-105'
                    : 'bg-gradient-to-r from-orange-400 to-red-400 shadow-lg hover:shadow-xl hover:scale-102'
                } text-white`}>
                  {/* Position Number */}
                  <div className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center text-2xl">
                    {index + 1}
                  </div>

                  {/* Equation */}
                  <div className="flex-1 text-3xl">
                    {item.equation} = {item.value}
                  </div>

                  {/* Drag Handle */}
                  {!showResult && (
                    <div className="text-2xl opacity-50">⋮⋮</div>
                  )}

                  {showResult && isCorrect && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="text-4xl"
                    >
                      ✓
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {!showResult && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={checkOrder}
              className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-2xl shadow-xl text-xl"
            >
              Check Order
            </motion.button>
          )}

          {showResult && (
            <motion.div
              initial={{ scale: 0, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              className="text-center"
            >
              <div className={`inline-block px-8 py-4 rounded-2xl text-2xl text-white ${
                isCorrect
                  ? 'bg-gradient-to-r from-green-500 to-teal-500'
                  : 'bg-gradient-to-r from-red-500 to-pink-500'
              }`}>
                {isCorrect ? '✓ Perfect Order!' : '✗ Try Again Next Time!'}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
