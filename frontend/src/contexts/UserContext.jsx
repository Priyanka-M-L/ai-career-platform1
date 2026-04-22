import React, { createContext, useState } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('userProfile');
    return saved ? JSON.parse(saved) : null;
  });

  const [scoreHistory, setScoreHistory] = useState(() => {
    const saved = localStorage.getItem('scoreHistory');
    return saved ? JSON.parse(saved) : [];
  });

  const [preferences, setPreferences] = useState(() => {
    const saved = localStorage.getItem('userPreferences');
    return saved ? JSON.parse(saved) : {
      targetRole: '',
      techStack: '',
      careerGoals: '',
      workPreference: 'Remote'
    };
  });

  const updatePreferences = (newPrefs) => {
    const updated = { ...preferences, ...newPrefs };
    setPreferences(updated);
    localStorage.setItem('userPreferences', JSON.stringify(updated));
  };

  const updateProfile = (atsData) => {
    // Store full payload inside the profile structure
    const newProfile = {
      ...profile,
      ...atsData,
      lastUpdated: new Date().toISOString()
    };
    
    setProfile(newProfile);
    localStorage.setItem('userProfile', JSON.stringify(newProfile));

    if (atsData.score !== undefined) {
      const historyEntry = {
        date: new Date().toISOString(),
        score: atsData.score
      };
      const newHistory = [...scoreHistory, historyEntry];
      setScoreHistory(newHistory);
      localStorage.setItem('scoreHistory', JSON.stringify(newHistory));
    }
  };

  const clearProfile = () => {
    setProfile(null);
    setScoreHistory([]);
    setPreferences({ targetRole: '', techStack: '', careerGoals: '', workPreference: 'Remote' });
    localStorage.removeItem('userProfile');
    localStorage.removeItem('scoreHistory');
    localStorage.removeItem('userPreferences');
  };

  const setUserContext = (userData) => {
    setProfile(userData);
    localStorage.setItem('userProfile', JSON.stringify(userData));
  };

  return (
    <UserContext.Provider value={{ profile, updateProfile, clearProfile, setUserContext, scoreHistory, preferences, updatePreferences }}>
      {children}
    </UserContext.Provider>
  );
};

