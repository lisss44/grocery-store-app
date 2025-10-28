import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001';

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Products
export const getProducts = (categoryId = null) => {
  const params = categoryId ? { category_id: categoryId } : {};
  return api.get('/products', { params });
};

export const getProduct = (id) => api.get(`/products/${id}`);

// Categories
export const getCategories = () => api.get('/categories');

// Auth
export const register = (userData) => api.post('/auth/register', userData);
export const login = (credentials) => api.post('/auth/login', credentials);

// Cart
export const getCart = () => api.get('/cart');
export const addToCart = (productId, quantity) => api.post('/cart/items', { product_id: productId, quantity });
export const updateCartItem = (productId, quantity) => api.put(`/cart/items/${productId}`, { quantity });
export const removeFromCart = (productId) => api.delete(`/cart/items/${productId}`);
export const clearCart = () => api.delete('/cart');

// Orders
export const getOrders = () => api.get('/orders');
export const getOrder = (id) => api.get(`/orders/${id}`);
export const createOrder = (orderData) => api.post('/orders', orderData);

// Addresses
export const getAddresses = () => api.get('/addresses');
export const getAddress = (id) => api.get(`/addresses/${id}`);
export const createAddress = (addressData) => api.post('/addresses', addressData);
export const updateAddress = (id, addressData) => api.put(`/addresses/${id}`, addressData);
export const deleteAddress = (id) => api.delete(`/addresses/${id}`);

// Admin - Dashboard
export const getAdminDashboardStats = () => api.get('/admin/dashboard/stats');

// Admin - Orders
export const getAdminOrders = (params) => api.get('/admin/orders', { params });
export const updateOrderStatus = (id, status) => api.patch(`/admin/orders/${id}/status`, { status });

// Admin - Customers
export const getAdminCustomers = () => api.get('/admin/customers');

// Admin - Products
export const getAdminProducts = () => api.get('/admin/products');
export const createAdminProduct = (productData) => api.post('/admin/products', productData);
export const updateAdminProduct = (id, productData) => api.put(`/admin/products/${id}`, productData);
export const deleteAdminProduct = (id) => api.delete(`/admin/products/${id}`);

// Admin - Reports
export const getSalesReport = (params) => api.get('/admin/reports/sales', { params });
export const getTopProducts = () => api.get('/admin/reports/top-products');

// Admin - Upload
export const uploadProductImage = (formData) => {
  return api.post('/upload/product', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};

export default api;
