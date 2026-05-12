import db from '../models/product.model.js';

// Get all products from database
export const getAllProducts = async () => {
  const [products] = await db.query('SELECT * FROM products ORDER BY id DESC');
  return products;
};

// Get product by ID from database
export const getProductByID = async (id) => {
  const [products] = await db.query('SELECT * FROM products WHERE id = ?', [id]);
  return products[0];
};

// Create product in database
export const createProduct = async (productData) => {
  const { name, price, description, image } = productData;
  const [result] = await db.query(
    'INSERT INTO products (name, price, description, image) VALUES (?, ?, ?, ?)',
    [name, price, description, image]
  );

  return await getProductByID(result.insertId);
};

// Update product in database
export const updateProduct = async (id, productData) => {
  const { name, price, description, image } = productData;
  await db.query(
    'UPDATE products SET name = ?, price = ?, description = ?, image = ? WHERE id = ?',
    [name, price, description, image, id]
  );

  return await getProductByID(id);
};

// Delete product from database
export const deleteProduct = async (id) => {
  const [result] = await db.query('DELETE FROM products WHERE id = ?', [id]);
  return result.affectedRows > 0;
};
