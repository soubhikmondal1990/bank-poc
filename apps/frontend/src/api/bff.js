import axios from 'axios';

const bff = axios.create({
  baseURL: import.meta.env.VITE_BFF_URL,
  withCredentials: true,
});

export default bff;