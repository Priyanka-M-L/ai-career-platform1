import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('http://localhost:8000/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'Request failed');

      setSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="glass-card w-full max-w-md animate-in fade-in slide-in-from-bottom-8 duration-700 relative z-10">
        
        <Link to="/login" className="flex items-center gap-2 text-sm text-on-surface-variant hover:text-primary transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Login
        </Link>
        
        <div className="mb-8">
          <h1 className="text-3xl font-manrope font-bold text-on-surface mb-2">Reset Password</h1>
          <p className="text-on-surface-variant text-sm">Enter your email address to receive a password reset link.</p>
        </div>

        {success ? (
          <div className="flex flex-col items-center justify-center p-6 bg-surface-container rounded-xl border border-outline-variant/30 text-center">
             <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8 text-secondary" />
             </div>
             <h3 className="text-xl font-bold text-on-surface mb-2">Check your email</h3>
             <p className="text-sm text-on-surface-variant">We've sent a password reset link to <span className="font-bold text-on-surface">{email}</span>.</p>
          </div>
        ) : (
          <form onSubmit={handleReset} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="w-4 h-4 text-outline-variant" />
                </div>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="input-ghost w-full pl-11" 
                  placeholder="name@company.com" 
                />
              </div>
            </div>

            {error && <div className="p-3 bg-error/10 text-error text-sm rounded-lg border border-error/20 text-center">{error}</div>}

            <button type="submit" disabled={loading} className="btn-primary w-full mt-2 flex justify-center items-center gap-2 py-3.5 relative z-20">
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Send Reset Link'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
