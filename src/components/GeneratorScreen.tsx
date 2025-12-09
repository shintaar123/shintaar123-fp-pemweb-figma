import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Plus, Minus, X, Divide, Play, ArrowLeft } from 'lucide-react';
import type { GameTemplate, GameConfig } from '../App';

interface GeneratorScreenProps {
  onStartGame: (template: GameTemplate, config: GameConfig) => void;
  onBack: () => void;
}

const templates = [
  { id: 'quiz' as GameTemplate, name: 'Quiz', description: 'Standard multiple choice', icon: '📝', color: 'from-blue-400 to-cyan-400' },
  { id: 'matchup' as GameTemplate, name: 'Match up', description: 'Match pairs together', icon: '🔗', color: 'from-purple-400 to-pink-400' },
  { id: 'truefalse' as GameTemplate, name: 'True or false', description: 'Binary choice questions', icon: '✓✗', color: 'from-green-400 to-teal-400' },
  { id: 'findmatch' as GameTemplate, name: 'Find the match', description: 'Memory card game', icon: '🎴', color: 'from-yellow-400 to-orange-400' },
  { id: 'whackamole' as GameTemplate, name: 'Whack-a-mole', description: 'Whack the correct answer', icon: '🔨', color: 'from-red-400 to-pink-400' },
  { id: 'gameshow' as GameTemplate, name: 'Gameshow quiz', description: 'TV-style gameshow', icon: '🎬', color: 'from-indigo-400 to-purple-400' },
  { id: 'balloonpop' as GameTemplate, name: 'Balloon pop', description: 'Pop the right balloon', icon: '🎈', color: 'from-pink-400 to-rose-400' },
  { id: 'mazechase' as GameTemplate, name: 'Maze chase', description: 'Navigate the maze', icon: '🌀', color: 'from-teal-400 to-cyan-400' },
  { id: 'rankorder' as GameTemplate, name: 'Rank order', description: 'Sort from smallest to largest', icon: '📊', color: 'from-orange-400 to-red-400' },
  { id: 'airplane' as GameTemplate, name: 'Airplane', description: 'Shoot flying planes', icon: '✈️', color: 'from-sky-400 to-blue-400' },
];

