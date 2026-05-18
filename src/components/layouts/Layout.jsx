import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

export default function Layout() {
  const location = useLocation();
  const isGameDetail = location.pathname.startsWith("/game/");

  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 w-full">
          <Outlet />
        </main>
      </div>
      {!isGameDetail && <Footer />}
    </div>
  );
}