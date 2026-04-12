import React from 'react';
import HeroSection from '../components/HeroSection';
import FeatureCards from '../components/FeatureCards';

import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Navbar for Landing Page */}
      <nav className="absolute top-0 w-full p-8 flex justify-between items-center z-[100]">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary m-0">
            Lumina
          </h1>
        </div>
        <div className="flex gap-4 relative z-[100]">
          <Link to="/login" className="text-on-surface-variant hover:text-primary transition-colors font-medium px-4 py-2">Login</Link>
          <Link to="/signup" className="btn-primary py-2 px-6">Sign Up</Link>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <HeroSection />
        <FeatureCards />
      </main>

      {/* Simple Footer */}
      <footer className="border-t border-outline-variant/15 py-12 text-center mt-20">
        <p className="text-on-surface-variant font-inter text-sm">
          &copy; {new Date().getFullYear()} Lumina Intelligence. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
