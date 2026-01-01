
import React, { useState } from 'react';
import { User } from '../types';
import { FiMail, FiLock, FiUser, FiArrowRight } from 'react-icons/fi';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate JWT/Bcrypt authentication
    const mockUser: User = {
      id: Math.random().toString(),
      username: username || 'Researcher',
      email: email || 'user@bca.edu'
    };
    localStorage.setItem('user', JSON.stringify(mockUser));
    onLogin(mockUser);
  };

  return (
    <div className="min-h-screen flex items-center justify-center baby-pink-gradient p-6">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-xl p-10 transform transition-all">
        <div className="text-center mb-10">
          <div className="bg-pink-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-pink-200">
            <FiUser className="text-white text-3xl" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800">
            {isSignup ? 'Create Account' : 'Welcome Back'}
          </h2>
          <p className="text-gray-500 mt-2">Access your semantic knowledge base</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {isSignup && (
            <div className="relative">
              <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-300" />
              <input
                type="text"
                placeholder="Full Name"
                className="w-full bg-pink-50/50 border border-pink-100 rounded-xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-pink-500 focus:outline-none transition-all"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          )}
          <div className="relative">
            <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-300" />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-pink-50/50 border border-pink-100 rounded-xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-pink-500 focus:outline-none transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="relative">
            <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-300" />
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-pink-50/50 border border-pink-100 rounded-xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-pink-500 focus:outline-none transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-pink-100 transition-all flex items-center justify-center group"
          >
            {isSignup ? 'Join Now' : 'Sign In'}
            <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-8 text-center text-sm">
          <button
            onClick={() => setIsSignup(!isSignup)}
            className="text-gray-500 hover:text-pink-500 transition-colors underline underline-offset-4"
          >
            {isSignup ? 'Already have an account? Sign In' : 'New here? Create an account'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
