import axiosInstance from './axiosConfig';

export const addToCart = (productId, quantity) => {
  return axiosInstance.post('/cart/add', null, {
    params: {
      productId,
      quantity
    }
  });
};

export const getCart = () => {
  return axiosInstance.get('/cart');
};

export const updateCartItem = (productId, quantity) => {
  return axiosInstance.put('/cart', null, {
    params: {
      productId,
      quantity
    }
  });
};

export const removeFromCart = (productId) => {
  return axiosInstance.delete('/cart', {
    params: {
      productId
    }
  });
};

export const clearCart = () => {
  return axiosInstance.delete('/cart/clear'); // You'll need this endpoint
};