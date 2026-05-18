import { Link } from "react-router-dom";
import routes from "../router/routes";

export default function GameCard({ game }) {
  return (
    <Link to={routes.detail.replace(":id", game.id)}>
      <div className="card bg-base-100 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden cursor-pointer h-full flex flex-col">
        <figure className="relative h-40 sm:h-48 md:h-56 overflow-hidden">
          <img 
            src={game.background_image || "https://via.placeholder.com/300x200?text=No+Image"} 
            alt={game.name}
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm rounded-full px-2 py-1 text-xs">
            <span className="text-yellow-400">⭐</span>
            <span className="text-white ml-1">{game.rating?.toFixed(1) || "N/A"}</span>
          </div>
        </figure>
        
        <div className="card-body bg-gradient-to-br from-gray-800 to-gray-900 text-white p-3 sm:p-5 flex-grow flex flex-col">
          <h2 className="card-title font-electro text-purple-300 text-base sm:text-lg line-clamp-1">{game.name}</h2>
          
          <div className="flex justify-between items-center text-xs sm:text-sm text-gray-300 mt-1">
            <span>{game.released?.split("-")[0] || "TBA"}</span>
          </div>
          
          <div className="flex-grow"></div>
          
          <div className="card-actions justify-center mt-4 sm:mt-6">
            <button className="btn btn-primary bg-gradient-to-r from-purple-600 to-pink-600 border-0 hover:from-purple-700 hover:to-pink-700 w-full text-sm sm:text-base">
              Vedi Dettagli
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}