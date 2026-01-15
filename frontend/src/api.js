import axios from 'axios';

const API = axios.create({
  baseURL:'https://product-app-production-7368.up.railway.app',
});

// Get all products
export const fetchAllProducts = async () => {
  try {
    const response = await API.get('/products');
    return {
      success: true,
      data: response.data.data || response.data,
      message: 'Products fetched successfully',
    };
  } catch (error) {
    return {
      success: false,
      data: [],
      message: error.response?.data?.message || 'Failed to fetch products',
    };
  }
};

// Create a new product
export const createNewProduct = async (productData) => {
  try {
    const response = await API.post('/products', productData);
    return {
      success: true,
      data: response.data.data || response.data,
      message: 'Product created successfully',
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      message: error.response?.data?.message || 'Failed to create product',
    };
  }
};

// Update a product
export const updateProductById = async (productId, productData) => {
  try {
    const response = await API.put(`/products/${productId}`, productData);
    return {
      success: true,
      data: response.data.data || response.data,
      message: 'Product updated successfully',
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      message: error.response?.data?.message || 'Failed to update product',
    };
  }
};

// Delete a product
export const deleteProductById = async (productId) => {
  try {
    const response = await API.delete(`/products/${productId}`);
    return {
      success: true,
      data: null,
      message: response.data.message || 'Product deleted successfully',
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      message: error.response?.data?.message || 'Failed to delete product',
    };
  }
};

// Get product by slug
export const getProductBySlug = async (slug) => {
  try {
    const response = await API.get(`/products/${slug}`);
    return {
      success: true,
      data: response.data,
      message: 'Product fetched successfully',
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      message: error.response?.data?.message || 'Failed to fetch product',
    };
  }
};
