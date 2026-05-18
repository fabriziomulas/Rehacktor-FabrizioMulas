import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/layouts/Layout.jsx";
import AuthLayout from "../components/layouts/AuthLayout.jsx";  
import HomePage from "../views/Homepage.jsx";
import SearchPage from "../views/SearchPage.jsx";
import GenrePage from "../views/GenrePage.jsx";
import GameDetailPage from "../views/GameDetailPage.jsx";
import LoginPage from "../views/auth/LoginPage.jsx";     
import RegisterPage from "../views/auth/RegisterPage.jsx";
import ProfilePage from "../views/auth/ProfilePage.jsx";
import ProfileSettingsPage from "../views/auth/ProfileSettingsPage.jsx";
import routes from "./routes.js";
import { getGames, getSearchedGames, getGamesByGenre, getGameById } from "./loaders.jsx";

const router = createBrowserRouter([
  //  SI Sidebar
  {
    element: <Layout />,
    children: [
      {
        path: routes.home,
        element: <HomePage />,
        loader: getGames,
      },
      {
        path: routes.search,
        element: <SearchPage />,
        loader: getSearchedGames,
      },
      {
        path: routes.genre,
        element: <GenrePage />,
        loader: getGamesByGenre,
      },
      {
        path: routes.detail,
        element: <GameDetailPage />,
        loader: getGameById,
      },
    ],
  },
  // NO Sidebar
  {
    element: <AuthLayout />,
    children: [
      {
        path: routes.login,
        element: <LoginPage />,
      },
      {
        path: routes.register,
        element: <RegisterPage />,
      },
      {
        path: routes.profile,
        element: <ProfilePage />,
      },
      {
        path: routes.profileSettings,
        element: <ProfileSettingsPage />,
      },
    ],
  },
]);

export default router;