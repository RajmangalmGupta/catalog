import ProductRepository from '../repositories/ProductRepository.js';

export default class ProductService {
  static async createProduct(data) {
    // business rules like price validation could go here
    return ProductRepository.create(data);
  }

  static async getProduct(id) {
    return ProductRepository.findById(id);
  }

  static async updateProduct(id, data) {
    return ProductRepository.update(id, data);
  }

  static async deleteProduct(id) {
    return ProductRepository.delete(id);
  }

  static async listProducts(filter) {
    return ProductRepository.list(filter);
  }

  // wrapper for adding a review
  static async addReview(id, review) {
    return ProductRepository.addReview(id, review);
  }

  // wrapper for stock decrement
  static async decrementStock(id, sku, qty) {
    return ProductRepository.decrementStock(id, sku, qty);
  }

  // get aggregated info for a product (includes avgRating via pipeline)
  static async getAggregated(id) {
    const result = await ProductRepository.aggregateWithRating(id);
    return result[0] || null;
  }
}
