import express from 'express'
import { createProduct, deleteProduct, getAllProduct, getProductById, updateProduct } from '../controllers/productControler.js';
export const router = express.Router();

// Product routes
router.get('/products', getAllProduct);
router.get('/products/:id', getProductById);
router.post('/products', createProduct);
router.put('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);