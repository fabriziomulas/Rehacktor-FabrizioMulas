import { useLoaderData, Link } from "react-router-dom";
import GameCard from "../components/GameCard.jsx";

export default function GenrePage() {
  const games = useLoaderData();
  const genreSlug = window.location.pathname.split("/genre/")[1];
  
  const genreNames = {
    "action": "Azione",
    "rpg": "GDR",
    "racing": "Corse",
    "fps": "Sparatutto"
  };
  
  const genreDisplay = genreNames[genreSlug] || genreSlug;

  return (
    <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
      <div className="mb-6 sm:mb-8">
        <Link to="/" className="text-purple-400 hover:text-pink-400 text-sm sm:text-base">
          ← Torna alla Home
        </Link>
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mt-3 sm:mt-4 text-white">
          {genreDisplay}
        </h1>
        <p className="text-gray-400 mt-2 text-sm sm:text-base">
          Trovati {games?.length || 0} Giochi
        </p>
      </div>

      {games && games.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {games.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      ) : (
        <div className="text-center py-8 sm:py-12">
          <p className="text-gray-400 text-base sm:text-lg">
            Nessun gioco trovato per questo genere
          </p>
        </div>
      )}
    </div>
  );
}