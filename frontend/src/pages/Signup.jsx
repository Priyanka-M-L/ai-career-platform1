import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import { Mail, Lock, User, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [loading, setLoading] = useState(false);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email)) {
      setEmailError('Please enter a valid email address');
    } else {
      setEmailError('');
    }
  };

  const handleEmailChange = (e) => {
    const val = e.target.value;
    setFormData({...formData, email: val});
    validateEmail(val);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Please fill in all fields');
      return;
    }
    
    // Final Email Validation Catch Before Submit
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('http://localhost:8000/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        // Handle Backend Errors
        if (data.detail && data.detail.includes('Email already exists') || data.detail.includes('Email already registered')) {
            setError('Account already exists. Please login.');
        } else {
            setError(data.detail || 'Signup failed');
        }
        return;
      }

      // Success
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify({
        name: data.user.name,
        email: data.user.email
      }));
      
      localStorage.removeItem('isDemo');
      window.dispatchEvent(new Event('storage'));
      navigate('/dashboard');

    } catch (err) {
      console.error("Signup error:", err);
      // Fallback if backend is not running, we also do the localstorage way as fallback to keep demo working
      let users = JSON.parse(localStorage.getItem('users') || '[]');
      if (users.some(u => u.email === formData.email)) {
        setError('Account already exists. Please login.');
        return;
      }

      const newUserRecord = {
        name: formData.name,
        email: formData.email,
        password: formData.password
      };
      users.push(newUserRecord);
      localStorage.setItem('users', JSON.stringify(users));

      localStorage.setItem('token', 'simulated_jwt_token_123');
      
      const activeUser = {
        name: formData.name,
        email: formData.email
      };
      localStorage.setItem('user', JSON.stringify(activeUser));
      
      localStorage.removeItem('isDemo');
      window.dispatchEvent(new Event('storage')); 
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const isFormInvalid = !!emailError || !formData.email || !formData.name || !formData.password || !formData.confirmPassword;

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
      <Card className="w-full max-w-md p-8 shadow-xl border-t-4 border-t-primary" animate={false}>
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-6 h-6 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-text mb-2">Create Account</h1>
          <p className="text-gray-500">Join the AI Career Intelligence Platform</p>
        </div>

        {error && <div className="mb-6 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm rounded-lg text-center font-medium animate-pulse">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-1">Full Name</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2.5 border border-border rounded-lg bg-card text-text focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                placeholder="Alex Doe"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-1">Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className={`h-5 w-5 ${emailError ? 'text-red-400' : 'text-gray-400'}`} />
              </div>
              <input
                type="email"
                className={`block w-full pl-10 pr-3 py-2.5 border rounded-lg bg-card text-text focus:ring-2 focus:ring-primary/20 transition-all ${emailError ? 'border-red-500 focus:border-red-500' : 'border-border focus:border-primary'}`}
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleEmailChange}
                onBlur={(e) => validateEmail(e.target.value)}
              />
            </div>
            {emailError && <p className="text-red-500 text-xs mt-1 font-medium">{emailError}</p>}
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

          <div>
            <label className="block text-sm font-medium text-text mb-1">Confirm Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="password"
                className="block w-full pl-10 pr-3 py-2.5 border border-border rounded-lg bg-card text-text focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              />
            </div>
          </div>

          <Button 
            type="submit" 
            disabled={loading || isFormInvalid}
            className={`w-full flex justify-center items-center gap-2 mt-6 py-2.5 ${(loading || isFormInvalid) ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {loading ? 'Creating Account...' : (
              <>Create Account <ArrowRight className="w-4 h-4" /></>
            )}
          </Button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-500">
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-bold hover:underline">
            Sign in
          </Link>
        </div>
      </Card>
    </div>
  );
}
