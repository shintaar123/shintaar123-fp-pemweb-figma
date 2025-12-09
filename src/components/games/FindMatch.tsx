import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Trophy, Star } from 'lucide-react';
import type { GameConfig } from '../../App';

interface FindMatchProps {
  config: GameConfig;
  onBack: () => void;
}

interface Card {
  id: string;
  content: string;
  type: 'question' | 'answer';
  pairId: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export function FindMatch({ config, onBack }: FindMatchProps) {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    const initialCards: Card[] = [];
    config.questions.slice(0, 6).forEach((q, i) => {
      initialCards.push({
        id: `q-${i}`,
        content: q.question,
        type: 'question',
        pairId: `pair-${i}`,
        isFlipped: false,
        isMatched: false,
      });
      initialCards.push({
        id: `a-${i}`,
        content: q.answer.toString(),
        type: 'answer',
        pairId: `pair-${i}`,
        isFlipped: false,
        isMatched: false,
      });
    });
    setCards(initialCards.sort(() => Math.random() - 0.5));
  }, [config]);

  const handleCardClick = (id: string) => {
    if (flippedCards.length >= 2) return;
    
    const card = cards.find((c) => c.id === id);
    if (!card || card.isFlipped || card.isMatched) return;

    const newFlippedCards = [...flippedCards, id];
    setFlippedCards(newFlippedCards);

    setCards(cards.map((c) => (c.id === id ? { ...c, isFlipped: true } : c)));

    if (newFlippedCards.length === 2) {
      setMoves(moves + 1);
      const [firstId, secondId] = newFlippedCards;
      const firstCard = cards.find((c) => c.id === firstId);
      const secondCard = cards.find((c) => c.id === secondId);

      if (firstCard && secondCard && firstCard.pairId === secondCard.pairId) {
        setTimeout(() => {
          setCards(cards.map((c) =>
            c.id === firstId || c.id === secondId ? { ...c, isMatched: true } : c
          ));
          setScore(score + 1);
          setFlippedCards([]);

          const allMatched = cards.every((c) => c.id === firstId || c.id === secondId || c.isMatched);
          if (allMatched) {
            setTimeout(() => setGameOver(true), 1000);
          }
        }, 600);
      } else {
        setTimeout(() => {
          setCards(cards.map((c) =>
            newFlippedCards.includes(c.id) ? { ...c, isFlipped: false } : c
          ));
          setFlippedCards([]);
        }, 1000);
      }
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
          <h2 className="mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-orange-600">
            All Matched!
          </h2>
          <div className="mb-6">
            <div className="text-6xl mb-2">🎉</div>
            <p className="text-gray-600">Completed in {moves} moves!</p>
          </div>
          <button
            onClick={onBack}
            className="w-full py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-xl hover:scale-105 transition-transform"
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

          <div className="flex items-center gap-4">
            <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
              <span className="text-gray-600">Moves: </span>
              <span>{moves}</span>
            </div>
            <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-400 px-6 py-3 rounded-full shadow-lg text-white">
              <Star className="w-5 h-5" />
              <span>{score}</span>
            </div>
          </div>
        </div>

        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8">
          <h2 className="text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-orange-600">
            Find the Matching Pairs!
          </h2>

          <div className="grid grid-cols-4 gap-4">
            {cards.map((card, index) => (
              <motion.div
                key={card.id}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => handleCardClick(card.id)}
                className="cursor-pointer"
                style={{ perspective: '1000px' }}
              >
                <motion.div
                  animate={{ rotateY: card.isFlipped || card.isMatched ? 180 : 0 }}
                  transition={{ duration: 0.4 }}
                  className="relative w-full aspect-square"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Card Back */}
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-400 rounded-2xl shadow-lg flex items-center justify-center"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <div className="text-6xl">🎴</div>
                  </div>

                  {/* Card Front */}
                  <div
                    className={`absolute inset-0 rounded-2xl shadow-lg flex items-center justify-center p-4 ${
                      card.isMatched
                        ? 'bg-gradient-to-br from-green-400 to-teal-400'
                        : card.type === 'question'
                        ? 'bg-gradient-to-br from-pink-400 to-rose-400'
                        : 'bg-gradient-to-br from-yellow-400 to-orange-400'
                    } text-white`}
                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                  >
                    <div className="text-2xl text-center break-words">
                      {card.content}
                      {card.isMatched && <div className="text-4xl mt-2">✓</div>}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
