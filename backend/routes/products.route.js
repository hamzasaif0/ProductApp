import express from 'express';
const router = express.Router();
import Product from '../models/product.model.js';
import { addProduct, deleteProduct, getallProducts, updateProduct } from '../controllers/getproducts.controller.js';

router.get('/',getallProducts);
router.post('/', addProduct);
router.put('/:id',updateProduct);
router.delete('/:id',deleteProduct);
export default router;
