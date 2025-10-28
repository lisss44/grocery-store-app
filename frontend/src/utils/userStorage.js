// User storage utilities

export const saveUser = (userData) => {
  localStorage.setItem('user', JSON.stringify(userData));
};

export const getUser = () => {
  const userData = localStorage.getItem('user');
  return userData ? JSON.parse(userData) : null;
};

export const saveToken = (token) => {
  localStorage.setItem('token', token);
};

export const getToken = () => {
  return localStorage.getItem('token');
};

export const clearAuth = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  localStorage.removeItem('cart');
};

export const isAuthenticated = () => {
  return !!getToken();
};

export const getUserId = () => {
  const user = getUser();
  return user?.customer_id;
};

export const getUserFullName = () => {
  const user = getUser();
  return user ? `${user.first_name} ${user.last_name}` : '';
};
