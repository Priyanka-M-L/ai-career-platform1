import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Card({ children, className = '', animate = true, ...props }) {
  const [isVisible, ref] = useScrollReveal();

  const animationClasses = animate 
    ? `transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}` 
    : '';

  return (
    <div 
      ref={ref}
      className={`bg-card border border-border rounded-xl shadow-sm hover:shadow-md hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-300 p-6 ${animationClasses} ${className}`} 
      {...props}
    >
      {children}
    </div>
  );
}
