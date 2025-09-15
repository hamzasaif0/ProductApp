import React, { useContext, useEffect } from "react";
import { BsRocketTakeoffFill } from "react-icons/bs";
import { ThemeContext } from "../store/Contextcreator";
import Cards from "./Cards";


const HomePage = ({openmodal}) => {
  const {products, setProducts} =useContext(ThemeContext);
  useEffect(()=>{
   
 async function fetchdata (){
   const newresponse = await fetch('/api/products')
    const newProduct = await newresponse.json();
console.log('newproduct ' ,newProduct);
    // update state safely
    setProducts(newProduct);
}
fetchdata();



  },[setProducts ])
  return (
    <>
      <h1 className="flex gap-4 justify-center items-center mt-3 text-3xl">
        {" "}
        Current Products{" "}
        <span>
          <BsRocketTakeoffFill />
        </span>{" "}
      </h1>
     { products && (<ul className=" flex flex-wrap gap-4 items-center justify-center mt-3">
      {products.map((item)=>(<li key={item._id}><Cards  openmodal={openmodal} product={item}/></li>))
}

</ul>)
}
      {/* <div>
        <div className="flex flex-col items-center justify-center h-[80vh] gap-4 text-center text-2xl  text-gray-700">
          <h2>
            No Product Found 😪{" "}
            <span className="font-bold">Create a Product</span>
          </h2>
        </div>
      </div> */}
    </>
  );
};

export default HomePage;
