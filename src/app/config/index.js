// src/config/index.js

export const CONFIG = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  ENDPOINTS: {
    AUTH: {
      LOGIN: '/auth/login',
      REGISTER: '/auth/register',
    },
    QUOTES: {
      HEALTH: '/quotes/health',
      TRAVEL: '/quotes/travel',
      LIFE: '/quotes/life',
      INVESTMENT: '/quotes/investment',
      MOTOR: '/quotes/motor',
    },
    USER: {
      PROFILE: '/user/profile',
      DASHBOARD: '/user/dashboard',
    },
    ADMIN: {
      DASHBOARD: '/admin/dashboard',
    },
    PUBLIC: {
      HOME: '/public/home',
      ABOUT: '/public/about',
      CONTACT: '/public/contact'
    }
  },
  ROLES: {
    USER: 'user',
    ADMIN: 'admin',
  }
};
