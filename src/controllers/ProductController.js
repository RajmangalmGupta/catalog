import ProductService from '../services/ProductService.js';

export default class ProductController {
  static async create(req, res) {
    try {
      const product = await ProductService.createProduct(req.body);
      res.status(201).json(product);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  static async get(req, res) {
    try {
      const product = await ProductService.getProduct(req.params.id);
      if (!product) return res.status(404).send('Not found');
      res.json(product);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  static async update(req, res) {
    try {
      const updated = await ProductService.updateProduct(req.params.id, req.body);
      res.json(updated);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  static async delete(req, res) {
    try {
      await ProductService.deleteProduct(req.params.id);
      res.status(204).send();
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  static async list(req, res) {
    try {
      const products = await ProductService.listProducts(req.query);
      res.json(products);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // add a review to a product
  static async addReview(req, res) {
    try {
      const updated = await ProductService.addReview(req.params.id, req.body);
      res.json(updated);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  // decrement stock on a variant
  static async decrementStock(req, res) {
    try {
      const { sku, quantity } = req.body;
      const updated = await ProductService.decrementStock(
        req.params.id,
        sku,
        quantity
      );
      if (!updated) return res.status(404).send('Product or variant not found/insufficient stock');
      res.json(updated);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  // return aggregated product document (avgRating calculated)
  static async aggregated(req, res) {
    try {
      const result = await ProductService.getAggregated(req.params.id);
      if (!result) return res.status(404).send('Not found');
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}
