import React from 'react';
import { Target, Users, TrendingUp, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import GrowthDashboard from '../components/GrowthDashboard';

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <div className="max-w-6xl mx-auto pb-12">
      <div className="mb-10">
        <h1 className="text-4xl font-manrope font-bold text-on-surface mb-2">Welcome back, {user.name ? user.name.split(' ')[0] : 'Engineer'}</h1>
        <p className="text-on-surface-variant font-inter">Here's your career intelligence overview.</p>
      </div>

      {/* Embedded Phase 6 Growth Intelligence Layer */}
      <div className="mb-12 cursor-default">
         <GrowthDashboard />
      </div>

      {/* Main Dashboard Content */}
      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Left Col: Activity/Actions */}
        <div className="lg:col-span-2 space-y-8">
          <section className="glass-card">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold m-0 flex items-center gap-2">🚀 Next Steps</h2>
            </div>
            <div className="space-y-4">
              {/* Action item 1 */}
              <div className="flex items-center gap-4 bg-surface-container-low p-4 rounded-xl border border-outline-variant/15 group hover:bg-surface-container transition-colors">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <Target className="w-6 h-6 text-secondary" />
                </div>
                <div className="flex-1">
                  <h4 className="text-on-surface font-semibold mb-1">Practice Mock Interview</h4>
                  <p className="text-sm text-on-surface-variant">Your role match for "Senior React Developer" is ready.</p>
                </div>
                <Link to="/interview" className="btn-secondary !px-4 !py-2 !text-sm">Start</Link>
              </div>
              
              {/* Action item 2 */}
              <div className="flex items-center gap-4 bg-surface-container-low p-4 rounded-xl border border-outline-variant/15 group hover:bg-surface-container transition-colors">
                <div className="w-12 h-12 rounded-full bg-tertiary/10 flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-tertiary" />
                </div>
                <div className="flex-1">
                  <h4 className="text-on-surface font-semibold mb-1">Update Resume</h4>
                  <p className="text-sm text-on-surface-variant">Upload your latest resume to improve matching accuracy.</p>
                </div>
                <Link to="/resume" className="btn-secondary !px-4 !py-2 !text-sm">Upload</Link>
              </div>
            </div>
          </section>
        </div>

        {/* Right Col: Timeline/Summary */}
        <div className="space-y-8">
          <section className="glass-panel rounded-2xl p-6 h-full border-t border-l border-white/5">
            <h2 className="text-lg font-semibold mb-6 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-primary" /> Growth Tracker</h2>
            <div className="relative pl-6 border-l border-outline-variant/30 space-y-8">
              <div className="relative">
                <div className="absolute w-3 h-3 bg-primary rounded-full -left-[30px] top-1 shadow-[0_0_10px_var(--primary)]"></div>
                <p className="text-sm font-semibold text-on-surface mb-1">Reached 85% Fluency</p>
                <p className="text-xs text-on-surface-variant">Today, 10:30 AM</p>
              </div>
              <div className="relative">
                <div className="absolute w-3 h-3 bg-surface-container-high border-2 border-outline-variant rounded-full -left-[30px] top-1"></div>
                <p className="text-sm font-semibold text-on-surface mb-1">Uploaded Resume v2</p>
                <p className="text-xs text-on-surface-variant">Yesterday, 3:15 PM</p>
              </div>
              <div className="relative">
                <div className="absolute w-3 h-3 bg-surface-container-high border-2 border-outline-variant rounded-full -left-[30px] top-1"></div>
                <p className="text-sm font-semibold text-on-surface mb-1">Completed UI Assessment</p>
                <p className="text-xs text-on-surface-variant">Apr 10, 2026</p>
              </div>
            </div>
          </section>
        </div>
        
      </div>
    </div>
  );
}
