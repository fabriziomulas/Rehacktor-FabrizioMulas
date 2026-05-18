import { useLoaderData, Link } from "react-router-dom";
import GameCard from "../components/GameCard.jsx";

export default function SearchPage() {
  const games = useLoaderData();
  const searchTerm = decodeURIComponent(window.location.pathname.split("/search/")[1]);

  if (!games) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg text-purple-500"></span>
      </div>
    );
  }

  if (games.length === 0) {
    return (
      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
        <Link to="/" className="text-purple-400 hover:text-pink-400 text-sm sm:text-base">
          ← Torna alla Home
        </Link>
        <div className="text-center py-8 sm:py-12">
          <p className="text-gray-400 text-base sm:text-lg">
            Nessun gioco trovato per "{searchTerm}"
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
      <div className="mb-6 sm:mb-8">
        <Link to="/" className="text-purple-400 hover:text-pink-400 text-sm sm:text-base">
          ← Torna alla Home
        </Link>
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mt-3 sm:mt-4 text-white">
          Risultati per: "{searchTerm}"
        </h1>
        <p className="text-gray-400 mt-2 text-sm sm:text-base">
          Trovati {games.length} giochi
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {games.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
}