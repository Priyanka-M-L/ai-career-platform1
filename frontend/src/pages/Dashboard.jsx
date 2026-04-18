import React, { useEffect, useState } from 'react';
import { Shield, Zap, TrendingUp, User } from 'lucide-react';
import ATSScoreCard from '../components/ATSScoreCard';
import RoleMatchCard from '../components/RoleMatchCard';
import InterviewScoreCard from '../components/InterviewScoreCard';
import SuggestionPanel from '../components/SuggestionPanel';
import GrowthTrendChart from '../components/GrowthTrendChart';
import DashboardStatCard from '../components/DashboardStatCard';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    // Defensively clear any global blur or hidden overflows from previous screens (like Login)
    document.body.style.overflow = 'auto';
    document.body.style.filter = 'none';
    document.body.style.backdropFilter = 'none';
    document.body.classList.remove('backdrop-blur-md', 'backdrop-blur-lg', 'backdrop-blur-xl', 'backdrop-blur');

    const fetchDashboardData = async () => {
      // Stubbing data for the UI simulation based on backend integrations
      // In production, we'd hit `/analytics/dashboard/${user.id}`
      const mockData = {
        stats: {
          interviews_taken: 3,
          highest_score: 85,
          overall_growth: '+12.5%'
        },
        ats_score: 84,
        role_matches: [
          { name: "Senior Frontend Engineer", percentage: 92 }
        ],
        latest_interview_score: 8.5,
        career_suggestions: [
          "Focus on System Design interviews",
          "Improve resume action verbs to boost ATS score",
          "Practice managing speaking pace (fluency was 60%)"
        ],
        growth_history: [
          { name: 'Week 1', score: 65 },
          { name: 'Week 2', score: 72 },
          { name: 'Week 3', score: 70 },
          { name: 'Week 4', score: 85 }
        ]
      };
      
      setData(mockData);
    };
    
    fetchDashboardData();
  }, [user.id]);

  if (!data) return <div className="min-h-screen flex items-center justify-center text-on-surface-variant">Loading Dashboard Overview...</div>;

  return (
    <div className="max-w-7xl mx-auto pb-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      
      {/* Top Header */}
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-manrope font-bold text-on-surface mb-2">Welcome back, {user.name ? user.name.split(' ')[0] : 'Engineer'}</h1>
          <p className="text-on-surface-variant font-inter">Here's your comprehensive career intelligence overview.</p>
        </div>
        <div className="flex items-center gap-3">
           <div className="px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-semibold flex items-center gap-2">
             <Shield className="w-4 h-4" /> Pro Member
           </div>
        </div>
      </div>

      {/* Quick Summary Cards section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
         <DashboardStatCard title="Interviews Taken" value={data?.stats?.interviews_taken || 0} subtitle="Lifetime mock sessions" icon={User} color="#34B5FA" />
         <DashboardStatCard title="Highest Score" value={`${data?.stats?.highest_score || 0}%`} subtitle="Top performance" icon={Zap} color="#CC97FF" />
         <DashboardStatCard title="Overall Growth" value={data?.stats?.overall_growth || '0%'} subtitle="Since joining" icon={TrendingUp} color="#68E888" />
      </div>

      {/* Main Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         
         {/* Left col - Specific Cards */}
         <div className="lg:col-span-1 space-y-8">
            <ATSScoreCard score={data?.ats_score} />
            <RoleMatchCard roles={data?.role_matches} />
            <InterviewScoreCard score={data?.latest_interview_score} />
         </div>

         {/* Middle and Right col - Charts & Subpanels */}
         <div className="lg:col-span-2 space-y-8 flex flex-col">
            <div className="glass-card p-6 flex-1 drop-shadow-xl border border-white/5">
              <h3 className="text-lg font-bold font-manrope text-on-surface mb-6 flex items-center gap-2">
                 <TrendingUp className="w-5 h-5 text-primary" /> Performance Growth
              </h3>
              <GrowthTrendChart data={data?.growth_history} />
            </div>

            <div className="h-64 flex-shrink-0 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 opacity-30 rounded-3xl blur-2xl"></div>
              <SuggestionPanel suggestions={data?.career_suggestions} />
            </div>
         </div>
      </div>
      
    </div>
  );
}
