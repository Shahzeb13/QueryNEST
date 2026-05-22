import axios, { AxiosInstance } from 'axios';

// Get API base URL from Vite environment variables (or fall back to localhost)
const API_URL: string = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create a pre-configured typed Axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;