export function GeneratorScreen({ onStartGame, onBack }: GeneratorScreenProps) {
  const [operation, setOperation] = useState<string>('addition');
  const [difficulty, setDifficulty] = useState<string>('easy');
  const [numQuestions, setNumQuestions] = useState<number>(5);
  const [selectedTemplate, setSelectedTemplate] = useState<GameTemplate | null>(null);

  const generateQuestions = () => {
    const questions = [];
    const range = difficulty === 'easy' ? 10 : difficulty === 'medium' ? 20 : 50;

    for (let i = 0; i < numQuestions; i++) {
      const a = Math.floor(Math.random() * range) + 1;
      const b = Math.floor(Math.random() * range) + 1;
      let question = '';
      let answer = 0;

      switch (operation) {
        case 'addition':
          question = `${a} + ${b}`;
          answer = a + b;
          break;
        case 'subtraction':
          question = `${Math.max(a, b)} - ${Math.min(a, b)}`;
          answer = Math.max(a, b) - Math.min(a, b);
          break;
        case 'multiplication':
          const mult1 = Math.floor(Math.random() * 12) + 1;
          const mult2 = Math.floor(Math.random() * 12) + 1;
          question = `${mult1} × ${mult2}`;
          answer = mult1 * mult2;
          break;
        case 'division':
          const divisor = Math.floor(Math.random() * 12) + 1;
          const quotient = Math.floor(Math.random() * 12) + 1;
          const dividend = divisor * quotient;
          question = `${dividend} ÷ ${divisor}`;
          answer = quotient;
          break;
        default:
          question = `${a} + ${b}`;
          answer = a + b;
      }

      // Generate wrong options for quiz-style games
      const options = [answer];
      while (options.length < 4) {
        const wrongAnswer = answer + Math.floor(Math.random() * 20) - 10;
        if (wrongAnswer > 0 && !options.includes(wrongAnswer)) {
          options.push(wrongAnswer);
        }
      }
      options.sort(() => Math.random() - 0.5);

      questions.push({ question, answer, options });
    }

    return questions;
  };

  const handleStartGame = () => {
    if (!selectedTemplate) return;

    const questions = generateQuestions();
    const config: GameConfig = {
      questions,
      operation,
      difficulty,
    };

    onStartGame(selectedTemplate, config);
  };

  return (
    <div className="min-h-screen p-8 relative">
      {/* Back Button */}
      <motion.button
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={onBack}
        className="absolute top-8 left-8 flex items-center gap-2 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Menu</span>
      </motion.button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.6 }}
            className="inline-flex items-center gap-3 bg-white/90 backdrop-blur-sm px-8 py-4 rounded-full shadow-xl mb-6"
          >
            <Sparkles className="w-8 h-8 text-yellow-500" />
            <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
              Math Quiz Generator
            </h1>
            <Sparkles className="w-8 h-8 text-yellow-500" />
          </motion.div>
          <p className="text-white/90">Create fun and interactive math games!</p>
        </div>

        {/* Settings Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 mb-8"
        >
          <h2 className="mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            Quiz Settings
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Operation Selection */}
            <div>
              <label className="block mb-3 text-gray-700">Operation</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: 'addition', icon: Plus, label: 'Add' },
                  { value: 'subtraction', icon: Minus, label: 'Subtract' },
                  { value: 'multiplication', icon: X, label: 'Multiply' },
                  { value: 'division', icon: Divide, label: 'Divide' },
                ].map(({ value, icon: Icon, label }) => (
                  <button
                    key={value}
                    onClick={() => setOperation(value)}
                    className={`flex items-center justify-center gap-2 p-3 rounded-xl transition-all ${
                      operation === value
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty Selection */}
            <div>
              <label className="block mb-3 text-gray-700">Difficulty</label>
              <div className="flex flex-col gap-2">
                {['easy', 'medium', 'hard'].map((level) => (
                  <button
                    key={level}
                    onClick={() => setDifficulty(level)}
                    className={`p-3 rounded-xl capitalize transition-all ${
                      difficulty === level
                        ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-lg scale-105'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* Number of Questions */}
            <div>
              <label className="block mb-3 text-gray-700">Number of Questions</label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setNumQuestions(Math.max(3, numQuestions - 1))}
                  className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-400 to-red-400 text-white shadow-lg hover:scale-110 transition-transform"
                >
                  -
                </button>
                <div className="flex-1 text-center bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl p-4 shadow-lg">
                  {numQuestions}
                </div>
                <button
                  onClick={() => setNumQuestions(Math.min(20, numQuestions + 1))}
                  className="w-12 h-12 rounded-full bg-gradient-to-r from-green-400 to-teal-400 text-white shadow-lg hover:scale-110 transition-transform"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Output Templates */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8"
        >
          <h2 className="mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">
            Output Template
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            {templates.map((template, index) => (
              <motion.button
                key={template.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedTemplate(template.id)}
                className={`relative p-6 rounded-2xl transition-all overflow-hidden group ${
                  selectedTemplate === template.id
                    ? 'ring-4 ring-purple-500 shadow-2xl'
                    : 'hover:shadow-xl'
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${template.color} opacity-90`} />
                <div className="relative z-10">
                  <div className="text-4xl mb-2">{template.icon}</div>
                  <h3 className="text-white mb-1">{template.name}</h3>
                  <p className="text-white/80 text-sm">{template.description}</p>
                </div>
                {selectedTemplate === template.id && (
                  <motion.div
                    layoutId="selected-indicator"
                    className="absolute top-2 right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center"
                  >
                    <div className="w-3 h-3 bg-purple-500 rounded-full" />
                  </motion.div>
                )}
              </motion.button>
            ))}
          </div>

          {/* Start Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStartGame}
            disabled={!selectedTemplate}
            className={`w-full py-4 rounded-2xl shadow-xl transition-all flex items-center justify-center gap-3 ${
              selectedTemplate
                ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white cursor-pointer'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <Play className="w-6 h-6" />
            <span>Start Game</span>
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
}