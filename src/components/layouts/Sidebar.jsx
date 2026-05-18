import { useState } from "react";
import { Link } from "react-router-dom";
import routes from "../../router/routes";

export default function Sidebar() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <>
      {/* Mobile/Tablet Hamburger Button */}
      <button 
        onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
        className="lg:hidden fixed bottom-4 left-4 z-50 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-3 rounded-full shadow-lg"
      >
        {mobileSidebarOpen ? "✕" : "☰"} Generi
      </button>

      {/* Desktop Sidebar - Ora occupa tutta l'altezza disponibile */}
      <aside className="hidden lg:block w-64 bg-gradient-to-b from-purple-900 to-indigo-900 shadow-lg flex-shrink-0">
        <div className="p-4">
          <Link to={routes.home}>
            <div className="mb-6">
              <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg p-3 text-center hover:from-pink-600 hover:to-purple-700 transition-all cursor-pointer">
                <span className="text-white font-bold text-lg"> TUTTI I GIOCHI</span>
              </div>
            </div>
          </Link>

          <h3 className="text-lg font-bold text-white mb-4 border-b border-purple-500 pb-2">
             Generi
          </h3>
          
          <ul className="space-y-2">
            <li><Link to="/genre/action" className="text-gray-300 hover:text-pink-400 hover:translate-x-1 transition-all block py-2 px-3 rounded-lg hover:bg-purple-800"> Azione</Link></li>
            <li><Link to="/genre/rpg" className="text-gray-300 hover:text-pink-400 hover:translate-x-1 transition-all block py-2 px-3 rounded-lg hover:bg-purple-800"> GDR</Link></li>
            <li><Link to="/genre/racing" className="text-gray-300 hover:text-pink-400 hover:translate-x-1 transition-all block py-2 px-3 rounded-lg hover:bg-purple-800"> Corse</Link></li>
            <li><Link to="/genre/fps" className="text-gray-300 hover:text-pink-400 hover:translate-x-1 transition-all block py-2 px-3 rounded-lg hover:bg-purple-800"> Sparatutto</Link></li>
            <li><Link to="/genre/adventure" className="text-gray-300 hover:text-pink-400 hover:translate-x-1 transition-all block py-2 px-3 rounded-lg hover:bg-purple-800"> Avventura</Link></li>
            <li><Link to="/genre/strategy" className="text-gray-300 hover:text-pink-400 hover:translate-x-1 transition-all block py-2 px-3 rounded-lg hover:bg-purple-800"> Strategia</Link></li>
            <li><Link to="/genre/puzzle" className="text-gray-300 hover:text-pink-400 hover:translate-x-1 transition-all block py-2 px-3 rounded-lg hover:bg-purple-800"> Puzzle</Link></li>
            <li><Link to="/genre/horror" className="text-gray-300 hover:text-pink-400 hover:translate-x-1 transition-all block py-2 px-3 rounded-lg hover:bg-purple-800"> Horror</Link></li>
            <li><Link to="/genre/indie" className="text-gray-300 hover:text-pink-400 hover:translate-x-1 transition-all block py-2 px-3 rounded-lg hover:bg-purple-800"> Indie</Link></li>
            <li><Link to="/genre/sports" className="text-gray-300 hover:text-pink-400 hover:translate-x-1 transition-all block py-2 px-3 rounded-lg hover:bg-purple-800"> Sport</Link></li>
          </ul>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileSidebarOpen(false)} />
          <aside className="fixed left-0 top-0 bottom-0 w-72 bg-gradient-to-b from-purple-900 to-indigo-900 shadow-lg z-50 overflow-y-auto lg:hidden">
            <div className="p-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-white text-xl font-electro">REHACKTOR</h2>
                <button onClick={() => setMobileSidebarOpen(false)} className="text-white text-2xl">✕</button>
              </div>
              <Link to={routes.home} onClick={() => setMobileSidebarOpen(false)}>
                <div className="mb-6">
                  <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg p-3 text-center">
                    <span className="text-white font-bold text-lg"> TUTTI I GIOCHI</span>
                  </div>
                </div>
              </Link>
              <h3 className="text-lg font-bold text-white mb-4 border-b border-purple-500 pb-2"> Generi</h3>
              <ul className="space-y-2">
                <li><Link to="/genre/action" onClick={() => setMobileSidebarOpen(false)} className="text-gray-300 hover:text-pink-400 block py-2 px-3 rounded-lg hover:bg-purple-800"> Azione</Link></li>
                <li><Link to="/genre/rpg" onClick={() => setMobileSidebarOpen(false)} className="text-gray-300 hover:text-pink-400 block py-2 px-3 rounded-lg hover:bg-purple-800"> GDR</Link></li>
                <li><Link to="/genre/racing" onClick={() => setMobileSidebarOpen(false)} className="text-gray-300 hover:text-pink-400 block py-2 px-3 rounded-lg hover:bg-purple-800"> Corse</Link></li>
                <li><Link to="/genre/fps" onClick={() => setMobileSidebarOpen(false)} className="text-gray-300 hover:text-pink-400 block py-2 px-3 rounded-lg hover:bg-purple-800"> Sparatutto</Link></li>
                <li><Link to="/genre/adventure" onClick={() => setMobileSidebarOpen(false)} className="text-gray-300 hover:text-pink-400 block py-2 px-3 rounded-lg hover:bg-purple-800"> Avventura</Link></li>
                <li><Link to="/genre/strategy" onClick={() => setMobileSidebarOpen(false)} className="text-gray-300 hover:text-pink-400 block py-2 px-3 rounded-lg hover:bg-purple-800"> Strategia</Link></li>
                <li><Link to="/genre/puzzle" onClick={() => setMobileSidebarOpen(false)} className="text-gray-300 hover:text-pink-400 block py-2 px-3 rounded-lg hover:bg-purple-800"> Puzzle</Link></li>
                <li><Link to="/genre/horror" onClick={() => setMobileSidebarOpen(false)} className="text-gray-300 hover:text-pink-400 block py-2 px-3 rounded-lg hover:bg-purple-800"> Horror</Link></li>
                <li><Link to="/genre/indie" onClick={() => setMobileSidebarOpen(false)} className="text-gray-300 hover:text-pink-400 block py-2 px-3 rounded-lg hover:bg-purple-800"> Indie</Link></li>
                <li><Link to="/genre/sports" onClick={() => setMobileSidebarOpen(false)} className="text-gray-300 hover:text-pink-400 block py-2 px-3 rounded-lg hover:bg-purple-800"> Sport</Link></li>
              </ul>
            </div>
          </aside>
        </>
      )}
    </>
  );
}