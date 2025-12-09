import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Trophy, Star } from 'lucide-react';
import type { GameConfig } from '../../App';

interface MatchUpProps {
  config: GameConfig;
  onBack: () => void;
}

interface Pair {
  question: string;
  answer: number;
  id: string;
}

export function MatchUp({ config, onBack }: MatchUpProps) {
  const [pairs, setPairs] = useState<Pair[]>([]);
  const [questions, setQuestions] = useState<Pair[]>([]);
  const [answers, setAnswers] = useState<Pair[]>([]);
  const [selectedQuestion, setSelectedQuestion] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    const initialPairs = config.questions.slice(0, 6).map((q, i) => ({
      question: q.question,
      answer: q.answer,
      id: `pair-${i}`,
    }));
    setPairs(initialPairs);
    setQuestions([...initialPairs]);
    setAnswers([...initialPairs].sort(() => Math.random() - 0.5));
  }, [config]);

  const handleQuestionClick = (id: string) => {
    if (matched.includes(id)) return;
    setSelectedQuestion(id);
  };

  const handleAnswerClick = (answerId: string) => {
    if (!selectedQuestion || matched.includes(answerId)) return;

    const questionPair = pairs.find((p) => p.id === selectedQuestion);
    const answerPair = pairs.find((p) => p.id === answerId);

    if (questionPair && answerPair && questionPair.id === answerPair.id) {
      setMatched([...matched, selectedQuestion]);
      setScore(score + 1);
      setSelectedQuestion(null);

      if (matched.length + 1 === pairs.length) {
        setTimeout(() => setGameOver(true), 1000);
      }
    } else {
      setTimeout(() => setSelectedQuestion(null), 500);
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
          <h2 className="mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
            All Matched!
          </h2>
          <div className="mb-6">
            <div className="text-6xl mb-2">🎉</div>
            <p className="text-gray-600">Great job matching all pairs!</p>
          </div>
          <button
            onClick={onBack}
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:scale-105 transition-transform"
          >
            New Game
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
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

          <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-400 px-6 py-3 rounded-full shadow-lg text-white">
            <Star className="w-5 h-5" />
            <span>{score} / {pairs.length}</span>
          </div>
        </div>

        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8">
          <h2 className="text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
            Click pairs to match questions with answers!
          </h2>

          <div className="grid grid-cols-2 gap-8">
            {/* Questions Column */}
            <div className="space-y-4">
              <h3 className="text-center text-gray-700 mb-4">Questions</h3>
              {questions.map((pair) => (
                <motion.button
                  key={`q-${pair.id}`}
                  whileHover={!matched.includes(pair.id) ? { scale: 1.05 } : {}}
                  whileTap={!matched.includes(pair.id) ? { scale: 0.95 } : {}}
                  onClick={() => handleQuestionClick(pair.id)}
                  className={`w-full py-6 px-8 rounded-2xl text-2xl transition-all ${
                    matched.includes(pair.id)
                      ? 'bg-gradient-to-r from-green-400 to-teal-400 text-white scale-95 opacity-50'
                      : selectedQuestion === pair.id
                      ? 'bg-gradient-to-r from-yellow-400 to-orange-400 text-white shadow-xl ring-4 ring-yellow-300'
                      : 'bg-gradient-to-r from-blue-400 to-purple-400 text-white hover:shadow-xl'
                  }`}
                >
                  {pair.question}
                  {matched.includes(pair.id) && ' ✓'}
                </motion.button>
              ))}
            </div>

            {/* Answers Column */}
            <div className="space-y-4">
              <h3 className="text-center text-gray-700 mb-4">Answers</h3>
              {answers.map((pair) => (
                <motion.button
                  key={`a-${pair.id}`}
                  whileHover={!matched.includes(pair.id) && selectedQuestion ? { scale: 1.05 } : {}}
                  whileTap={!matched.includes(pair.id) && selectedQuestion ? { scale: 0.95 } : {}}
                  onClick={() => handleAnswerClick(pair.id)}
                  className={`w-full py-6 px-8 rounded-2xl text-2xl transition-all ${
                    matched.includes(pair.id)
                      ? 'bg-gradient-to-r from-green-400 to-teal-400 text-white scale-95 opacity-50'
                      : selectedQuestion
                      ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white hover:shadow-xl'
                      : 'bg-gray-200 text-gray-400'
                  }`}
                  disabled={!selectedQuestion}
                >
                  {pair.answer}
                  {matched.includes(pair.id) && ' ✓'}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
