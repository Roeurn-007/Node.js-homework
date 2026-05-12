import * as ProductRepository from '../repositories/product.repository.js';

// Get all products
export const getAllProducts = async () => {
  return await ProductRepository.getAllProducts();
};

// Get product by ID
export const getProductByID = async (id) => {
  return await ProductRepository.getProductByID(id);
};

// Create product
export const createProduct = async (productData) => {
  return await ProductRepository.createProduct(productData);
};

// Update product
export const updateProduct = async (id, productData) => {
  return await ProductRepository.updateProduct(id, productData);
};

// Delete product
export const deleteProduct = async (id) => {
  return await ProductRepository.deleteProduct(id);
};
