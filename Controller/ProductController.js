import * as ProductService from '../services/product.service.js';

// Get all products
export const getAllProducts = async (req, res) => {
  try {
    const products = await ProductService.getAllProducts();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get product by ID
export const getProductByID = async (req, res) => {
  try {
    const product = await ProductService.getProductByID(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create product
export const createProduct = async (req, res) => {
  try {
    const newProduct = await ProductService.createProduct({
      name: req.body.name,
      price: req.body.price,
      description: req.body.description,
      image: req.body.image
    });
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Update product
export const updateProduct = async (req, res) => {
  try {
    const product = await ProductService.getProductByID(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    const updatedProduct = await ProductService.updateProduct(req.params.id, {
      name: req.body.name,
      price: req.body.price,
      description: req.body.description,
      image: req.body.image
    });
    res.json(updatedProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete product
export const deleteProduct = async (req, res) => {
  try {
    const product = await ProductService.getProductByID(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    await ProductService.deleteProduct(req.params.id);
    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
