import mongoose from "mongoose";
import Product from "../models/product.model.js";

//Get product
export const getProduct = async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json({ success: true, data: products, message: 'Products fetched successfully' });
  } catch (error) {
    console.error("Error fetching products:", error.message);
    res.status(500).json({ success: false, data: [], message: 'Server Error' });
  }
}

//View all products
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    if(!products || products.length === 0) {
      return res.status(404).json({ success: false, data: [], message: 'No products found' });
    }
    res.status(200).json({ success: true, data: products, message: 'Products fetched successfully' });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ success: false, data: [], message: 'Server Error' });
  }
}

//Create a new product
export const createProduct = async (req, res) => {
  const product = req.body;

  if(!product.name || !product.price || !product.image) {
    return res.status(400).json({ success: false, data: null, message: 'All fields are required' });
  }

  const newProduct = new Product(product)
  try {
    await newProduct.save();
    res.status(201).json({ success: true, data: newProduct, message: 'Product created successfully' });
  }
  catch (error) {
    console.error("Error saving product:", error);
    res.status(500).json({ success: false, data: null, message: 'Server Error' });
  }
}

//Delete a product
export const deleteProduct = async (req, res) => {
  const { id } = req.params;
  console.log("id:", id);

  try {
    const deletedProduct = await Product.findByIdAndDelete(id);
    if (!deletedProduct) {
      return res.status(404).json({ success: false, data: null, message: 'Product not found' });
    }
    res.status(200).json({ success: true, data: null, message: 'Product deleted successfully' });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({ success: false, data: null, message: 'Server Error' });
  }
}

// Update a product
export const updateProduct = async (req, res) => {
  const { id } = req.params;
  console.log("id:", id);
  const updates = req.body;

  try {
    const updatedProduct = await Product.findByIdAndUpdate(id, updates, { new: true });
    if (!updatedProduct) {
      return res.status(404).json({ success: false, data: null, message: 'Product not found' });
    }
    res.status(200).json({ success: true, data: updatedProduct, message: 'Product updated successfully' });
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({ success: false, data: null, message: 'Server Error' });
  }
}

//Get product by slug
export const getProductBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const product = await Product.findOne({ slug: slug });
    if (!product) {
      return res.status(404).json({ success: false, data: null, message: 'Product not found' });
    }
    res.status(200).json({ success: true, data: { name: product.name, price: product.price, image: product.image }, message: 'Product fetched successfully' });
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({ success: false, data: null, message: 'Server Error' });
  }
}