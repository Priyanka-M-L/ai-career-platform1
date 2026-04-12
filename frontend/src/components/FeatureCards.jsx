import React from 'react';
import { FileSearch, BrainCircuit, ActivitySquare } from 'lucide-react';

export default function FeatureCards() {
  const features = [
    {
      icon: FileSearch,
      title: 'Smart Resume Analysis',
      description: 'Our AI engine parses your experience and identifies skill gaps against top industry roles instantly.',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/20'
    },
    {
      icon: BrainCircuit,
      title: 'Adaptive Mock Interviews',
      description: 'Practice with a dynamic AI interviewer that tailors questions based on your specific target role.',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      borderColor: 'border-secondary/20'
    },
    {
      icon: ActivitySquare,
      title: 'Real-time Emotion & Speech',
      description: 'Get deep insights into your confidence, filler word usage, and non-verbal cues during practice.',
      color: 'text-tertiary',
      bgColor: 'bg-tertiary/10',
      borderColor: 'border-tertiary/20'
    }
  ];

  return (
    <section className="py-20 px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-manrope font-bold mb-4 text-on-surface">Intelligent Career Tools</h2>
        <p className="text-on-surface-variant max-w-2xl mx-auto">Everything you need to navigate your career path with clarity and confidence.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {features.map((feature, idx) => (
          <div key={idx} className="glass-card hover:-translate-y-2 transition-transform duration-300">
            <div className={`w-14 h-14 rounded-2xl ${feature.bgColor} flex items-center justify-center mb-6 border ${feature.borderColor}`}>
              <feature.icon className={`w-7 h-7 ${feature.color}`} />
            </div>
            <h3 className="text-xl font-semibold text-on-surface mb-3">{feature.title}</h3>
            <p className="text-on-surface-variant leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
