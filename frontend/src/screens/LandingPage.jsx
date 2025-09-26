import React, { useState } from 'react';
import config from '../constants';

const LandingPage = ({ onLogin, onSignup }) => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLoginView) {
      onLogin(email, password);
    } else {
      onSignup(name, email, password);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">FlavorFleet</h1>
          <a 
            href={`${config.BACKEND_URL}/admin`} 
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
          >
            Admin Panel
          </a>
        </nav>
      </header>

      <main className="flex-grow flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
          <div className="text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">Manage Your Restaurant, <span className="text-blue-600">Effortlessly</span></h2>
            <p className="mt-4 text-lg text-gray-600">FlavorFleet provides a seamless backend to manage your restaurants, menus, and orders. Focus on your food, we'll handle the rest.</p>
             <button 
                onClick={() => onLogin('owner@example.com', 'password')}
                className="mt-8 inline-block bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-transform transform hover:-translate-y-1 shadow-lg"
              >
                Try Demo
              </button>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-2xl">
            <h3 className="text-2xl font-bold text-center mb-2">{isLoginView ? 'Welcome Back' : 'Create Account'}</h3>
            <p className="text-center text-gray-500 mb-6">Enter your details to continue.</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLoginView && (
                <input 
                  type="text" 
                  placeholder="Your Name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                />
              )}
              <input 
                type="email" 
                placeholder="Email Address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              />
              <input 
                type="password" 
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              />
              <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors shadow-md">
                {isLoginView ? 'Log In' : 'Sign Up'}
              </button>
            </form>
            <p className="text-center text-sm text-gray-500 mt-6">
              {isLoginView ? "Don't have an account?" : "Already have an account?"}
              <button onClick={() => setIsLoginView(!isLoginView)} className="font-semibold text-blue-600 hover:text-blue-500 ml-1">
                {isLoginView ? 'Sign Up' : 'Log In'}
              </button>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
