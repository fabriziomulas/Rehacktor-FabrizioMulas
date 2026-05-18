import { useLoaderData, Link } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";
import { useAuth } from "../context/UserContext";
import { supabase } from "../database/supabase";
import BodySection from "../components/BodySection";

export default function GameDetailPage() {
  const game = useLoaderData();
  const { user } = useAuth();
  const [isFavourite, setIsFavourite] = useState(false);
  const [profileId, setProfileId] = useState(null);

  const checkIfFavourite = useCallback(async () => {
    if (!user || !game) return;

    const gameId = Number(game.id);

    const { data, error } = await supabase
      .from("favourites")
      .select("*")
      .eq("profile_id", user.id)
      .eq("game_id", gameId);

    if (error) {
      console.error("Errore controllo preferiti:", error);
      return;
    }
    
    setIsFavourite(data && data.length > 0);
  }, [user, game]);

  useEffect(() => {
    if (user && game) {
      checkIfFavourite();
      setProfileId(user.id);
    }
  }, [user, game, checkIfFavourite]);

  if (!game) {
    return (
      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
        <div className="text-center">
          <h1 className="text-xl sm:text-2xl text-white">Gioco non trovato</h1>
          <Link to="/" className="text-purple-400 hover:text-pink-400 text-sm sm:text-base">
            Torna alla home
          </Link>
        </div>
      </div>
    );
  }

  const backgroundImage = game.background_image || "https://via.placeholder.com/1920x1080?text=No+Image";

  return (
    <div className="relative min-h-screen">
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      <div className="relative z-10 container mx-auto px-3 sm:px-4 py-4 sm:py-8">
        <Link to="/" className="text-purple-400 hover:text-pink-400 text-sm sm:text-base inline-block mb-4">
          ← Torna alla Home
        </Link>
        
        <div className="card bg-black/50 backdrop-blur-md shadow-xl mt-4 sm:mt-6 border border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 p-4 sm:p-6">
            <div>
              <img 
                src={backgroundImage} 
                alt={game.name}
                className="w-full rounded-lg shadow-lg border border-white/20"
              />
            </div>
            
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">{game.name}</h1>
              
              <div className="space-y-2 sm:space-y-3">
                <p className="text-gray-200 text-sm sm:text-base">
                  <span className="font-bold text-purple-400">⭐ Voto:</span> {game.rating?.toFixed(1) || "N/A"}/5
                </p>
                
                <p className="text-gray-200 text-sm sm:text-base">
                  <span className="font-bold text-purple-400"> Data di rilascio:</span> {game.released || "N/A"}
                </p>
                
                {game.metacritic && (
                  <p className="text-gray-200 text-sm sm:text-base">
                    <span className="font-bold text-purple-400"> Metacritic:</span> {game.metacritic}
                  </p>
                )}
                
                <p className="text-gray-200 text-sm sm:text-base">
                  <span className="font-bold text-purple-400"> Piattaforme:</span>{" "}
                  {game.platforms?.map(p => p.platform.name).join(", ") || "N/A"}
                </p>
                
                <p className="text-gray-200 text-sm sm:text-base">
                  <span className="font-bold text-purple-400"> Sviluppatori:</span>{" "}
                  {game.developers?.map(d => d.name).join(", ") || "N/A"}
                </p>
                
                {game.description_raw && (
                  <div className="mt-3 sm:mt-4">
                    <p className="font-bold text-purple-400 mb-2 text-sm sm:text-base"> Descrizione:</p>
                    <p className="text-gray-200 text-xs sm:text-sm leading-relaxed">
                      {game.description_raw.substring(0, 500)}...
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {profileId && (
          <BodySection
            game={game}
            profileId={profileId}
            isFavouriteProp={isFavourite}
            onFavouriteChange={setIsFavourite}
          />
        )}
      </div>
    </div>
  );
}