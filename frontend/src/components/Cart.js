import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCart, updateCartItem, removeFromCart, createOrder } from '../services/api';
import './Cart.css';

function Cart({ token, setCartCount }) {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash_on_delivery');
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await getCart();
      setCartItems(response.data);
      updateCartCount(response.data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateCartCount = (items) => {
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    setCartCount(count);
  };

  const handleQuantityChange = async (productId, newQuantity) => {
    if (newQuantity < 1) return;
    
    try {
      await updateCartItem(productId, newQuantity);
      fetchCart();
    } catch (error) {
      setMessage('Error updating quantity');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleRemove = async (productId) => {
    try {
      await removeFromCart(productId);
      fetchCart();
      setMessage('Item removed from cart');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Error removing item');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      setMessage('Your cart is empty');
      return;
    }

    try {
      const response = await createOrder({
        payment_method: paymentMethod,
        shipping_address_id: null,
        billing_address_id: null
      });
      
      setMessage(`Order #${response.data.order_id} placed successfully!`);
      setTimeout(() => {
        navigate('/orders');
      }, 2000);
    } catch (error) {
      setMessage(error.response?.data?.error || 'Error placing order');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  if (loading) {
    return <div className="cart-container">Loading cart...</div>;
  }

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>
      
      {message && <div className="message">{message}</div>}

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.product_id} className="cart-item">
                <div className="item-image">
                  {item.image_url ? (
                    <img src={item.image_url} alt={item.product_name} />
                  ) : (
                    <div className="placeholder-image">📦</div>
                  )}
                </div>
                <div className="item-details">
                  <h3>{item.product_name}</h3>
                  <p className="item-price">${item.price} per {item.unit}</p>
                </div>
                <div className="item-quantity">
                  <button 
                    onClick={() => handleQuantityChange(item.product_id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button 
                    onClick={() => handleQuantityChange(item.product_id, item.quantity + 1)}
                    disabled={item.quantity >= item.stock_quantity}
                  >
                    +
                  </button>
                </div>
                <div className="item-total">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                <button 
                  className="btn-remove"
                  onClick={() => handleRemove(item.product_id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span className="total-amount">${calculateTotal()}</span>
            </div>
            
            <div className="payment-method">
              <h3>Payment Method</h3>
              <div className="payment-options">
                <label className="payment-option">
                  <input
                    type="radio"
                    name="payment"
                    value="cash_on_delivery"
                    checked={paymentMethod === 'cash_on_delivery'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>💵 Cash on Delivery</span>
                </label>
                <label className="payment-option">
                  <input
                    type="radio"
                    name="payment"
                    value="credit_card"
                    checked={paymentMethod === 'credit_card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>💳 Credit Card (Coming Soon)</span>
                </label>
              </div>
            </div>
            
            <button className="btn btn-primary btn-checkout" onClick={handleCheckout}>
              Place Order - ${calculateTotal()}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
