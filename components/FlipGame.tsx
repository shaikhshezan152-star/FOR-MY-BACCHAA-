
import React, { useState, useEffect } from 'react';
import { Card as CardType } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

const EMOJIS = ['💌', '🎬', '🐻', '🌸'];

interface FlipGameProps {
  onComplete: () => void;
}

const FlipGame: React.FC<FlipGameProps> = ({ onComplete }) => {
  const [cards, setCards] = useState<CardType[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [isWon, setIsWon] = useState(false);

  useEffect(() => {
    const doubled = [...EMOJIS, ...EMOJIS];
    const shuffled = doubled
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(shuffled);
  }, []);

  const handleCardClick = (index: number) => {
    if (flippedIndices.length === 2 || cards[index].isFlipped || cards[index].isMatched) return;
    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);
    setFlippedIndices([...flippedIndices, index]);
  };

  useEffect(() => {
    if (flippedIndices.length === 2) {
      const [idx1, idx2] = flippedIndices;
      if (cards[idx1].emoji === cards[idx2].emoji) {
        const newCards = [...cards];
        newCards[idx1].isMatched = true;
        newCards[idx2].isMatched = true;
        setCards(newCards);
        setFlippedIndices([]);
        if (newCards.every(c => c.isMatched)) setIsWon(true);
      } else {
        setTimeout(() => {
          const newCards = [...cards];
          newCards[idx1].isFlipped = false;
          newCards[idx2].isFlipped = false;
          setCards(newCards);
          setFlippedIndices([]);
        }, 800);
      }
    }
  }, [flippedIndices, cards]);

  return (
    <div className="w-full max-w-sm mx-auto text-center">
      <h2 className="font-pacifico text-2xl text-rose-600 mb-6 drop-shadow-sm">Match the Pairs 💖</h2>
      
      <div className="grid grid-cols-4 gap-2.5 sm:gap-4 mb-8">
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            whileTap={{ scale: 0.9 }}
            className="aspect-square cursor-pointer perspective-1000"
            onClick={() => handleCardClick(index)}
          >
            <motion.div
              initial={false}
              animate={{ rotateY: card.isFlipped || card.isMatched ? 180 : 0 }}
              transition={{ duration: 0.4, type: 'spring', stiffness: 260, damping: 20 }}
              className="relative w-full h-full preserve-3d"
            >
              <div className="absolute inset-0 bg-white/50 border-2 border-rose-100 rounded-2xl flex flex-col items-center justify-center shadow-lg backface-hidden">
                 <span className="text-xl">💗</span>
              </div>
              
              <div 
                className={`absolute inset-0 rounded-2xl flex items-center justify-center text-3xl shadow-xl border-2 backface-hidden rotate-y-180 ${
                  card.isMatched ? 'bg-green-50 border-green-200' : 'bg-rose-50 border-rose-200'
                }`}
              >
                {card.emoji}
                {card.isMatched && (
                  <motion.div 
                    initial={{ scale: 0 }} 
                    animate={{ scale: 1.5, opacity: 0 }} 
                    transition={{ duration: 0.5 }}
                    className="absolute text-rose-500"
                  >
                    ❤️
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {isWon && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={onComplete}
            className="w-full bg-rose-500 text-white py-4 rounded-3xl font-black uppercase tracking-widest shadow-2xl border-b-4 border-rose-700"
          >
            Why Shezii Loves You 💖
          </motion.button>
        )}
      </AnimatePresence>

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </div>
  );
};

export default FlipGame;
