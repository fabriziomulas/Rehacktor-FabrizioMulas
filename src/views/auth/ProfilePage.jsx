import { useState, useEffect } from "react";
import { useAuth } from "../../context/UserContext";
import { Link } from "react-router-dom";
import routes from "../../router/routes";
import { supabase } from "../../database/supabase";
import defaultAvatar from "../../assets/default-avatar.png";

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const [avatarUrl, setAvatarUrl] = useState(null);
  const [favourites, setFavourites] = useState([]);
  const [loadingFavourites, setLoadingFavourites] = useState(true);

  
  const downloadAvatar = async () => {
    if (!user?.user_metadata?.avatar_url) return;
    
    try {
      const { data, error } = await supabase.storage
        .from("avatars")
        .download(user.user_metadata.avatar_url.split("/avatars/")[1]);

      if (error) throw error;

      const url = URL.createObjectURL(data);
      setAvatarUrl(url);
    } catch (error) {
      console.error("Errore nel download dell'avatar:", error);
      setAvatarUrl(null);
    }
  };

  // Funzione per prendere i giochi preferiti dell'utente
  const getFavourites = async () => {
    if (!user) return;
    
    setLoadingFavourites(true);
    
    const { data, error } = await supabase
      .from("favourites")
      .select("*")
      .eq("profile_id", user.id);

    if (error) {
      console.error("Errore recupero preferiti:", error);
      setLoadingFavourites(false);
      return;
    }

    console.log("🎮 Giochi preferiti trovati:", data);
    setFavourites(data || []);
    setLoadingFavourites(false);
  };

  
  useEffect(() => {
    if (user?.user_metadata?.avatar_url) {
      downloadAvatar();
    }
    if (user) {
      getFavourites();
    }
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="text-white">Caricamento...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-3 sm:px-4">
        <div className="text-center">
          <p className="text-gray-400 mb-4 text-sm sm:text-base">Devi effettuare il login per visualizzare il profilo.</p>
          <Link to={routes.login} className="btn bg-gradient-to-r from-purple-600 to-pink-600 border-0 text-white">
            Vai al Login
          </Link>
        </div>
      </div>
    );
  }

  const username = user.user_metadata?.username || user.email?.split('@')[0] || "Utente";
  const email = user.email;
  const createdAt = user.created_at ? new Date(user.created_at).toLocaleDateString('it-IT') : "N/A";
  const birthDate = user.user_metadata?.birthDate ? new Date(user.user_metadata.birthDate).toLocaleDateString('it-IT') : "Non specificata";

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-3 sm:px-4 py-8 sm:py-12">
      <div className="w-full max-w-2xl">
        
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg mb-4 overflow-hidden">
            <img 
              src={avatarUrl || defaultAvatar} 
              alt="Avatar" 
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Il mio profilo
          </h2>
          <p className="text-gray-400 mt-2 text-sm sm:text-base">Gestisci i tuoi dati personali</p>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-700 p-5 sm:p-8">
          <div className="space-y-4 sm:space-y-5">

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                 Nome utente
              </label>
              <div className="w-full px-4 py-3 rounded-xl bg-gray-700/50 border border-gray-600 text-white text-sm sm:text-base">
                {username}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                 Email
              </label>
              <div className="w-full px-4 py-3 rounded-xl bg-gray-700/50 border border-gray-600 text-white text-sm sm:text-base">
                {email}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                 Data di nascita
              </label>
              <div className="w-full px-4 py-3 rounded-xl bg-gray-700/50 border border-gray-600 text-white text-sm sm:text-base">
                {birthDate}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                 Data registrazione
              </label>
              <div className="w-full px-4 py-3 rounded-xl bg-gray-700/50 border border-gray-600 text-white text-sm sm:text-base">
                {createdAt}
              </div>
            </div>

            {/* SEZIONE GIOCHI PREFERITI - AGGIUNTA */}
            {!loadingFavourites && favourites.length > 0 && (
              <div className="pt-4 border-t border-gray-700">
                <h3 className="text-lg font-bold text-white mb-4">🎮 Giochi Preferiti</h3>
                <div className="flex flex-wrap gap-3">
                  {favourites.map((fav) => (
                    <Link
                      key={fav.id}
                      to={`/game/${fav.game_id}`}
                      className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500 text-purple-300 hover:from-purple-600 hover:to-pink-600 hover:text-white transition-all text-sm"
                    >
                      {fav.game_name}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {!loadingFavourites && favourites.length === 0 && (
              <div className="pt-4 border-t border-gray-700">
                <p className="text-gray-400 text-sm text-center py-2">
                  🤍 Non hai ancora giochi preferiti. Aggiungili dalla pagina di dettaglio!
                </p>
              </div>
            )}

            <div className="pt-4 flex flex-col gap-3">
              <Link 
                to={routes.profileSettings}
                className="w-full inline-block text-center py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold shadow-lg transition-all duration-200 text-sm sm:text-base"
              >
                 Modifica Profilo
              </Link>
              <Link 
                to={routes.home} 
                className="w-full inline-block text-center py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold shadow-lg transition-all duration-200 text-sm sm:text-base"
              >
                 Torna alla Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}