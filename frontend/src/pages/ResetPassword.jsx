import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Key, Loader2, ArrowRight } from 'lucide-react';

export default function ResetPassword() {
  const [formData, setFormData] = useState({ password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Parse token from query parameter e.g., ?token=abc
  const token = new URLSearchParams(location.search).get('token');

  useEffect(() => {
    if (!token) {
      setError('Invalid or missing reset token.');
    }
  }, [token]);

  const handleReset = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match');
    }
    
    setLoading(true);
    setError('');

    try {
      const res = await fetch('http://localhost:8000/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, new_password: formData.password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'Reset failed');

      setSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <div className="glass-card w-full max-w-md p-10 text-center animate-in zoom-in duration-500">
           <div className="w-20 h-20 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6">
             <Key className="w-10 h-10 text-secondary" />
           </div>
           <h2 className="text-3xl font-bold font-manrope text-on-surface mb-2">Password Reset</h2>
           <p className="text-on-surface-variant font-inter mb-6">Your password has been changed successfully.</p>
           <Link to="/login" className="btn-primary w-full flex justify-center py-3">Sign In Now</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="glass-card w-full max-w-md animate-in fade-in slide-in-from-bottom-8 duration-700 relative z-10">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary to-primary flex items-center justify-center shadow-[0_0_30px_rgba(52,181,250,0.3)] mb-6">
            <Key className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-manrope font-bold text-on-surface mb-2">Create New Password</h1>
          <p className="text-on-surface-variant text-sm">Please enter your new password below.</p>
        </div>

        <form onSubmit={handleReset} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">New Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Key className="w-4 h-4 text-outline-variant" />
              </div>
              <input 
                type="password" 
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
                disabled={!token}
                className="input-ghost w-full pl-11" 
                placeholder="••••••••" 
                minLength={8}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">Confirm Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Key className="w-4 h-4 text-outline-variant" />
              </div>
              <input 
                type="password" 
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                required
                disabled={!token}
                className="input-ghost w-full pl-11" 
                placeholder="••••••••" 
                minLength={8}
              />
            </div>
          </div>

          {error && <div className="p-3 bg-error/10 text-error text-sm rounded-lg border border-error/20 text-center">{error}</div>}

          <button type="submit" disabled={loading || !token} className="btn-primary w-full mt-2 flex justify-center items-center gap-2 py-3.5 relative z-20">
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Reset Password <ArrowRight className="w-4 h-4" /></>}
          </button>
        </form>
      </div>
    </div>
  );
}
