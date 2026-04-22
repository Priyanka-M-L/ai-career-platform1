import React, { useState } from 'react';
import Card from '../components/Card';
import Badge from '../components/Badge';
import { 
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { TrendingUp, Clock, Target } from 'lucide-react';

export default function ProgressTracker() {
  const [timeRange, setTimeRange] = useState('1m');

  // Realistic mock data for performance progression
  const performanceData = [
    { date: 'Week 1', score: 65, confidence: 60 },
    { date: 'Week 2', score: 72, confidence: 70 },
    { date: 'Week 3', score: 78, confidence: 75 },
    { date: 'Week 4', score: 85, confidence: 88 },
  ];

  const skillData = [
    { skill: 'React', level: 90 },
    { skill: 'Sys Design', level: 65 },
    { skill: 'Algorithms', level: 75 },
    { skill: 'Behavioral', level: 85 },
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-text">Progress Tracker</h1>
          <p className="text-gray-500 mt-1">Visualize your interview readiness and skill improvements over time.</p>
        </div>
        <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
          {['1w', '1m', '3m', 'YTD'].map(range => (
            <button 
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                timeRange === range 
                  ? 'bg-card text-text shadow-sm' 
                  : 'text-gray-500 hover:text-text'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Performance Trend Chart */}
        <Card className="h-96 flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-bold text-text">Overall Performance Trend</h2>
          </div>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', color: 'var(--text)' }}
                  itemStyle={{ fontWeight: 'bold' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }}/>
                <Line type="monotone" dataKey="score" name="Interview Score" stroke="#6366F1" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="confidence" name="Confidence Level" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Skill Breakdown Chart */}
        <Card className="h-96 flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <Target className="w-5 h-5 text-accent" />
            <h2 className="text-lg font-bold text-text">Skill Assessment</h2>
          </div>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e5e7eb"/>
                <XAxis type="number" domain={[0, 100]} stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis dataKey="skill" type="category" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} width={80} />
                <RechartsTooltip 
                  cursor={{fill: 'rgba(99, 102, 241, 0.05)'}}
                  contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', color: 'var(--text)' }}
                />
                <Bar dataKey="level" name="Competency %" fill="#8B5CF6" radius={[0, 4, 4, 0]} maxBarSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* History log */}
      <h2 className="text-xl font-bold text-text mt-8 mb-4">Recent History</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'System Design Mock', score: 78, date: '2 days ago' },
          { title: 'React Technical', score: 92, date: '1 week ago' },
          { title: 'Behavioral Round', score: 85, date: '2 weeks ago' }
        ].map((item, i) => (
          <Card key={i} className="flex items-start justify-between">
            <div>
              <h3 className="font-bold text-text">{item.title}</h3>
              <div className="flex items-center gap-1.5 mt-2 text-sm text-gray-500">
                <Clock className="w-3.5 h-3.5" /> {item.date}
              </div>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-xs text-gray-500 mb-1">Score</span>
              <Badge variant={item.score > 80 ? 'success' : 'warning'}>{item.score}</Badge>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
