import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';
import Alert from '../components/Alert';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, setError } = useAuth();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setLocalError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setLocalError(null);

    try {
      const response = await authAPI.login(formData);
      login(response.data.user, response.data.access);
      navigate('/');
    } catch (err) {
      console.error('Login error:', err);
      const data = err.response?.data;
      let errorMessage = 'Login failed';
      if (!err.response) {
        errorMessage = 'Cannot reach server. Make sure backend is running on http://localhost:8000 and refresh.';
      }
      if (data) {
        if (data.error) errorMessage = data.error;
        else if (data.detail) errorMessage = data.detail;
        else if (typeof data === 'object') {
          const msgs = Object.values(data).flat();
          errorMessage = Array.isArray(msgs) ? msgs.join('; ') : String(msgs);
        } else errorMessage = String(data);
      }
      setError(errorMessage);
      setLocalError(errorMessage);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-2 text-gray-800">Welcome Back</h1>
        <p className="text-center text-gray-600 mb-6">Sign in to your account</p>

        {error && (
          <Alert type="error" message={error} onClose={() => setLocalError(null)} />
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-accent-400 focus:ring-0"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-accent-400 focus:ring-0"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-accent disabled:opacity-60 text-white font-bold py-2 px-4 rounded-lg transition transform hover:-translate-y-0.5"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-gray-600 mt-4">
          Don't have an account?{' '}
          <a href="/register" className="text-accent-400 hover:text-accent-300 font-semibold">
            Register here
          </a>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
