import React, { useState, useEffect } from 'react';
import { getOrders } from '../services/api';
import './Orders.css';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await getOrders();
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#ffa500',
      processing: '#2196f3',
      shipped: '#9c27b0',
      delivered: '#4caf50',
      cancelled: '#f44336'
    };
    return colors[status] || '#666';
  };

  if (loading) {
    return <div className="orders-container">Loading orders...</div>;
  }

  return (
    <div className="orders-container">
      <h2>My Orders</h2>
      
      {orders.length === 0 ? (
        <div className="empty-orders">
          <p>You haven't placed any orders yet</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map(order => (
            <div key={order.order_id} className="order-card">
              <div className="order-header">
                <div>
                  <h3>Order #{order.order_id}</h3>
                  <p className="order-date">{formatDate(order.order_date)}</p>
                </div>
                <div>
                  <span 
                    className="order-status"
                    style={{ backgroundColor: getStatusColor(order.order_status) }}
                  >
                    {order.order_status}
                  </span>
                </div>
              </div>
              
              <div className="order-details">
                <div className="detail-row">
                  <span>Items:</span>
                  <span>{order.item_count}</span>
                </div>
                <div className="detail-row">
                  <span>Total:</span>
                  <span className="order-total">${parseFloat(order.total_amount).toFixed(2)}</span>
                </div>
                <div className="detail-row">
                  <span>Payment:</span>
                  <span className="payment-status">{order.payment_status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;
