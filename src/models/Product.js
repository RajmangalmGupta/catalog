import mongoose from 'mongoose';
const { Schema, model } = mongoose;

// Product schema defines attributes; we're adding nested
// documents (variants and reviews) along with helper methods for
// aggregation and stock management.

// subdocument schema for product variants (each one holds a SKU,
// color, price override and a stock count). Variants live entirely
// within the parent product document.
const VariantSchema = new Schema(
  {
    sku: { type: String, required: true },
    color: String,
    price: Number,
    stock: { type: Number, default: 0, min: 0 },
  },
  { _id: false }
);

// subdocument schema for reviews; later we compute avgRating from
// these.
const ReviewSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    rating: { type: Number, min: 1, max: 5, required: true },
    comment: String,
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const ProductSchema = new Schema({
  name: { type: String, required: true, index: true },
  category: { type: String, index: true },
  description: { type: String },
  price: { type: Number }, // made optional; variants may carry their own prices
  sku: { type: String, unique: true, sparse: true },
  variants: [VariantSchema],
  reviews: [ReviewSchema],
});

// virtual calculated property, not stored in Mongo but useful when
// serializing the document. it averages the ratings array.
ProductSchema.virtual('avgRating').get(function () {
  if (!this.reviews || this.reviews.length === 0) return 0;
  const sum = this.reviews.reduce((acc, r) => acc + r.rating, 0);
  return sum / this.reviews.length;
});

// include virtuals when converting to JSON / objects
ProductSchema.set('toJSON', { virtuals: true });
ProductSchema.set('toObject', { virtuals: true });

// indexes to speed up common queries
ProductSchema.index({ 'variants.sku': 1 });

// instance method to decrement stock for a given SKU
ProductSchema.methods.decrementStock = async function (sku, qty = 1) {
  const variant = this.variants.find((v) => v.sku === sku);
  if (!variant) throw new Error('Variant not found');
  if (variant.stock < qty) throw new Error('Insufficient stock');
  variant.stock -= qty;
  return this.save();
};

// static helper that performs an aggregation to compute avgRating for
// a specific product; useful when you don't already have the
// document loaded.
ProductSchema.statics.aggregateWithRating = function (productId) {
  return this.aggregate([
    { $match: { _id: mongoose.Types.ObjectId(productId) } },
    { $addFields: { avgRating: { $avg: '$reviews.rating' } } },
  ]);
};

export default model('Product', ProductSchema);
