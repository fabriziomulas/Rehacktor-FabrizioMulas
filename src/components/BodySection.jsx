import { useState, useEffect } from "react";
import { supabase } from "../database/supabase";

export default function BodySection({ game, profileId, isFavouriteProp, onFavouriteChange }) {
  
  const [isFavourite, setIsFavourite] = useState(isFavouriteProp);
  const [reviewText, setReviewText] = useState("");
  const [reviews, setReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setIsFavourite(isFavouriteProp);
  }, [isFavouriteProp]);

  const loadReviews = async () => {
    if (!game || !game.id) return;
    
    setLoadingReviews(true);
    
    const gameId = Number(game.id);
    
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .eq("game_id", gameId)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Errore caricamento recensioni:", error);
      setLoadingReviews(false);
      return;
    }

    setReviews(data || []);
    setLoadingReviews(false);
  };

  useEffect(() => {
    loadReviews();
  }, [game]);

  const addReview = async () => {
    if (!profileId || !reviewText.trim()) return;

    setSubmitting(true);
    
    const gameId = Number(game.id);
    
    const { error } = await supabase
      .from("reviews")
      .insert([
        {
          profile_id: profileId,
          game_id: gameId,
          description: reviewText.trim(),
        },
      ]);

    if (error) {
      console.error("Errore aggiunta recensione:", error);
      setSubmitting(false);
      return;
    }

    setReviewText("");
    setSubmitting(false);
    loadReviews();
  };

  const addToFavourites = async () => {
    if (!profileId) return;

    const gameId = Number(game.id);

    const { error } = await supabase
      .from("favourites")
      .insert([
        {
          profile_id: profileId,
          game_id: gameId,
          game_name: game.name,
        },
      ]);

    if (error) return;
 
    setIsFavourite(true);
    if (onFavouriteChange) onFavouriteChange(true);
  };

  const removeFromFavourites = async () => {
    if (!profileId) return;

    const gameId = Number(game.id);

    const { error } = await supabase
      .from("favourites")
      .delete()
      .eq("profile_id", profileId)
      .eq("game_id", gameId);

    if (error) return;

    setIsFavourite(false);
    if (onFavouriteChange) onFavouriteChange(false);
  };

  return (
    <div className="mt-8 space-y-8">
      
      <div className="bg-gray-800/50 rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-4"> Preferiti</h3>
        
        <button
          onClick={isFavourite ? removeFromFavourites : addToFavourites}
          className="flex items-center gap-3 px-6 py-3 rounded-xl font-semibold transition-all duration-200 text-xl"
        >
          {isFavourite ? (
            <>
              <span className="text-red-500 text-2xl">❤️</span>
              <span className="text-red-400">Rimuovi dai preferiti</span>
            </>
          ) : (
            <>
              <span className="text-gray-400 text-2xl">🤍</span>
              <span className="text-white">Aggiungi ai preferiti</span>
            </>
          )}
        </button>
      </div>
      <div className="bg-gray-800/50 rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-4"> Recensioni</h3>
        
        <div className="mb-6">
          <textarea
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            placeholder="Scrivi la tua recensione..."
            rows="3"
            className="w-full p-4 rounded-xl bg-gray-700/50 border border-gray-600 text-white placeholder:text-gray-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
          />
          <button
            onClick={addReview}
            disabled={!reviewText.trim() || submitting}
            className="mt-3 px-6 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:from-purple-700 hover:to-pink-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? "Invio in corso..." : "Invia recensione"}
          </button>
        </div>

        <div className="space-y-4">
          {loadingReviews ? (
            <p className="text-gray-400 text-center py-4">Caricamento recensioni...</p>
          ) : reviews.length === 0 ? (
            <p className="text-gray-400 text-center py-4">
              Nessuna recensione per questo gioco. Sii il primo a recensire!
            </p>
          ) : (
            reviews.map((review) => (
              <div key={review.id} className="bg-gray-700/30 rounded-lg p-4">
                <p className="text-gray-300 text-sm">{review.description}</p>
                <p className="text-gray-500 text-xs mt-2">
                  {review.created_at
                    ? new Date(review.created_at).toLocaleDateString("it-IT")
                    : "Data sconosciuta"}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}