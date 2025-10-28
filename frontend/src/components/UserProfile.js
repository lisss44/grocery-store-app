import React, { useEffect, useState } from 'react';
import './UserProfile.css';

function UserProfile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  if (!user) {
    return null;
  }

  return (
    <div className="profile-container">
      <h2>My Profile</h2>
      
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            {user.first_name?.charAt(0)}{user.last_name?.charAt(0)}
          </div>
          <div className="profile-info">
            <h3>{user.first_name} {user.last_name}</h3>
            <p className="profile-email">{user.email}</p>
          </div>
        </div>
        
        <div className="profile-details">
          <div className="detail-item">
            <label>Customer ID</label>
            <span>#{user.customer_id}</span>
          </div>
          <div className="detail-item">
            <label>Email</label>
            <span>{user.email}</span>
          </div>
          <div className="detail-item">
            <label>Name</label>
            <span>{user.first_name} {user.last_name}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
