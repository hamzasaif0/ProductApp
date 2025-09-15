import Product from '../models/product.model.js';
import mongoose from 'mongoose';
export const getallProducts = async (req,res)=>{
    let products = [];
    try{
        products = await Product.find({});
    }
    catch(error){
        return res.status(500).json({message:'Server Error'});
    }
    res.status(200).json(products);
}
export const addProduct = async(req,res)=>{
    const product  = req.body;
    if(!product.name || !product.price || !product.image){
        return res.status(400).json({message:'Please provide all required fields: name, price, image'});

    }
    try{
         await new Product(product).save();
    }
    catch(error){
        return res.status(500).json({message:'Server Error'});
    }
    res.status(201).json({message:'Product created successfully'});
}
export const updateProduct = async(req,res)=>{
    const productId = req.params.id;
    const updatedProduct = req.body;
    // if(!new mongoose.Types.ObjectId(productId).isValid()){
    //     return res.status(400).json({message:'Invalid product ID'});
    // }
    
    try{
         const product = await Product.findByIdAndUpdate(
      productId,
      updatedProduct,
      { new: true, runValidators: true }  // return updated doc + validate schema
    );

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    return res.status(200).json({
      message: 'Product updated successfully',
      product
    });

    } 
    catch(error){
        return res.status(500).json({message:'Server Error'});
    }
   
}
export const deleteProduct = async(req,res)=>{
    const productId = req.params.id;
    //  if(!new mongoose.Types.ObjectId(productId).isValid()){
    //     return res.status(400).json({message:'Invalid product ID'});
    // }
    
    try{
        await Product.findByIdAndDelete(productId);
    }
    catch(error){
        return res.status(500).json({message:'Server Error'});
    }
    res.status(200).json({message:'Product deleted successfully'});
}
