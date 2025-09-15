import {  useState } from 'react';
import { ThemeContext } from './Contextcreator';
export const ThemeProvider = ({ children }) => {
//  const [price, setPrice] = useState('');
// const [name, setName] = useState('');
// const [image, setImage] = useState('');
     const [data , setdata] = useState();
    const [theme, setTheme] = useState('light');
    const [products, setProducts] = useState(null);
async function submitHandler(price,name,image){
    console.log(price,name,image);
    if(!price || !name || !image){
        return {sucess : false, message : "All fields are required" };
    }
  try {
    const response = await fetch("/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ price, name, image }),
    });

    if (!response.ok) {
      return { success: false, message: "Failed to add product" };
    }
   

    return { success: true, message: "Product added successfully" };
  } catch (error) {
    console.error("Error:", error);
    return { success: false, message: "Something went wrong" };
  }
}
async function fetchallproduct(){
  try{
    const response = await fetch('/api/products');
    const data =  await response.json();
    setProducts(data);
        return { success: true, message: "Product Fetched successfully" };
  }
  catch(error){
    console.log("Error while fetching",error);

  }
}
async function DeleteProduct(id){
  try{
   const response = await fetch(`/api/products/${id}`,{method:"DELETE",})
   if (!response.ok) {
      return { success: false, message: "Failed to delte product" };
    }
    await fetchallproduct();
   return { success: true, message: "Product deleted successfully" };
  }
  catch(error){
    console.log("Error",error);
     return { success: false, message: "Something went wrong" };
  }
}
function Editdata(id){
  const temp = products.find((prev)=>prev._id === id);
  // if(!data){
  //      console.log('No Product Found');
 
 
  // }
  setdata(temp);
}
async function updateProduct(updatedProduct) {
  // setProducts((prev) =>
  //   prev.map((item) =>
  //     item._id === updatedProduct._id ? updatedProduct : item
  //   )
  // );
  console.log(updatedProduct);
  try{
 const response = await fetch(`/api/products/${updatedProduct._id}`,
    
    {method:'PUT', 
     headers: {
        "Content-Type": "application/json",
      },
      body:JSON.stringify(updatedProduct)
      
    })
    if(!response.ok){
      return {success:false,message:"Unable to Update the data"}
    }
    await fetchallproduct();
      return {success:true,message:" Update the data"}
  }
  catch(error){
    return {success:false , message:error};
  }
  
}
const contxt = ({
    products,
    setProducts,
    submitHandler,
    theme,
    setTheme,
    DeleteProduct,
    data,
    Editdata,
    updateProduct

})
return (
    <ThemeContext.Provider value={contxt}>
        {children}
    </ThemeContext.Provider>
)
}