# User Session Management

## Overview
The application now stores complete user information in localStorage when a user logs in or registers, ensuring full session persistence across page refreshes.

## What's Stored

### 1. Authentication Token
**Key:** `token`  
**Type:** JWT String  
**Purpose:** Used for API authentication  
**Example:**
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjdXN0b21lcl9pZCI6MSwiZW1haWwiOiJqb2huQGV4YW1wbGUuY29tIiwiaWF0IjoxNjc...
```

### 2. User Data
**Key:** `user`  
**Type:** JSON Object  
**Purpose:** Store complete user profile information  
**Structure:**
```json
{
  "customer_id": 1,
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com"
}
```

## Features

### On Login/Registration:
✅ Token saved to localStorage  
✅ User data (customer_id, name, email) saved to localStorage  
✅ User state persists across page refreshes  
✅ Automatic authentication on page load  

### User Information Display:
✅ User's first name shown in header ("Hi, John")  
✅ Profile page with complete user information  
✅ Avatar with user initials  

### On Logout:
✅ Token removed from localStorage  
✅ User data removed from localStorage  
✅ Cart data cleared  
✅ User redirected to login page  

## Accessing User Data

### In Components:
```javascript
// Get complete user object
const user = JSON.parse(localStorage.getItem('user'));

// Access specific properties
const userId = user.customer_id;
const userName = `${user.first_name} ${user.last_name}`;
const userEmail = user.email;
```

### Using Utility Functions:
```javascript
import { getUser, getUserId, getUserFullName } from '../utils/userStorage';

const user = getUser();
const userId = getUserId();
const fullName = getUserFullName();
```

## Navigation

### New Routes:
- `/profile` - View user profile (protected route)

### Updated Routes:
- `/` - Home/Products (accessible to all)
- `/cart` - Shopping cart (requires login)
- `/orders` - Order history (requires login)
- `/login` - Login page
- `/register` - Registration page

## Security Notes

- Tokens expire after 7 days
- Passwords are hashed with bcrypt before storage
- All authenticated API requests include the JWT token
- Protected routes automatically redirect to login if not authenticated

## Browser Console Testing

You can inspect stored data in the browser console:

```javascript
// View stored user
console.log(JSON.parse(localStorage.getItem('user')));

// View token
console.log(localStorage.getItem('token'));

// Clear all auth data
localStorage.removeItem('user');
localStorage.removeItem('token');
```
