import { useLoaderData } from "react-router-dom";
import GameCard from "../components/GameCard.jsx";

export default function Homepage() {
  const games = useLoaderData();

  if (!games || games.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg text-purple-500"></span>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
      <div className="card bg-gradient-to-r from-purple-800 to-indigo-900 shadow-xl mb-6 sm:mb-12">
        <div className="card-body text-center py-4 sm:py-8">
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-electro font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-400">
            GIOCHI DELL'ANNO
          </h1>
          <p className="text-gray-300 mt-2 text-xs sm:text-sm md:text-base">
            Scopri i titoli più giocati e recensiti della community
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {games.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
}