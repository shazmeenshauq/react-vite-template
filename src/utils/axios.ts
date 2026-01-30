import Axios from 'axios';

// Create Axios instance with the base URL
const axios = Axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
});

// Request interceptor to include the token in headers
axios.interceptors.request.use(
  (config) => {
    const token = JSON.parse(sessionStorage.getItem('token') || '{}');

    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors globally
axios.interceptors.response.use(
  (response) => {
    return response; // If the response is successful, return it
  },
  (error) => {
    // If the error response is 404, redirect to /login
    if (error.response && error.response.status === 404) {
      window.location.replace('/login'); // Redirect to login page
    }

    // Handle other errors or pass them along
    return Promise.reject(error);
  }
);

export default axios;
