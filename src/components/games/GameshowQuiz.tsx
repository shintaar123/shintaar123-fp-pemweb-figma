import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Trophy, Star, Zap } from 'lucide-react';
import type { GameConfig } from '../../App';

interface GameshowQuizProps {
  config: GameConfig;
  onBack: () => void;
}

export function GameshowQuiz({ config, onBack }: GameshowQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const question = config.questions[currentQuestion];
  const optionLabels = ['A', 'B', 'C', 'D'];

  const handleAnswer = (answer: number) => {
    setSelectedAnswer(answer);
    setShowResult(true);

    if (answer === question.answer) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion < config.questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        setGameOver(true);
      }
    }, 2000);
  };

  if (gameOver) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', duration: 0.8 }}
          className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-3xl shadow-2xl p-12 text-center max-w-md relative overflow-hidden"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1], rotate: [0, 360] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="absolute top-4 right-4"
          >
            <Zap className="w-12 h-12 text-yellow-200" />
          </motion.div>
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <Trophy className="w-24 h-24 mx-auto mb-6 text-white" />
          </motion.div>
          <h2 className="mb-4 text-white">
            Gameshow Complete!
          </h2>
          <div className="mb-6">
            <div className="text-6xl mb-2 text-white">{score}/{config.questions.length}</div>
            <p className="text-white/90">Correct Answers</p>
          </div>
          <button
            onClick={onBack}
            className="w-full py-3 bg-white text-purple-600 rounded-xl hover:scale-105 transition-transform shadow-xl"
          >
            Play Again
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg text-white"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </motion.button>

          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-6xl"
          >
            🎬
          </motion.div>

          <div className="flex items-center gap-4">
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg text-white">
              Q {currentQuestion + 1}/{config.questions.length}
            </div>
            <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-400 px-6 py-3 rounded-full shadow-lg text-white">
              <Star className="w-5 h-5" />
              {score}
            </div>
          </div>
        </div>

        {/* Stage Lights */}
        <div className="flex justify-around mb-8">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 2, delay: i * 0.2 }}
              className="w-16 h-16 rounded-full bg-gradient-to-b from-yellow-300 to-yellow-500 shadow-2xl"
            />
          ))}
        </div>

        {/* Main Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ rotateX: -90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            exit={{ rotateX: 90, opacity: 0 }}
            className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-3xl shadow-2xl p-12 mb-8 border-8 border-yellow-400"
          >
            {/* Question Display */}
            <div className="text-center mb-12">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.3 }}
                className="inline-block"
              >
                <div className="bg-white/20 backdrop-blur-sm px-16 py-12 rounded-3xl mb-4">
                  <h2 className="text-white mb-6 text-4xl">What is the answer?</h2>
                  <div className="text-8xl text-yellow-300 font-bold">
                    {question.question} = ?
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Answer Boards */}
            <div className="grid grid-cols-2 gap-8 max-w-4xl mx-auto">
              {question.options?.map((option, index) => {
                const isSelected = selectedAnswer === option;
                const isCorrect = option === question.answer;
                const showCorrect = showResult && isCorrect;
                const showWrong = showResult && isSelected && !isCorrect;

                return (
                  <motion.button
                    key={index}
                    initial={{ scale: 0, y: 100 }}
                    animate={{ scale: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1, type: 'spring' }}
                    whileHover={!showResult ? { scale: 1.1, rotate: [0, -2, 2, 0] } : {}}
                    whileTap={!showResult ? { scale: 0.9 } : {}}
                    onClick={() => !showResult && handleAnswer(option)}
                    disabled={showResult}
                    className="relative"
                  >
                    {/* Answer Board */}
                    <div className={`relative rounded-3xl p-8 transition-all border-8 ${
                      showCorrect
                        ? 'bg-gradient-to-br from-green-400 to-teal-400 border-green-300 shadow-2xl'
                        : showWrong
                        ? 'bg-gradient-to-br from-red-500 to-pink-500 border-red-300 shadow-2xl'
                        : 'bg-gradient-to-br from-yellow-400 to-orange-400 border-yellow-300 hover:shadow-2xl'
                    }`}>
                      {/* Letter Label */}
                      <div className="absolute -top-6 -left-6 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl text-3xl text-purple-600">
                        {optionLabels[index]}
                      </div>
                      
                      {/* Answer */}
                      <div className="text-6xl text-white">
                        {option}
                      </div>

                      {/* Result Icon */}
                      {showCorrect && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1, rotate: 360 }}
                          className="absolute -top-4 -right-4 text-7xl"
                        >
                          ✓
                        </motion.div>
                      )}
                      {showWrong && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1, rotate: 360 }}
                          className="absolute -top-4 -right-4 text-7xl"
                        >
                          ✗
                        </motion.div>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Stage Floor */}
        <div className="h-4 bg-gradient-to-r from-purple-800 via-pink-800 to-purple-800 rounded-full" />
      </div>
    </div>
  );
}
