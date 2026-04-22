import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import { Mail, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { logActivity } from '../utils/activityLogger';
import { UserContext } from '../contexts/UserContext';

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { updateProfile, clearProfile, setUserContext } = useContext(UserContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      return;
    }

    // Validate credentials against stored users
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    let validUser = users.find(u => u.email === formData.email && u.password === formData.password);

    if (!validUser) {
      setError('Invalid email or password');
      return;
    }

    // Simulate API Login
    localStorage.setItem('token', 'simulated_jwt_token_123');
    
    // Clear old data conflict
    localStorage.removeItem("userProfile");
    
    const userData = {
      name: validUser.name, 
      email: validUser.email
    };
    
    // Update user context as single source of truth
    setUserContext(userData);
    
    // Debug checks
    console.log("Logged in user:", userData);
    console.log("Stored profile:", localStorage.getItem("userProfile"));
    
    localStorage.removeItem('isDemo'); // remove demo state when real user logs in
    window.dispatchEvent(new Event('storage')); // trigger update across app
    
    logActivity({
      type: "login",
      title: "Logged In",
      description: "Successfully authenticated to the platform",
      status: "success"
    });

    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
      <Card className="w-full max-w-md p-8 shadow-xl border-t-4 border-t-primary" animate={false}>
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-6 h-6 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-text mb-2">Welcome Back</h1>
          <p className="text-gray-500">Sign in to access your intelligence dashboard</p>
        </div>

        {error && <div className="mb-6 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm rounded-lg text-center font-medium animate-pulse">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-1">Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="email"
                className="block w-full pl-10 pr-3 py-2.5 border border-border rounded-lg bg-card text-text focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-1">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="password"
                className="block w-full pl-10 pr-3 py-2.5 border border-border rounded-lg bg-card text-text focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
          </div>

          <div className="flex justify-end">
            <Link to="/forgot-password" className="text-xs text-primary font-medium hover:underline">Forgot password?</Link>
          </div>

          <Button type="submit" className="w-full flex justify-center items-center gap-2 mt-6 py-2.5">
            Sign In <ArrowRight className="w-4 h-4" />
          </Button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-500">
          Don't have an account?{' '}
          <Link to="/signup" className="text-primary font-bold hover:underline">
            Sign up here
          </Link>
        </div>
      </Card>
    </div>
  );
}
