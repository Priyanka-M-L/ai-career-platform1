import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import { Search, ChevronDown, CheckCircle, Clock, AlertCircle, MessageSquare, LifeBuoy, ThumbsUp, Plus } from 'lucide-react';

export default function Support() {
  const [activeTab, setActiveTab] = useState('help');
  const [searchQuery, setSearchQuery] = useState('');
  const [openAccordion, setOpenAccordion] = useState(null);

  // FAQ Data Structure
  const allFaqs = [
    {
      category: 'Resume / ATS',
      questions: [
        { id: '1', q: 'Why is my resume failing the ATS score?', a: 'Make sure you are using a standard format (PDF/DOCX) without complex graphics or columns. Our parser needs standard, machine-readable text blocks.' },
        { id: '2', q: 'How does the skill extraction work?', a: 'Our NLP model analyzes the semantic context of your bullet points to infer both hard and soft skills. Avoid simply listing keywords; wrap them in achievement statements.' },
      ]
    },
    {
      category: 'Role Matching',
      questions: [
        { id: '3', q: 'How are roles suggested for me?', a: 'Roles are suggested by mapping the vectors of your extracted resume skills against live job descriptions and current tech stack requirements.' },
        { id: '4', q: 'How can I improve my match score?', a: 'Update your "Preferences" page with specific backup roles and missing skills, and ensure your resume contains recent, quantifiable impact.' },
      ]
    },
    {
      category: 'Mock Interview',
      questions: [
        { id: '5', q: 'How do adaptive interviews work?', a: 'The AI listens to your responses in real-time, tailoring subsequent follow-up questions organically based on where you lacked depth or faltered.' },
        { id: '6', q: 'Where do the questions come from?', a: 'Questions are synthesized from a live database of top-tier company interview scripts across behavioral and technical domains.' },
      ]
    },
    {
      category: 'Evaluation & Analytics',
      questions: [
        { id: '7', q: 'How is the confidence score calculated?', a: 'We measure voice pitch variation, volume consistency, and speech rate to determine a relative confidence percentile.' },
        { id: '8', q: 'What counts as a filler word?', a: 'We strictly detect ums, ahs, likes, literallys, and prolonged pauses that interrupt natural syntactic flow.' },
      ]
    },
  ];

  // Placeholder Mock Issues
  const mockIssues = [
    { id: 'TKT-9201', title: 'Resume PDF failing to extract formatting', status: 'In Progress', date: 'Oct 24, 2023', desc: 'The system infinite loops when I upload my exported Canva PDF.' },
    { id: 'TKT-8442', title: 'Microphone permissions denied inherently', status: 'Open', date: 'Oct 28, 2023', desc: 'Browser blocked mic access despite clearing site settings multiple times.' },
    { id: 'TKT-1029', title: 'Dashboard analytics mismatch', status: 'Resolved', date: 'Sep 12, 2023', desc: 'My total interview score averaged out incorrectly last Tuesday.' },
  ];

  // Search Filter Logic
  const filteredFaqs = allFaqs.map(category => {
    return {
      category: category.category,
      questions: category.questions.filter(item => 
        item.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.a.toLowerCase().includes(searchQuery.toLowerCase())
      )
    };
  }).filter(category => category.questions.length > 0);

  // Status Badge Helper
  const getStatusBadge = (status) => {
    switch(status) {
      case 'Open': return <Badge variant="danger" className="bg-red-50 text-red-600 border-red-200">Open</Badge>;
      case 'In Progress': return <Badge variant="warning" className="bg-yellow-50 text-yellow-600 border-yellow-200">In Progress</Badge>;
      case 'Resolved': return <Badge variant="success" className="bg-green-50 text-green-600 border-green-200">Resolved</Badge>;
      default: return null;
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Open': return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'In Progress': return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'Resolved': return <CheckCircle className="w-5 h-5 text-green-500" />;
      default: return null;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3">
            <LifeBuoy className="w-8 h-8 text-indigo-500" /> Support Center
          </h1>
          <p className="text-gray-500 mt-2 max-w-xl">Find answers to your questions or raise a ticket directly with our engineering team.</p>
        </div>
      </div>

      {/* Custom Tabs */}
      <div className="flex space-x-1 border-b border-gray-200 dark:border-gray-700">
        <button 
          className={`pb-3 px-4 text-sm font-bold border-b-2 transition-all ${activeTab === 'help' ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
          onClick={() => setActiveTab('help')}
        >
          Help Centre
        </button>
        <button 
          className={`pb-3 px-4 text-sm font-bold border-b-2 transition-all ${activeTab === 'issues' ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
          onClick={() => setActiveTab('issues')}
        >
          My Issues
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'help' && (
        <div className="space-y-6">
          {/* Dynamic Search */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-12 pr-4 py-4 border border-gray-200 dark:border-gray-700 rounded-2xl bg-white dark:bg-gray-800 shadow-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 transition-all text-lg placeholder:text-gray-400"
              placeholder="Search for articles, questions, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Render FAQs */}
          <div className="space-y-8 mt-8">
            {filteredFaqs.length === 0 ? (
              <div className="text-center py-12">
                <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">No exact matches found</h3>
                <p className="text-gray-500">Try rephrasing your question or navigating to the My Issues tab to contact support.</p>
              </div>
            ) : (
              filteredFaqs.map((cat, idx) => (
                <div key={idx}>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 pl-1">{cat.category}</h2>
                  <div className="space-y-3">
                    {cat.questions.map((q) => (
                      <Card key={q.id} className="cursor-pointer overflow-hidden transition-all duration-300 p-0" animate={false} onClick={() => setOpenAccordion(openAccordion === q.id ? null : q.id)}>
                        <div className="p-5 flex justify-between items-center bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                          <h3 className="font-semibold text-gray-900 dark:text-white">{q.q}</h3>
                          <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${openAccordion === q.id ? 'rotate-180' : ''}`} />
                        </div>
                        <div 
                          className={`transition-all duration-300 px-5 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-700 overflow-hidden ${openAccordion === q.id ? 'max-h-96 py-5 opacity-100' : 'max-h-0 py-0 opacity-0 border-t-0'}`}
                        >
                          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{q.a}</p>
                          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex gap-4">
                            <button className="flex items-center gap-2 text-xs font-semibold text-gray-500 hover:text-indigo-600 transition-colors bg-white dark:bg-gray-800 px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-700 shadow-sm">
                              <ThumbsUp className="w-3.5 h-3.5" /> Mark Helpful
                            </button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {activeTab === 'issues' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Active Tickets</h2>
            <Button className="flex items-center gap-2"><Plus className="w-4 h-4"/> Raise New Issue</Button>
          </div>

          <div className="space-y-4">
            {mockIssues.map((issue) => (
              <Card key={issue.id} className="hover:-translate-y-1 transition-transform p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="mt-0.5">
                      {getStatusIcon(issue.status)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">{issue.title}</h3>
                      <p className="text-sm font-medium text-gray-400 mt-0.5">{issue.id} • Opened on {issue.date}</p>
                    </div>
                  </div>
                  {getStatusBadge(issue.status)}
                </div>
                <p className="text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700">
                  "{issue.desc}"
                </p>
                <div className="mt-4 flex justify-end">
                  <Button variant="ghost" className="text-sm">View Details & Updates</Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
