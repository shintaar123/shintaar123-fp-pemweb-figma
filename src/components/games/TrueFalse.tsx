import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Trophy, Star, Check, X } from 'lucide-react';
import type { GameConfig } from '../../App';

interface TrueFalseProps {
  config: GameConfig;
  onBack: () => void;
}

export function TrueFalse({ config, onBack }: TrueFalseProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
  const [gameOver, setGameOver] = useState(false);

  // Generate true/false equation
  const question = config.questions[currentQuestion];
  const displayedAnswer = Math.random() > 0.5 ? question.answer : question.answer + Math.floor(Math.random() * 10) - 5;
  const isCorrect = displayedAnswer === question.answer;
  const [equationIsCorrect] = useState(isCorrect);

  const handleAnswer = (answer: boolean) => {
    setSelectedAnswer(answer);
    setShowResult(true);

    if (answer === equationIsCorrect) {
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
    }, 1500);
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
          <h2 className="mb-4 text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-600">
            Game Complete!
          </h2>
          <div className="mb-6">
            <div className="text-6xl mb-2">{score}/{config.questions.length}</div>
            <p className="text-gray-600">Correct Answers</p>
          </div>
          <button
            onClick={onBack}
            className="w-full py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-xl hover:scale-105 transition-transform"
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

          <div className="flex items-center gap-6">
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

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ rotateY: 90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: -90, opacity: 0 }}
            className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-12"
          >
            <div className="text-center mb-12">
              <motion.p
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-gray-600 mb-6 text-xl"
              >
                Is this equation correct?
              </motion.p>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
                className="inline-block bg-gradient-to-r from-green-500 to-teal-500 text-white px-16 py-12 rounded-3xl text-7xl shadow-xl"
              >
                {question.question} = {displayedAnswer}
              </motion.div>
            </div>

            <div className="grid grid-cols-2 gap-8 max-w-2xl mx-auto">
              <motion.button
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                whileHover={!showResult ? { scale: 1.1, rotate: 5 } : {}}
                whileTap={!showResult ? { scale: 0.9 } : {}}
                onClick={() => !showResult && handleAnswer(true)}
                disabled={showResult}
                className={`py-12 rounded-3xl transition-all ${
                  showResult && selectedAnswer === true
                    ? equationIsCorrect
                      ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-2xl scale-110'
                      : 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-2xl'
                    : 'bg-gradient-to-r from-green-400 to-teal-400 text-white hover:shadow-2xl'
                }`}
              >
                <Check className="w-16 h-16 mx-auto mb-3" />
                <div className="text-3xl">TRUE</div>
              </motion.button>

              <motion.button
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                whileHover={!showResult ? { scale: 1.1, rotate: -5 } : {}}
                whileTap={!showResult ? { scale: 0.9 } : {}}
                onClick={() => !showResult && handleAnswer(false)}
                disabled={showResult}
                className={`py-12 rounded-3xl transition-all ${
                  showResult && selectedAnswer === false
                    ? !equationIsCorrect
                      ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-2xl scale-110'
                      : 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-2xl'
                    : 'bg-gradient-to-r from-red-400 to-pink-400 text-white hover:shadow-2xl'
                }`}
              >
                <X className="w-16 h-16 mx-auto mb-3" />
                <div className="text-3xl">FALSE</div>
              </motion.button>
            </div>

            {showResult && (
              <motion.div
                initial={{ scale: 0, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                className="text-center mt-8"
              >
                <div className={`inline-block px-8 py-4 rounded-2xl text-2xl text-white ${
                  selectedAnswer === equationIsCorrect
                    ? 'bg-gradient-to-r from-green-500 to-teal-500'
                    : 'bg-gradient-to-r from-red-500 to-pink-500'
                }`}>
                  {selectedAnswer === equationIsCorrect ? '✓ Correct!' : '✗ Incorrect!'}
                </div>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
