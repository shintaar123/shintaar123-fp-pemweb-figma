import { motion } from 'motion/react';
import { Play, Sparkles, Trophy, Star, Gamepad2, Brain, Zap } from 'lucide-react';

interface MenuScreenProps {
  onStartGenerator: () => void;
}

export function MenuScreen({ onStartGenerator }: MenuScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-8 overflow-hidden relative">
      {/* Floating Background Elements */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0],
        }}
        transition={{ repeat: Infinity, duration: 4, delay: 0 }}
        className="absolute top-20 left-10 text-6xl opacity-20"
      >
        ➕
      </motion.div>
      <motion.div
        animate={{
          y: [0, -30, 0],
          rotate: [0, -10, 0],
        }}
        transition={{ repeat: Infinity, duration: 5, delay: 0.5 }}
        className="absolute top-40 right-20 text-6xl opacity-20"
      >
        ➖
      </motion.div>
      <motion.div
        animate={{
          y: [0, -25, 0],
          rotate: [0, 15, 0],
        }}
        transition={{ repeat: Infinity, duration: 4.5, delay: 1 }}
        className="absolute bottom-32 left-32 text-6xl opacity-20"
      >
        ✖️
      </motion.div>
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, -5, 0],
        }}
        transition={{ repeat: Infinity, duration: 5.5, delay: 1.5 }}
        className="absolute bottom-40 right-40 text-6xl opacity-20"
      >
        ➗
      </motion.div>

      {/* Floating Stars */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.2, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 3 + i * 0.3,
            delay: i * 0.2,
          }}
          className="absolute text-yellow-300"
          style={{
            left: `${10 + i * 12}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
        >
          <Star className="w-6 h-6" fill="currentColor" />
        </motion.div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl w-full">
        {/* Logo and Title */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', duration: 1, bounce: 0.5 }}
          className="text-center mb-12"
        >
          {/* Animated Logo */}
          <motion.div
            animate={{
              rotate: [0, 10, -10, 10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="mb-6 inline-block"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
                className="absolute inset-0 bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 rounded-full blur-2xl opacity-60"
                style={{ width: '200px', height: '200px', margin: '-20px' }}
              />
              <div className="relative bg-white rounded-full p-8 shadow-2xl">
                <div className="text-8xl">🎮</div>
              </div>
            </div>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h1 className="mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600">
                Math Quest
              </span>
            </h1>
            <p className="text-white text-2xl mb-2">Fun & Interactive Math Games</p>
            <div className="flex items-center justify-center gap-3 text-white/80">
              <Brain className="w-6 h-6" />
              <span>Learn Math Through Play</span>
              <Sparkles className="w-6 h-6" />
            </div>
          </motion.div>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          {[
            { icon: Gamepad2, title: '10 Game Modes', desc: 'Unique gameplay styles', color: 'from-blue-500 to-cyan-500' },
            { icon: Zap, title: 'Interactive Fun', desc: 'Animations & effects', color: 'from-purple-500 to-pink-500' },
            { icon: Trophy, title: 'Track Progress', desc: 'Score & achievements', color: 'from-orange-500 to-red-500' },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.7 + index * 0.1, type: 'spring' }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${feature.color} mb-4 shadow-lg`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-2 text-gray-800">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Game Preview Icons */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1, type: 'spring' }}
          className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl mb-8"
        >
          <h3 className="text-center mb-6 text-gray-700">Choose from 10 exciting game templates!</h3>
          <div className="flex justify-center flex-wrap gap-4">
            {[
              { emoji: '📝', label: 'Quiz' },
              { emoji: '🔗', label: 'Match' },
              { emoji: '✓✗', label: 'True/False' },
              { emoji: '🎴', label: 'Memory' },
              { emoji: '🔨', label: 'Whack' },
              { emoji: '🎬', label: 'Gameshow' },
              { emoji: '🎈', label: 'Balloon' },
              { emoji: '🌀', label: 'Maze' },
              { emoji: '📊', label: 'Rank' },
              { emoji: '✈️', label: 'Airplane' },
            ].map((game, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ delay: 1.2 + index * 0.05 }}
                whileHover={{ scale: 1.2, rotate: 10 }}
                className="flex flex-col items-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center text-3xl shadow-lg mb-2">
                  {game.emoji}
                </div>
                <span className="text-sm text-gray-600">{game.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Start Button */}
        <motion.div
          initial={{ scale: 0, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ delay: 1.5, type: 'spring', bounce: 0.6 }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.1, boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}
            whileTap={{ scale: 0.95 }}
            onClick={onStartGenerator}
            className="group relative inline-flex items-center gap-4 px-12 py-6 bg-gradient-to-r from-green-500 via-teal-500 to-cyan-500 text-white rounded-full shadow-2xl overflow-hidden"
          >
            {/* Animated Background */}
            <motion.div
              animate={{
                x: ['-100%', '100%'],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                ease: 'linear',
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />

            {/* Button Content */}
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
            >
              <Play className="w-8 h-8" fill="currentColor" />
            </motion.div>
            <span className="text-3xl relative z-10">Start Creating Games!</span>
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1 }}
            >
              <Sparkles className="w-8 h-8" />
            </motion.div>
          </motion.button>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="mt-6 text-white/80 text-lg"
          >
            Customize your quiz and pick your favorite game mode
          </motion.p>
        </motion.div>
      </div>

      {/* Bottom Decoration */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/10 to-transparent pointer-events-none"
      />
    </div>
  );
}
