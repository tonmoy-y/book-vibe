import { createBrowserRouter } from "react-router";
import Homepage from "../pages/Homepage/Homepage.jsx";
import Books from "../pages/Books/Books.jsx";
import MainLayout from "../layout/MainLayout.jsx";
import ErrorPage from "../pages/ErrorPage/ErrorPage.jsx";
import BookDetails from "../pages/BookDetails/BookDetails.jsx";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout> </MainLayout>,
    children: [
      {
        index: true,
        element: <Homepage> </Homepage>,
      },
      {
        path: "/books",
        element: <Books></Books>,
      },
      // {
      //   path: "*",
      //   element: <ErrorPage></ErrorPage>,
      // },
      {
        path: "/details/:id",
        element: <BookDetails></BookDetails>,
        loader: () => fetch('/booksData.json').then(res => res.json())
      },

    ],
    errorElement: <ErrorPage></ErrorPage>

  },
]);