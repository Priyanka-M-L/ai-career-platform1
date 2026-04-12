import React, { useState, useEffect } from 'react';
import { Settings2, Mic, PlayCircle, Loader2, Send } from 'lucide-react';
import VideoRecorder from '../components/VideoRecorder';
import ScoreCard from '../components/ScoreCard';
import SpeechAnalyticsCard from '../components/SpeechAnalyticsCard';
import EmotionAnalyticsCard from '../components/EmotionAnalyticsCard';

export default function MockInterview() {
  const [phase, setPhase] = useState('setup'); // setup, interview, evaluating, report
  
  const [setup, setSetup] = useState({
    role: 'Senior React Developer',
    difficulty: 'medium',
    questionCount: 3
  });

  const [currentQuestion, setCurrentQuestion] = useState('Can you explain the virtual DOM in React and how it differs from the real DOM?');
  const [answerText, setAnswerText] = useState('');
  const [liveEmotion, setLiveEmotion] = useState(null);
  
  const [timeLeft, setTimeLeft] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [report, setReport] = useState(null);
  const [error, setError] = useState('');
  const [recordedVideoUrl, setRecordedVideoUrl] = useState(null);

  useEffect(() => {
    let interval = null;
    if (timerActive && phase === 'interview') {
      interval = setInterval(() => {
        setTimeLeft(t => t + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timerActive, phase]);

  const startInterview = (e) => {
    e.preventDefault();
    setPhase('interview');
    setTimeLeft(0);
    setTimerActive(true);
    setAnswerText('');
    setLiveEmotion(null);
    setError('');
  };

  const handleTranscription = (text) => {
    setAnswerText(text);
  };

  const handleEmotionUpdate = (emotionData) => {
    setLiveEmotion(emotionData);
  };

  const submitEvaluation = async () => {
    setTimerActive(false);
    setPhase('evaluating');
    setEvaluating(true);
    setError('');

    try {
      const response = await fetch('http://localhost:8000/evaluate-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: setup.role,
          question: currentQuestion,
          user_answer: answerText || 'No transcription provided',
          ideal_answer: 'Detailed explanation regarding virtual DOM reconciliation, memory representation, and diffing algorithms.',
          duration_seconds: timeLeft,
          base64_image: ""
        })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || 'Evaluation failed.');
      
      // Merge final evaluated report with the last known emotion
      const finalReport = {
        ...data,
        emotion_analysis: liveEmotion || data.emotion_analysis
      };

      setReport(finalReport);
      setPhase('report');
    } catch (err) {
      setError(err.message || 'Network error occurred. Ensure backend is running.');
      setPhase('interview');
    } finally {
      setEvaluating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto pb-12">
      <div className="mb-8">
        <h1 className="text-4xl font-manrope font-bold text-on-surface mb-2">Adaptive Mock Interview</h1>
        <p className="text-on-surface-variant font-inter">Practice your responses with our real-time specialized AI engine.</p>
      </div>

      {phase === 'setup' && (
        <div className="glass-card max-w-2xl mx-auto mt-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center gap-3 mb-6 border-b border-outline-variant/15 pb-4">
            <Settings2 className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-bold font-manrope m-0">Session Configuration</h2>
          </div>

          <form onSubmit={startInterview} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-on-surface-variant mb-2">Target Role</label>
              <input 
                type="text" 
                className="input-ghost"
                value={setup.role}
                onChange={(e) => setSetup({...setup, role: e.target.value})}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-on-surface-variant mb-2">Difficulty</label>
                <select 
                  className="input-ghost appearance-none bg-surface-container-low"
                  value={setup.difficulty}
                  onChange={(e) => setSetup({...setup, difficulty: e.target.value})}
                >
                  <option value="easy">Easy (Entry Level)</option>
                  <option value="medium">Medium (Mid Level)</option>
                  <option value="hard">Hard (Senior Level)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface-variant mb-2">Questions</label>
                <input 
                  type="number" 
                  min="1" max="10"
                  className="input-ghost"
                  value={setup.questionCount}
                  onChange={(e) => setSetup({...setup, questionCount: parseInt(e.target.value)})}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-primary w-full flex justify-center items-center gap-2 mt-8">
              <PlayCircle className="w-5 h-5" /> Start Interview Session
            </button>
          </form>
        </div>
      )}

      {/* NEW LAYOUT: LEFT WEBCAM/QUESTION | RIGHT DASHBOARD */}
      {phase === 'interview' && (
        <div className="grid lg:grid-cols-12 gap-8 animate-in fade-in zoom-in-95 duration-500">
          
          {/* LEFT PANEL */}
          <div className="lg:col-span-7 space-y-6 flex flex-col">
            <div className="glass-card flex-1 flex flex-col justify-between">
              <div>
                 <div className="flex justify-between items-center mb-6">
                    <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider border border-primary/20">
                      Question 1 of {setup.questionCount}
                    </span>
                 </div>
                 <h2 className="text-2xl font-manrope font-semibold text-on-surface leading-normal mb-8 border-l-4 border-primary pl-4">
                   {currentQuestion}
                 </h2>
              </div>
              
              <div className="mt-auto">
                 <VideoRecorder 
                   onTranscription={handleTranscription} 
                   onEmotionUpdate={handleEmotionUpdate} 
                   onRecordingComplete={setRecordedVideoUrl}
                 />
              </div>
            </div>
          </div>

          {/* RIGHT PANEL - Dashboard */}
          <div className="lg:col-span-5 space-y-6">
             <div className="glass-panel p-6 rounded-2xl h-full flex flex-col">
                <h3 className="text-lg font-bold font-manrope mb-6 flex items-center gap-2">
                  <Mic className="w-5 h-5 text-secondary" /> Live Analytics
                </h3>
                
                <div className="space-y-6 flex-1">
                   {/* Emotion Card Placeholder/Live update */}
                   {liveEmotion ? (
                     <EmotionAnalyticsCard data={liveEmotion} />
                   ) : (
                     <div className="h-48 border-2 border-dashed border-outline-variant/30 rounded-xl flex flex-col items-center justify-center text-outline-variant bg-surface-container-low">
                        <Loader2 className="w-8 h-8 animate-spin mb-2 opacity-50" />
                        <p className="font-medium text-sm">Awaiting face feed...</p>
                     </div>
                   )}

                   {/* Answer Transcript Display */}
                   <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/15 flex-1 min-h-[150px]">
                      <h4 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">Live Transcript</h4>
                      {answerText ? (
                        <p className="text-on-surface text-sm italic">"{answerText}"</p>
                      ) : (
                        <p className="text-outline-variant text-sm">Recording will be transcribed here when finished...</p>
                      )}
                   </div>
                </div>

                <button 
                  onClick={submitEvaluation} 
                  className={`btn-primary w-full mt-6 flex justify-center items-center gap-2 ${(answerText === '') ? 'opacity-50 hover:scale-100' : ''}`}
                  disabled={answerText === ''}
                >
                  <Send className="w-4 h-4" /> Submit for Evaluation
                </button>
                {error && <p className="text-error text-xs mt-2 text-center">{error}</p>}
             </div>
          </div>
        </div>
      )}

      {phase === 'evaluating' && (
        <div className="flex flex-col items-center justify-center py-32 space-y-6 animate-in fade-in duration-500">
           <div className="relative">
             <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl animate-pulse"></div>
             <div className="w-20 h-20 bg-surface-container-high border border-primary/30 rounded-full flex items-center justify-center relative z-10">
               <Loader2 className="w-10 h-10 text-primary animate-spin" />
             </div>
           </div>
           <div className="text-center">
             <h2 className="text-2xl font-bold font-manrope text-on-surface mb-2">Analyzing response...</h2>
             <p className="text-on-surface-variant">Running NLP, speech fluency extraction, and emotion aggregation.</p>
           </div>
        </div>
      )}

      {phase === 'report' && report && (
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 max-w-5xl mx-auto">
           <div className="flex justify-between items-center mb-8">
             <h2 className="text-2xl font-bold text-on-surface m-0">Performance Insights</h2>
             <button onClick={() => setPhase('setup')} className="btn-secondary !text-sm !px-4 !py-2">Next Question</button>
           </div>

           <div className="grid lg:grid-cols-3 gap-8">
             <div className="lg:col-span-2 space-y-8">
               <ScoreCard report={report} />
               <div className="grid md:grid-cols-2 gap-8">
                 {report.speech_analysis && <SpeechAnalyticsCard data={report.speech_analysis} />}
                 {report.emotion_analysis && <EmotionAnalyticsCard data={report.emotion_analysis} />}
               </div>
             </div>

             <div className="lg:col-span-1">
               <div className="glass-card sticky top-8">
                 <h3 className="text-lg font-bold font-manrope text-on-surface mb-4 flex items-center gap-2">
                   <PlayCircle className="w-5 h-5 text-secondary" /> Video Playback
                 </h3>
                 {recordedVideoUrl ? (
                   <video src={recordedVideoUrl} controls className="w-full rounded-xl border border-outline-variant/30 shadow-lg bg-surface-container-lowest" />
                 ) : (
                   <div className="h-48 flex items-center justify-center border border-dashed border-outline-variant/30 rounded-xl bg-surface-container-low text-on-surface-variant text-sm">
                     Playback not recorded
                   </div>
                 )}
               </div>
             </div>
           </div>
        </div>
      )}
    </div>
  );
}
