import React, { useContext } from "react";
import { FaEdit } from "react-icons/fa";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { ThemeContext } from "../store/Contextcreator";
import { Link, useNavigate } from "react-router-dom";


const Cards = ({ product ,openmodal}) => {
    const {theme , DeleteProduct, Editdata} = useContext(ThemeContext);
    // const navigate = useNavigate();
    async function handledelete(){
      await  DeleteProduct(product._id);
     
    }
   
  return (
    <div className={` ${theme==='light'?' bg-stone-200 ' : 'bg-gray-800 text-white border-neutral-950 ' } rounded-2xl shadow-2xl p-6 hover:shadow-2xl transition border-4 w-[400px] mt-[30px]transform transition-transform duration-500 
                hover: hover:scale-102 `}>
      <img
        src={product.image}
        alt={product.name}
        className="rounded-lg mb-4 w-[400px] h-60 object-cover"
      />
      <h2 className={`text-xl font-bold ${theme === 'light'? ' text-gray-800 ' : 'text-indigo-200'}`}>{product.name}</h2>
      <span className="text-lg font-semibold text-blue-600">
        ${product.price}
      </span>
      <div className="flex gap-4 mt-4">
        <button className="bg-blue-200 text-white px-2 py-2 rounded-lg hover:bg-blue-400 flex items-center justify-center" onClick={()=>openmodal(product._id)}>
          <FaEdit className="text-black"  />
        </button>
        <button className="bg-green-200 text-white px-2 py-2 rounded-lg hover:bg-green-400 flex items-center justify-center" onClick={handledelete}>
        <RiDeleteBin6Fill className="text-black" />
        </button>
      </div>
    </div>
  );
};

export default Cards;
