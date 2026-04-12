import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
      
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-8">
        <Sparkles className="w-4 h-4" />
        <span>The Future of Career Intelligence</span>
      </div>

      <h1 className="text-5xl md:text-7xl font-bold font-manrope text-on-surface tracking-tight leading-tight mb-6 max-w-4xl">
        Unlock Your Career Potential with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">AI Intelligence</span>
      </h1>

      <p className="text-lg md:text-xl text-on-surface-variant font-inter max-w-2xl mb-10 leading-relaxed">
        Upload your resume, match with the perfect roles, and ace your interviews with our real-time speech and emotion analytics engine.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <Link to="/resume" className="btn-primary flex items-center gap-2 w-full sm:w-auto justify-center">
          Get Started <ArrowRight className="w-5 h-5" />
        </Link>
        <Link to="/dashboard" className="btn-secondary w-full sm:w-auto justify-center">
          View Demo
        </Link>
      </div>
    </section>
  );
}
