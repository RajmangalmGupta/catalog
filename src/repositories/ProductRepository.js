import mongoose from 'mongoose';
import Product from '../models/Product.js';

export default class ProductRepository {
  static async create(data) {
    const product = new Product(data);
    return product.save();
  }

  static async findById(id) {
    return Product.findById(id).exec();
  }

  static async update(id, data) {
    return Product.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  static async delete(id) {
    return Product.findByIdAndDelete(id).exec();
  }

  static async list(filter = {}) {
    return Product.find(filter).exec();
  }

  // add a review to the product and recalc avgRating via middleware/virtual
  static async addReview(productId, review) {
    return Product.findByIdAndUpdate(
      productId,
      { $push: { reviews: review } },
      { new: true }
    ).exec();
  }

  // decrement stock for a specific variant sku
  static async decrementStock(productId, sku, qty = 1) {
    return Product.findOneAndUpdate(
      { _id: productId, 'variants.sku': sku, 'variants.stock': { $gte: qty } },
      { $inc: { 'variants.$.stock': -qty } },
      { new: true }
    ).exec();
  }

  // run an aggregation pipeline on the product to add computed fields
  static async aggregateWithRating(productId) {
    return Product.aggregate([
      { $match: { _id: mongoose.Types.ObjectId(productId) } },
      { $addFields: { avgRating: { $avg: '$reviews.rating' } } },
    ]).exec();
  }
}
