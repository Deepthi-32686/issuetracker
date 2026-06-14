// http.js - Clean placeholder ready for Spring Boot HTTP integration
import axios from 'axios'

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

export const http = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
})
