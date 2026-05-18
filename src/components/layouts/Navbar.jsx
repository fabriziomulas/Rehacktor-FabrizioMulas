import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import routes from "../../router/routes";
import { useAuth } from "../../context/UserContext";
import { useToast } from "../../context/ToastContext";
import defaultAvatar from "../../assets/default-avatar.png";

export default function Navbar() {
  const [searchTerm, setSearchTerm] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const { showToast } = useToast();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(routes.search.replace(":slug", encodeURIComponent(searchTerm)));
      setSearchTerm("");
      setMobileSearchOpen(false);
      setMobileMenuOpen(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    showToast("Logout effettuato con successo. Arrivederci!", "info");
    navigate(routes.home);
  };

  const username = user?.user_metadata?.username || user?.email?.split('@')[0] || "Utente";
  
  // UNICA MODIFICA: avatar dinamico da user_metadata
  const avatarUrl = user?.user_metadata?.avatar_url || defaultAvatar;

  return (
    <nav className="navbar bg-gradient-to-r from-purple-800 to-indigo-900 shadow-lg px-3 sm:px-5">
      <div className="flex-1">
        <Link to={routes.home} className="btn btn-ghost text-base sm:text-xl font-electro text-white">
          REHACKTOR
        </Link>
      </div>

      <div className="hidden md:flex md:flex-none">
        <form onSubmit={handleSearch} className="flex items-center gap-0">
          <div className="form-control">
            <input
              type="text"
              placeholder="Cerca un gioco..."
              className="input input-bordered rounded-r-none w-48 lg:w-64 bg-white/90 text-black placeholder:text-gray-600"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            type="submit" 
            className="btn bg-gradient-to-r from-pink-500 to-purple-600 border-0 text-white rounded-l-none hover:from-pink-600 hover:to-purple-700 px-3 sm:px-4"
          >
            🔍 
          </button>
        </form>
      </div>

      <div className="hidden md:flex md:flex-none md:ml-4">
        {isAuthenticated ? (
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle avatar cursor-pointer">
              <div className="w-10 h-10 rounded-full overflow-hidden shadow-md">
                <img 
                  src={avatarUrl} 
                  alt="Avatar" 
                  className="w-full h-full object-cover"
                />
              </div>
            </label>
            <ul tabIndex={0} className="dropdown-content menu p-2 shadow-2xl bg-gray-800 rounded-box w-56 border border-gray-700 mt-2 z-50">
              <li className="menu-title text-gray-400 px-2 py-1">
                <span className="text-sm">Ciao, {username}</span>
              </li>
              <div className="divider my-1 bg-gray-700 h-px"></div>
              <li>
                <Link to={routes.profile} className="text-gray-300 hover:text-pink-400 hover:bg-gray-700 rounded-lg transition-colors">
                  Il mio profilo
                </Link>
              </li>
              <li>
                <Link to={routes.profileSettings} className="text-gray-300 hover:text-pink-400 hover:bg-gray-700 rounded-lg transition-colors">
                  Impostazioni
                </Link>
              </li>
              <div className="divider my-1 bg-gray-700 h-px"></div>
              <li>
                <button onClick={handleLogout} className="text-red-400 hover:text-red-300 hover:bg-gray-700 rounded-lg transition-colors w-full text-left">
                  Logout
                </button>
              </li>
            </ul>
          </div>
        ) : (
          <>
            <Link to={routes.login} className="btn btn-ghost text-white hover:bg-white/10">
              Login
            </Link>
            <Link to={routes.register} className="btn ml-2 bg-gradient-to-r from-purple-600 to-pink-600 border-0 text-white hover:from-purple-700 hover:to-pink-700">
              Registrati
            </Link>
          </>
        )}
      </div>

      <div className="md:hidden flex items-center gap-2">
        <button 
          onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
          className="btn btn-ghost btn-sm text-white"
        >
          🔍
        </button>
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="btn btn-ghost btn-sm text-white"
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {mobileSearchOpen && (
        <div className="absolute top-16 left-0 right-0 bg-gradient-to-r from-purple-800 to-indigo-900 p-4 shadow-lg z-50 md:hidden">
          <form onSubmit={handleSearch} className="flex items-center gap-0">
            <div className="form-control flex-1">
              <input
                type="text"
                placeholder="Cerca un gioco..."
                className="input input-bordered rounded-r-none w-full bg-white/90 text-black placeholder:text-gray-600"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                autoFocus
              />
            </div>
            <button 
              type="submit" 
              className="btn bg-gradient-to-r from-pink-500 to-purple-600 border-0 text-white rounded-l-none hover:from-pink-600 hover:to-purple-700 px-4"
            >
              Cerca
            </button>
          </form>
        </div>
      )}

      {mobileMenuOpen && (
        <div className="absolute top-16 left-0 right-0 bg-gradient-to-r from-purple-800 to-indigo-900 p-4 shadow-lg z-50 md:hidden">
          <div className="flex flex-col gap-3">
            {isAuthenticated ? (
              <>
                <div className="flex items-center gap-3 p-2 border-b border-purple-700">
                  <div className="w-10 h-10 rounded-full overflow-hidden">
                    <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-white font-bold">{username}</p>
                    <p className="text-gray-300 text-sm">Il mio account</p>
                  </div>
                </div>
                <Link to={routes.profile} className="btn btn-ghost text-white justify-start" onClick={() => setMobileMenuOpen(false)}>
                  Il mio profilo
                </Link>
                <Link to={routes.profileSettings} className="btn btn-ghost text-white justify-start" onClick={() => setMobileMenuOpen(false)}>
                  Impostazioni
                </Link>
                <button onClick={handleLogout} className="btn btn-ghost text-red-400 justify-start">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to={routes.login} className="btn bg-gradient-to-r from-purple-600 to-pink-600 border-0 text-white w-full" onClick={() => setMobileMenuOpen(false)}>
                  Login
                </Link>
                <Link to={routes.register} className="btn btn-outline text-white border-purple-500 w-full" onClick={() => setMobileMenuOpen(false)}>
                  Registrati
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}