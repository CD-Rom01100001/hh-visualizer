import { createBrowserRouter } from "react-router-dom";
import App from "@/App";
import HomePage from "@/pages/HomePage";
import SearchPage from "@/pages/SearchPage";
import VacancyDetailsPage from "@/pages/VacancyDetailsPage";
import FavoritesPage from "@/pages/FavoritesPage";
import { paths } from "./paths";

export const router = createBrowserRouter([
  {
    path: paths.home,
    element: <App/>,
    children: [
      {
        index: true,
        element: <HomePage/>
      },
      {
        path: paths.search,
        element: <SearchPage/>
      },
      {
        path: paths.vacancy(':id'),
        element: <VacancyDetailsPage/>
      },
      {
        path: paths.favorites,
        element: <FavoritesPage/>
      }
    ]
  }
])
