import React, { useContext, useRef } from "react";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import CreatePage from "./pages/CreatePage.jsx";
import { useState } from "react";
import {
  createBrowserRouter,
  RouterProvider,
 
} from "react-router-dom";
import { Modal } from "./pages/Modal.jsx";
import { ThemeContext } from "./store/Contextcreator.jsx";

// Layout with Navbar



const App = () => {
    // const [theme, setTheme] = useState("light");
    const {Editdata} = useContext(ThemeContext);
    const ref = useRef();
    function openmodal(id){
       Editdata(id);
      ref.current.open();
    }
    const router = createBrowserRouter([
  {
    path: "/",
    element: <Navbar />, // Navbar always here
    children: [
      {
        index: true, // default route
        element:<><HomePage  openmodal = {openmodal} /> <Modal  ref={ref}/></> ,
      },
      {
        path: "create",
        element: <CreatePage />,
      },
    ],
  },
]);
  return <RouterProvider router={router} />;
};

export default App;