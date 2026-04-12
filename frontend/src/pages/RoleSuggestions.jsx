import React, { useState } from 'react';
import { Briefcase, Pickaxe, BookOpen, Clock, Loader2, Sparkles, Target, Zap } from 'lucide-react';

export default function RoleSuggestions() {
  const [profile, setProfile] = useState({
    skills: '',
    projects: '',
    experience: '',
    education: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  const handleMatch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResults(null);

    const skillsArray = profile.skills.split(',').map(s => s.trim()).filter(s => s !== '');
    const projectsArray = profile.projects.split(',').map(s => s.trim()).filter(s => s !== '');

    if (skillsArray.length === 0) {
      setError('Please enter at least one tech skill to match against domain heuristcs.');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/match-role', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          skills: skillsArray,
          projects: projectsArray,
          experience: profile.experience,
          education: profile.education
        })
      });

      if (!response.ok) {
        throw new Error('Failed to match roles. Please check the backend.');
      }

      const data = await response.json();
      setResults(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto pb-12 animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-4xl font-manrope font-bold text-on-surface mb-2 flex items-center gap-3">
          AI Role Matcher <Sparkles className="w-8 h-8 text-secondary" />
        </h1>
        <p className="text-on-surface-variant font-inter">Discover your exact career trajectory matched directly against specialized domain requirements.</p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 mt-12">
        
        {/* LEFT PANEL - Form */}
        <div className="lg:col-span-5">
           <div className="glass-card">
              <h2 className="text-xl font-bold font-manrope flex items-center gap-2 mb-6 border-b border-outline-variant/15 pb-4">
                 <Briefcase className="w-6 h-6 text-primary" /> Profile Data
              </h2>

              <form onSubmit={handleMatch} className="space-y-6">
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-on-surface-variant uppercase tracking-wider mb-2">
                    <Zap className="w-4 h-4" /> Technical Skills
                  </label>
                  <textarea 
                    name="skills" 
                    value={profile.skills} 
                    onChange={handleInputChange} 
                    placeholder="e.g. React, Node.js, Python, OpenCV"
                    rows="3"
                    className="input-ghost"
                  ></textarea>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-on-surface-variant uppercase tracking-wider mb-2">
                    <Pickaxe className="w-4 h-4" /> Notable Projects
                  </label>
                  <input 
                    type="text" 
                    name="projects" 
                    value={profile.projects} 
                    onChange={handleInputChange} 
                    placeholder="e.g. Enterprise LMS Backend" 
                    className="input-ghost"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center gap-2 text-sm font-bold text-on-surface-variant uppercase tracking-wider mb-2">
                      <Clock className="w-4 h-4" /> Experience
                    </label>
                    <input 
                      type="text" 
                      name="experience" 
                      value={profile.experience} 
                      onChange={handleInputChange} 
                      placeholder="e.g. 3 Years" 
                      className="input-ghost"
                    />
                  </div>
                  
                  <div>
                    <label className="flex items-center gap-2 text-sm font-bold text-on-surface-variant uppercase tracking-wider mb-2">
                      <BookOpen className="w-4 h-4" /> Education
                    </label>
                    <input 
                      type="text" 
                      name="education" 
                      value={profile.education} 
                      onChange={handleInputChange} 
                      placeholder="e.g. B.S. Comp Sci" 
                      className="input-ghost"
                    />
                  </div>
                </div>

                <button type="submit" className="btn-primary w-full flex justify-center items-center gap-2 mt-4" disabled={loading}>
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Sparkles className="w-4 h-4" /> Analyze Profile</>}
                </button>
              </form>

              {error && <div className="mt-4 p-3 bg-error/10 text-error text-sm rounded-lg border border-error/20 flex items-center gap-2">{error}</div>}
           </div>
        </div>

        {/* RIGHT PANEL - Results */}
        <div className="lg:col-span-7">
           <div className="glass-panel p-6 rounded-2xl h-full min-h-[400px] flex flex-col relative overflow-hidden">
             
             {/* Decorative Background Blob */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-secondary/10 rounded-full blur-[100px] pointer-events-none"></div>

             {loading ? (
               <div className="flex-1 flex flex-col items-center justify-center text-center z-10 space-y-4">
                  <div className="relative">
                    <div className="w-16 h-16 border-2 border-dashed border-secondary rounded-full animate-[spin_3s_linear_infinite]"></div>
                    <Target className="w-6 h-6 text-secondary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                  </div>
                  <h3 className="text-xl font-bold font-manrope text-on-surface">Curating Matches...</h3>
                  <p className="text-on-surface-variant text-sm">Evaluating skillset against 50+ domain heuristics</p>
               </div>
             ) : results && results.roles && results.roles.length > 0 ? (
               <div className="z-10 animate-in fade-in slide-in-from-bottom-4 duration-500 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold font-manrope mb-6 flex items-center gap-2 text-on-surface">
                     <Target className="w-6 h-6 text-secondary" /> Recommended Career Paths
                  </h3>
                  
                  <div className="space-y-4 flex-1">
                     {results.roles.map((role, idx) => (
                        <div key={idx} className={`relative p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${idx === 0 ? 'bg-gradient-to-r from-surface-container-high/80 to-surface-container-low/80 border-secondary/40 shadow-[0_4px_30px_rgba(52,181,250,0.1)]' : 'bg-surface-container-low/50 border-outline-variant/20'}`}>
                           
                           {idx === 0 && (
                             <div className="absolute -top-3 right-6 bg-secondary text-surface py-1 px-3 rounded-full text-xs font-bold tracking-wider uppercase shadow-[0_0_15px_rgba(52,181,250,0.5)]">
                               Best Match
                             </div>
                           )}

                           <div className="flex justify-between items-start mb-4">
                              <div>
                                <h4 className="text-lg font-bold text-on-surface font-manrope">{role.name}</h4>
                                <span className={`inline-block px-2.5 py-0.5 rounded-md text-xs font-semibold mt-1 border ${idx === 0 ? 'bg-secondary/10 text-secondary border-secondary/20' : 'bg-primary/10 text-primary border-primary/20'}`}>
                                  {role.domain}
                                </span>
                              </div>
                              <div className="text-right">
                                <span className={`text-2xl font-black ${idx === 0 ? 'text-secondary' : 'text-primary'}`}>
                                  {Math.round(role.score * 100)}%
                                </span>
                              </div>
                           </div>

                           <div className="space-y-2">
                             <div className="flex justify-between text-xs text-on-surface-variant font-bold uppercase tracking-wider">
                               <span>Confidence Threshold</span>
                               <span>{role.score > 0.8 ? 'High' : role.score > 0.6 ? 'Moderate' : 'Low'}</span>
                             </div>
                             <div className="h-2 w-full bg-surface-container-lowest rounded-full overflow-hidden">
                               <div 
                                 className={`h-full rounded-full transition-all duration-1000 ${idx === 0 ? 'bg-secondary' : 'bg-primary'}`} 
                                 style={{ width: `${Math.min(100, role.score * 100)}%` }}
                               ></div>
                             </div>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
             ) : results && results.roles && results.roles.length === 0 ? (
               <div className="flex-1 flex flex-col items-center justify-center text-center z-10">
                 <div className="w-16 h-16 bg-surface-container flex items-center justify-center rounded-full mb-4 border border-outline-variant/30 text-on-surface-variant">
                   🤷
                 </div>
                 <h3 className="text-xl font-bold font-manrope text-on-surface mb-2">No definitive matches found</h3>
                 <p className="text-on-surface-variant">Try adding more specific technical frameworks or narrowing down your core skills.</p>
               </div>
             ) : (
               <div className="flex-1 flex flex-col items-center justify-center text-center z-10 opacity-70">
                 <Target className="w-16 h-16 text-outline-variant mb-4" />
                 <h3 className="text-xl font-bold font-manrope text-on-surface mb-2">Awaiting Profile Data</h3>
                 <p className="text-on-surface-variant text-sm max-w-sm">Input your skills and experience on the left to fire up the heuristic matching engine.</p>
               </div>
             )}

           </div>
        </div>
      </div>
    </div>
  );
}
