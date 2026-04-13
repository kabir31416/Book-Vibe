import { createBrowserRouter } from "react-router";
import Homepage from '../pages/Homepage';
import MainLayout from '../layout/Mainlayout';
import Bookpage from '../pages/Bookpage';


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
    }

  ]
   
  },



]);