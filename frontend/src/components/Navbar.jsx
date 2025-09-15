import React, { useContext, useEffect } from 'react'

import { FaCartShopping } from "react-icons/fa6";
import { CiSquarePlus } from "react-icons/ci";
import { IoSunnyOutline } from "react-icons/io5";
import { Link, Outlet,  useNavigate } from 'react-router-dom';
import { MdNightlightRound } from "react-icons/md";
import { ThemeContext } from '../store/Contextcreator';
const Navbar = () => {
 const {setTheme , theme} = useContext(ThemeContext);

const navigate = useNavigate();
  useEffect(() => {
    if (theme === "dark") {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
     <>
   <div className=" py-8 px-2 flex bg-stone-300 dark:bg-gray-900 transition-colors">

   <div className='flex  items-center  gap-3' onClick={() => navigate('/') }>
    <h1 className='text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent'>PRODUCT STORE</h1>
    < FaCartShopping className='size-9 text-blue-50' />
   </div>
   <div className='ml-auto flex gap-4'>
 <button   className={`border-2 rounded-xl p-2 text-xl sm:text-2xl hover:bg-stone-500 
    ${theme === 'light' ? 'bg-stone-300' : 'bg-stone-400'}`}>
  <Link to='/create'><CiSquarePlus /></Link>
</button>

<button
  className={`border-2 rounded-xl p-2 text-xl sm:text-2xl hover:bg-stone-500 
    ${theme === 'light' ? 'bg-stone-300' : 'bg-stone-400'}`}
  onClick={toggleTheme}
>
  {theme === 'light' ? <IoSunnyOutline /> : <MdNightlightRound />}
</button>

   </div>

    </div>
    <Outlet/>
   </>
  )
}

export default Navbar