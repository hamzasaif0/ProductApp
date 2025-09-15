import React, { useContext, useState } from 'react'
import { ThemeContext } from '../store/Contextcreator';

const CreatePage = () => {
  const[price,setPrice] = useState('');
  const[name,setName] = useState('');
  const[image,setImage] = useState('');
  const {submitHandler,theme} = useContext(ThemeContext);
const handleSubmit = async()=>{
   const result = await submitHandler(price,name,image);
   console.log(result);
   setPrice('');
   setImage('');
   setName('')
}
  return (
    <div className='flex flex-col items-center justify-center h-[80vh] gap-4 text-center text-2xl  text-gray-700 border-4 w-[50%] mx-auto mt-10 p-6 rounded-lg shadow-2xl '>
   <h1 className={`font-bold text-3xl ${theme ==='light'? 'text-black' : 'text-white'}`}>Create a Product</h1>
   <form className='flex flex-col gap-4 mt-4 '>
    <input type="text" placeholder='Product Name' className='border-2 p-3 w-2xl  rounded-lg' value={name} onChange={(e)=>setName(e.target.value)}/>
    <input type="number" placeholder='Price' className='border-2 p-3 rounded-lg' value={price} onChange={(e)=>setPrice(e.target.value)}/>
    <input type="text" placeholder='Image URL' className='border-2 p-3 rounded-lg' value={image} onChange={(e)=>setImage(e.target.value)}/>
    <button type='button' className='bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition-colors' onClick={handleSubmit}>Submit</button>
    </form>
    </div>
  )
}

export default CreatePage