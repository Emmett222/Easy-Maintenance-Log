import axios from 'axios';

// Axios.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000",
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Runs before every request sent to Django.
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config; // This contains the request data that just failed

    if (
      // If the token is expired
      error.response?.status === 401 &&
      !originalRequest._retry && // Prevents loops
      !originalRequest.url?.includes('/api/token/')
    ) {
      originalRequest._retry = true;
      const refreshToken = localStorage.getItem('refresh_token');

      if (refreshToken) {
        try {
          // Base axios because it does not have interceptors attached
          const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
          const res = await axios.post(`${baseURL}/api/token/refresh/`, {
            refresh: refreshToken,
          });

          const newAccessToken = res.data.access;
          localStorage.setItem('access_token', newAccessToken);

          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return api(originalRequest);
        } catch (refreshError) {
          // Log out if expired
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          if (window.location.pathname !== '/') {
            window.location.href = '/';
          }
          return Promise.reject(refreshError);
        }
      }
    }

    return Promise.reject(error);
  }
);

export const registerUser = async (userData: Record<string, string>) => {
    const response = await api.post('/api/register/', userData);
    return response.data;
}

export const loginUser = async (credentials: Record<string, string>) => {
  const response = await api.post('/api/token/', credentials);
  
  const { access, refresh } = response.data;
  
  localStorage.setItem('access_token', access);
  localStorage.setItem('refresh_token', refresh);
  
  return response.data;
};

export const logout = async (navigate: any) => {
  try {
    const accessToken = localStorage.getItem('access_token');
    const refreshToken = localStorage.getItem('refresh_token');
    await api.post(
      '/api/logout/', 
        {refreshToken},
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
    );
  } catch (err) {
    console.error('Logout failed due to an unknown error.');
  } finally {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    navigate("/"); 
  }
}

export const getUser = async () => {
  const user = await api.get('/api/user/me/');
  return user.data;
}

export default api;