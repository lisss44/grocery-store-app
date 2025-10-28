import React, { useState, useEffect } from 'react';
import { getProducts, getCategories, addToCart, getCart } from '../services/api';
import './ProductList.css';

function ProductList({ token, setCartCount }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchCategories();
    fetchProducts();
    if (token) {
      updateCartCount();
    }
  }, [token]);

  const fetchCategories = async () => {
    try {
      const response = await getCategories();
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchProducts = async (categoryId = null) => {
    try {
      setLoading(true);
      const response = await getProducts(categoryId);
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateCartCount = async () => {
    try {
      const response = await getCart();
      const count = response.data.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(count);
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    fetchProducts(categoryId);
  };

  const handleAddToCart = async (productId) => {
    if (!token) {
      setMessage('Please login to add items to cart');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    try {
      await addToCart(productId, 1);
      setMessage('Item added to cart!');
      updateCartCount();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Error adding item to cart');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  return (
    <div className="product-list-container">
      <div className="filters">
        <h2>Categories</h2>
        <button 
          className={`filter-btn ${!selectedCategory ? 'active' : ''}`}
          onClick={() => handleCategoryChange(null)}
        >
          All Products
        </button>
        {categories.map(category => (
          <button
            key={category.category_id}
            className={`filter-btn ${selectedCategory === category.category_id ? 'active' : ''}`}
            onClick={() => handleCategoryChange(category.category_id)}
          >
            {category.category_name}
          </button>
        ))}
      </div>

      <div className="products-section">
        {message && <div className="message">{message}</div>}
        
        {loading ? (
          <p>Loading products...</p>
        ) : (
          <div className="products-grid">
            {products.map(product => (
              <div key={product.product_id} className="product-card">
                <div className="product-image">
                  {product.image_url ? (
                    <img src={product.image_url} alt={product.product_name} />
                  ) : (
                    <div className="placeholder-image">📦</div>
                  )}
                </div>
                <div className="product-info">
                  <h3>{product.product_name}</h3>
                  <p className="category">{product.category_name}</p>
                  <p className="description">{product.description}</p>
                  <div className="product-footer">
                    <span className="price">${product.price}</span>
                    <span className="unit">per {product.unit}</span>
                  </div>
                  <button 
                    className="btn btn-primary"
                    onClick={() => handleAddToCart(product.product_id)}
                    disabled={product.stock_quantity === 0}
                  >
                    {product.stock_quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductList;
