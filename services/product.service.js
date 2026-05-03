import Product from '../models/product.model.js';

// Get all products
export const getAllProducts = async () => {
  return await Product.find();
};

// Get product by ID
export const getProductByID = async (id) => {
  return await Product.findById(id);
};

// Create product
export const createProduct = async (productData) => {
  const product = new Product(productData);
  return await product.save();
};

// Update product
export const updateProduct = async (id, productData) => {
  return await Product.findByIdAndUpdate(id, productData, { new: true });
};

// Delete product
export const deleteProduct = async (id) => {
  return await Product.findByIdAndDelete(id);
};