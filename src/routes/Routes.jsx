import { createBrowserRouter } from "react-router";
import Homepage from '../pages/Homepage';
import MainLayout from '../layout/Mainlayout';
import Bookpage from '../pages/Bookpage';
import ErrorPage from "../pages/Errorpage";



export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout/>,
    children: [
    {
      index: true,
      element: <Homepage/>
    },
    {
      path: "/books",
      element: <Bookpage/>
    },
    {
        path: "/bookDetails/:id",
        element: <Bookpage></Bookpage>
    }
  ],

   errorElement: <ErrorPage></ErrorPage>
  },

]);