import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

import Product from './src/models/Product.js';
import connectDB from './src/config/db.js';

async function addProduct() {
  await connectDB();

  const product = new Product({
    name: "Premium Headphones",
    // category field isn't defined on Product schema but you can store as an extra
    category: "Electronics",

    variants: [
      {
        sku: "HP-BL-001",
        color: "Black",
        price: 199.99,
        stock: 15,
      },
      {
        sku: "HP-WH-001",
        color: "White",
        price: 209.99,
        stock: 8,
      },
    ],

    reviews: [
      {
        userId: new mongoose.Types.ObjectId(),
        rating: 5,
        comment: "Excellent sound quality",
      },
    ],
  });

  const saved = await product.save();
  console.log("Product inserted:", saved);
  mongoose.connection.close();
}

addProduct().catch((err) => {
  console.error(err);
  mongoose.connection.close();
});