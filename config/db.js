import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(`mongodb://localhost:27017/ecommerce`)
        console.log(`Database Connected`);
    } catch (error) {
        console.log(error.message);
        process.exit(1);
    }
}