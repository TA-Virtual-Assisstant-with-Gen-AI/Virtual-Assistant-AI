import axios from 'axios';
import Cookies from 'js-cookie';
import axiosInstance from './axiosInstance';

const API_URI = process.env.NEXT_PUBLIC_API_URI;

export const handleLogin = async (email: string, password: string) => {
  try {
    const response = await axios.post(`${API_URI}/auth/login`, { email, password });
    const { token, user } = response.data;

    // Set the token in cookies
    Cookies.set('token', token, { secure: location.protocol === 'https:', sameSite: 'lax' });

    return { success: true, user };
  } catch (error: any) {
    return { success: false, message: error.response?.data?.message || 'Login failed' };
  }
};

export const handleSignUp = async (email: string, username: string, password: string) => {
  try {
    const response = await axios.post(`${API_URI}/auth/register`, { email, username, password });

    if (response.status === 201 || response.status === 200) {
      return { success: true };
    } else {
      return { success: false, message: response.data.message || 'Sign up failed' };
    }
  } catch (error: any) {
    return { success: false, message: error.response?.data?.message || 'Sign up failed' };
  }
};

export const handleLogout = async () => {
  try {
    const response = await axiosInstance.post('/auth/logout');
    if (response.status === 200) {
      // Clear the token and user data
      Cookies.remove('token');
      localStorage.removeItem('user');
      return { success: true, message: response.data.message };
    } else {
      return { success: false, message: response.data.message || 'Logout failed' };
    }
  } catch (error: any) {
    return { success: false, message: error.response?.data?.message || 'Logout failed' };
  }
};
