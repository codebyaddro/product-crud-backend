import { Schema, model } from "mongoose";

const ProductSchema = new Schema({
    name: String,
    price: Number,
    desc: String,
    category: String,
}, {
    timestamps: true
})

export const ProductModel = model('product', ProductSchema)