import React, { useEffect, useState } from 'react';
import ProfileCard from '../components/ProfileCard';
import ProfileStats from '../components/ProfileStats';
import { User, Activity, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Profile() {
  const [userData, setUserData] = useState(null);
  const [statsData, setStatsData] = useState(null);

  useEffect(() => {
    // Scroll to top on mount securely
    window.scrollTo(0, 0);

    const user = JSON.parse(localStorage.getItem('user') || '{}');
    setUserData(user);

    // Mock stats based on typical dashboard data logic
    const mockStats = {
      interviews_taken: 3,
      best_score: 85,
      ats_score: 84,
      role_matches: 4
    };
    setStatsData(mockStats);
  }, []);

  if (!userData) {
    return <div className="min-h-screen flex items-center justify-center text-on-surface-variant font-inter">Loading Profile...</div>;
  }

  const handleUploadClick = () => {
    // Typically open an upload modal, but for MVP we navigate or alert
    alert("Resume upload flow would trigger here. Navigate to /resume for full analysis.");
  };

  return (
    <div className="max-w-5xl mx-auto pb-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="mb-8">
        <h1 className="text-3xl font-manrope font-bold text-on-surface mb-2">My Profile</h1>
        <p className="text-on-surface-variant font-inter text-sm">Manage your professional identity and track your platform activity.</p>
      </div>

      <div className="space-y-8">
        {/* Core Profile Identity */}
        <ProfileCard user={userData} onUploadClick={handleUploadClick} />
        
        {/* Lifetime Achievements */}
        <section>
          <h3 className="text-xl font-bold font-manrope text-on-surface mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" /> Lifetime Accolades
          </h3>
          <ProfileStats stats={statsData} />
        </section>

        {/* Dynamic Fallback / CTA for new accounts */}
        {statsData && statsData.interviews_taken === 0 && (
          <div className="glass-panel p-8 text-center mt-8 border border-primary/20 bg-primary/5 relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[40px]"></div>
             <div className="w-16 h-16 rounded-3max bg-surface-container-high flex items-center justify-center mx-auto mb-4 border border-outline-variant/30 group-hover:scale-110 transition-transform">
               <FileText className="w-8 h-8 text-primary" />
             </div>
             <h3 className="text-xl font-bold text-on-surface mb-2 relative z-10">You haven't completed any interviews yet</h3>
             <p className="text-sm text-on-surface-variant mb-6 max-w-md mx-auto relative z-10">Upload your latest resume and start a mock session to unlock personalized career intelligence and growth insights.</p>
             <div className="flex justify-center gap-4 relative z-10">
               <Link to="/resume" className="btn-secondary !py-2.5">Upload Resume</Link>
               <Link to="/interview" className="btn-primary !py-2.5">Start Mock Session</Link>
             </div>
          </div>
        )}
      </div>
    </div>
  );
}
