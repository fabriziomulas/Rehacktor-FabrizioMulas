
export async function getGames() {
  try {
    const API_KEY = import.meta.env.VITE_RAWG_API_KEY;
    const response = await fetch(
      `https://api.rawg.io/api/games?key=${API_KEY}&page_size=20&ordering=-rating`
    );
    
    if (!response.ok) {
      throw new Error("Errore nel caricamento dei giochi");
    }
    
    const data = await response.json();
    
    return data.results;
  } catch (error) {
    console.error("Errore API:", error);
    return [];
  }
}


export async function getSearchedGames({ params }) {
  const searchTerm = params.slug?.toLowerCase() || "";
  
  try {
    const API_KEY = import.meta.env.VITE_RAWG_API_KEY;
    const response = await fetch(
      `https://api.rawg.io/api/games?key=${API_KEY}&search=${encodeURIComponent(searchTerm)}&page_size=20`
    );
    
    if (!response.ok) {
      throw new Error("Errore nella ricerca");
    }
    
    const data = await response.json();
    
    return data.results;
  } catch (error) {
    console.error("Errore ricerca:", error);
    return [];
  }
}

export async function getGamesByGenre({ params }) {
  const genreSlug = params.slug?.toLowerCase() || "";
  
  const genreMap = {
    "action": 4,      
    "rpg": 5,         
    "racing": 2,      
    "fps": 5,         
    "adventure": 3,   
    "strategy": 10,   
    "puzzle": 7,      
    "indie": 14,      
    "horror": 19     
  };
  
  const genreId = genreMap[genreSlug] || 4; 
  
  try {
    const API_KEY = import.meta.env.VITE_RAWG_API_KEY;
    const response = await fetch(
      `https://api.rawg.io/api/games?key=${API_KEY}&genres=${genreId}&page_size=20`
    );
    
    if (!response.ok) {
      throw new Error("Errore nel caricamento per genere");
    }
    
    const data = await response.json();
    
    return data.results;
  } catch (error) {
    console.error("Errore genere:", error);
    return [];
  }
}


export async function getGameById({ params }) {
  const { id } = params;
  
  try {
    const API_KEY = import.meta.env.VITE_RAWG_API_KEY;
    const response = await fetch(
      `https://api.rawg.io/api/games/${id}?key=${API_KEY}`
    );
    
    if (!response.ok) {
      throw new Error("Errore nel caricamento del gioco");
    }
    
    const data = await response.json();
    
    return data;
  } catch (error) {
    console.error("Errore dettaglio gioco:", error);
    return null;
  }
}