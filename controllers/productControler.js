import mongoose from "mongoose";
import { ProductModel } from "../models/productModel.js";

export const getAllProduct = async (req, res) => {
    try {
        const products = await ProductModel.find()

        if(products.length === 0) {
            res.json({
                success: false,
                message: 'No Product Found'
            })
        }

        res.status(200).json({
            success: true,
            products
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await ProductModel.findById(id)

        if(!product) {
            res.status(404).json({
                success: false,
                message: 'Product Not Found'
            })
        }

        res.status(200).json({
            success: true,
            product
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
export const createProduct = async (req, res) => {
    try {
        const { name, price, desc, category } = req.body;
        const newProduct = new ProductModel({ name, price, desc, category })
        await newProduct.save()

        res.status(201).json({
            success: true,
            product: newProduct
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, price, desc, category } = req.body;
        const product = await ProductModel.findByIdAndUpdate(
            id,
            { name, price, desc, category },
            {
                new: true,
                runValidators: true
            }
        )

        if(!product) {
            res.status(404).json({
                success: false,
                message: 'Product Not Found'
            })
        }

        res.status(200).json({
            success: true,
            product
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await ProductModel.findByIdAndDelete(id)

        if(!product) {
            res.status(404).json({
                success: false,
                message: 'Product Not Found'
            })
        }

        res.status(200).json({
            success: true,
            product
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}