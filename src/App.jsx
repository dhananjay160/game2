import { useEffect, useState } from "react";

const EMOJIS = ["🍎", "🍌", "⭐", "🍇", "🍒", "🍉"];

export default function MemoryCardGame() {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [disabled, setDisabled] = useState(false);

  // Initialize cards
  const initCards = () => {
    const duplicated = [...EMOJIS, ...EMOJIS]; // 6 pairs
    const shuffled = duplicated
      .map((emoji) => ({ emoji, id: Math.random() }))
      .sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setDisabled(false);
  };

  useEffect(() => {
    initCards();
  }, []);

  const handleFlip = (index) => {
    if (disabled) return;
    if (flipped.includes(index) || matched.includes(cards[index].id)) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setDisabled(true);
      setMoves((m) => m + 1);

      const [first, second] = newFlipped;
      if (cards[first].emoji === cards[second].emoji) {
        setMatched((prev) => [...prev, cards[first].id, cards[second].id]);
      }

      setTimeout(() => {
        setFlipped([]);
        setDisabled(false);
      }, 800);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-100 to-green-300 flex flex-col items-center p-4">
      <h1 className="text-4xl font-extrabold mt-4 text-gray-800 drop-shadow-lg">
        🃏 Memory Card Game
      </h1>

      <p className="mt-3 text-xl text-gray-700">Moves: {moves}</p>

      <div className="grid grid-cols-4 gap-4 mt-5">
        {cards.map((card, index) => {
          const isFlipped =
            flipped.includes(index) || matched.includes(card.id);
          return (
            <div
              key={index}
              onClick={() => handleFlip(index)}
              className={`w-20 h-20 md:w-24 md:h-24 bg-white rounded-lg shadow-lg flex items-center justify-center text-3xl cursor-pointer select-none transform transition-transform duration-300 ${
                isFlipped ? "rotate-y-180 bg-yellow-200" : "bg-blue-300"
              }`}
            >
              {isFlipped ? card.emoji : "❓"}
            </div>
          );
        })}
      </div>

      <button
        onClick={initCards}
        className="mt-5 px-6 py-2 rounded bg-gray-500 text-white hover:bg-gray-600 transition duration-200"
      >
        Restart
      </button>

      <p className="mt-4 text-gray-600">
        💡 Tip: Match the same emojis to train memory!
      </p>
    </div>
  );
}
