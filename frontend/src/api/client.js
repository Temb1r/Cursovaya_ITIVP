// src/api/client.js
import axios from "axios";

const client = axios.create({
  baseURL: "/api", // благодаря прокси Vite → уходит на Laravel
  withCredentials: true, // ← ОБЯЗАТЕЛЬНО!
});

export default client;
