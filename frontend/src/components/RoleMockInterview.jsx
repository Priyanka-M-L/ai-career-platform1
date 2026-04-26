import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot, User, Mic, Square, AlertCircle, PlayCircle, CheckCircle, VideoOff, Activity } from 'lucide-react';

const QUESTION_BANK = {
  "Full Stack Developer": [
    "What is REST API?",
    "Explain the difference between SQL and NoSQL.",
    "How does React state work?",
    "What is the difference between frontend and backend?",
    "Explain authentication and authorization.",
    "What is middleware in Express.js?",
    "What is MongoDB?",
    "Explain the MERN stack.",
    "What are React props?",
    "What is useEffect in React?"
  ],
  "Frontend Developer": [
    "What is React?",
    "What is virtual DOM?",
    "Difference between let, var, and const.",
    "What is responsive design?",
    "Explain CSS flexbox.",
    "What are React hooks?",
    "What is Tailwind CSS?",
    "What is event handling in JavaScript?"
  ],
  "Backend Developer": [
    "What is Node.js?",
    "What is Express.js?",
    "What is an API?",
    "What is JWT authentication?",
    "What is database indexing?",
    "Difference between SQL and NoSQL.",
    "What is error handling in backend?"
  ],
  "Data Analyst": [
    "What is data cleaning?",
    "Explain SQL joins.",
    "What is data visualization?",
    "What is Power BI?",
    "Difference between WHERE and HAVING.",
    "What is a dashboard?"
  ],
  "default": [
    "Tell me about yourself.",
    "Explain your final year project.",
    "What are your strengths?",
    "Why should we hire you?",
    "Where do you see yourself in 5 years?"
  ]
};

export default function RoleMockInterview({ onExit }) {
  const navigate = useNavigate();
  const selectedRole = localStorage.getItem("selectedInterviewRole");
  const selectedRound = localStorage.getItem("selectedInterviewRound");
  const selectedInterviewer = localStorage.getItem("selectedInterviewer");

  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [answerText, setAnswerText] = useState("");
  const [answers, setAnswers] = useState([]);
  const [aiState, setAiState] = useState("idle"); 
  const [isFinished, setIsFinished] = useState(false);
  const [permissionError, setPermissionError] = useState("");

  // Live Analysis States
  const [stream, setStream] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [micActive, setMicActive] = useState(false);
  
  const [fillerWordsCount, setFillerWordsCount] = useState(0);
  const [fillerWordsList, setFillerWordsList] = useState([]);
  const [pauseCount, setPauseCount] = useState(0);
  const [repeatedWordsCount, setRepeatedWordsCount] = useState(0);
  const [weakPhrasesCount, setWeakPhrasesCount] = useState(0);

  const [isSpeakingLive, setIsSpeakingLive] = useState(false);
  const [suggestions, setSuggestions] = useState([]);

  const [evaluationResult, setEvaluationResult] = useState(null);
  const [allEvaluations, setAllEvaluations] = useState([]);
  
  const recognitionRef = useRef(null);
  const baseTextRef = useRef("");
  const videoRef = useRef(null);
  const isRecordingRef = useRef(false);
  
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const checkAudioRef = useRef(null);

  const FILLER_WORDS = ['um', 'uh', 'like', 'basically', 'actually', 'you know', 'so', 'hmm', 'ah'];

  useEffect(() => {
    if (!selectedRole) return;
    
    // Find role or default to default
    let roleKey = "default";
    if (QUESTION_BANK[selectedRole]) roleKey = selectedRole;
    else if (selectedRole.includes("Frontend")) roleKey = "Frontend Developer";
    else if (selectedRole.includes("Backend")) roleKey = "Backend Developer";
    else if (selectedRole.includes("Full Stack")) roleKey = "Full Stack Developer";
    else if (selectedRole.includes("Data")) roleKey = "Data Analyst";

    const roleQuestions = QUESTION_BANK[roleKey] || QUESTION_BANK["default"];
    setQuestions(roleQuestions);
    
    const introMessage = `Hello. Let's begin your ${selectedRole} interview.`;
    speakText(`${introMessage} ${roleQuestions[0]}`);

    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      if (recognitionRef.current) {
        try { recognitionRef.current.abort(); } catch(e){}
      }
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      if (checkAudioRef.current) cancelAnimationFrame(checkAudioRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedRole]);

  useEffect(() => {
    const newSuggestions = [];

    if (fillerWordsCount > 3) newSuggestions.push('Avoid filler words like "actually" and "basically"');
    if (pauseCount > 2) newSuggestions.push('Reduce long pauses');
    if (repeatedWordsCount > 0) newSuggestions.push('Speak confidently without repeating words');
    if (weakPhrasesCount > 0) newSuggestions.push('Avoid weak phrases like "I don\'t know", try to explain with examples');
    if (!cameraActive) newSuggestions.push('Maintain eye contact');

    const wordCount = answerText.split(" ").filter(w => w.length > 0).length;
    if (wordCount < 15 && isRecording) newSuggestions.push('Your answer is too short');

    setSuggestions(newSuggestions);
  }, [fillerWordsCount, pauseCount, repeatedWordsCount, weakPhrasesCount, cameraActive, answerText, isRecording]);

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.onstart = () => setAiState("speaking");
      utterance.onend = () => setAiState("idle");
      window.speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    if (cameraActive && stream && videoRef.current) {
      videoRef.current.srcObject = stream;
      videoRef.current.play().catch(e => console.error("Play error:", e));
    }
  }, [cameraActive, stream]);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setStream(mediaStream);
      setCameraActive(true);
      setMicActive(true);
      setPermissionError("");
    } catch (err) {
      console.error("Camera error:", err);
      setPermissionError("Please allow camera permission from browser settings.");
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
      setCameraActive(false);
      setMicActive(false);
    }
  };

  const toggleMic = () => {
    if (stream) {
      const audioTracks = stream.getAudioTracks();
      if (audioTracks.length > 0) {
        const enabled = !audioTracks[0].enabled;
        audioTracks[0].enabled = enabled;
        setMicActive(enabled);
      }
    }
  };

  const startLiveAnalysis = () => {
    setFillerWordsCount(0);
    setFillerWordsList([]);
    setPauseCount(0);
    setRepeatedWordsCount(0);
    setWeakPhrasesCount(0);
    setEvaluationResult(null);

    if (stream && micActive) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!audioContextRef.current || audioContextRef.current.state === 'closed') {
         audioContextRef.current = new AudioContext();
      }
      
      const audioCtx = audioContextRef.current;
      if (audioCtx.state === 'suspended') audioCtx.resume();
      
      const analyser = audioCtx.createAnalyser();
      const source = audioCtx.createMediaStreamSource(stream);
      source.connect(analyser);
      analyserRef.current = analyser;
      
      let isCurrentlySpeaking = false;
      let silenceStart = Date.now();

      const checkVolume = () => {
        if (!isRecordingRef.current) {
            setIsSpeakingLive(false);
            return;
        }
        const data = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(data);
        const volume = data.reduce((a, b) => a + b, 0) / data.length;

        if (volume > 10) {
           setIsSpeakingLive(true);
           if (!isCurrentlySpeaking) {
               isCurrentlySpeaking = true;
           }
           silenceStart = Date.now(); 
        } else {
           setIsSpeakingLive(false);
           if (isCurrentlySpeaking) {
               isCurrentlySpeaking = false;
               silenceStart = Date.now();
           } else {
               if (Date.now() - silenceStart > 2000) {
                   setPauseCount(prev => prev + 1);
                   silenceStart = Date.now(); 
               }
           }
        }
        checkAudioRef.current = requestAnimationFrame(checkVolume);
      };
      checkAudioRef.current = requestAnimationFrame(checkVolume);
    }
  };

  const handleStartAnswer = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setPermissionError("");
    setEvaluationResult(null);
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setPermissionError("Voice recognition is not supported in this browser. Please type your answer.");
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;

      recognition.onstart = () => {
        setIsRecording(true);
        isRecordingRef.current = true;
        setAiState("listening");
        baseTextRef.current = answerText;
        startLiveAnalysis();
      };

      recognition.onresult = (event) => {
        let currentTranscript = '';
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) currentTranscript += event.results[i][0].transcript;
          else interimTranscript += event.results[i][0].transcript;
        }
        
        const fullText = baseTextRef.current + (baseTextRef.current && !baseTextRef.current.endsWith(' ') ? ' ' : '') + currentTranscript + " " + interimTranscript;
        setAnswerText(fullText.trim());

        if (currentTranscript) {
           const textLower = currentTranscript.toLowerCase();
           
           // Filler Words
           const words = textLower.match(/\b(\w+|\w+\s\w+)\b/g) || [];
           const foundFillers = [];
           words.forEach(w => {
              if (FILLER_WORDS.includes(w)) foundFillers.push(w);
           });
           
           if (foundFillers.length > 0) {
               setFillerWordsCount(prev => prev + foundFillers.length);
               setFillerWordsList(prev => {
                   const newList = [...prev, ...foundFillers];
                   return newList.slice(-5);
               });
           }

           // Repeated Words
           const repeatedMatches = textLower.match(/\b(\w+)\s+\1\b/g);
           if (repeatedMatches) {
               setRepeatedWordsCount(prev => prev + repeatedMatches.length);
           }

           // Weak Phrases
           const weakPhrases = ["i don't know", "not sure", "no idea", "can't explain"];
           let weakCount = 0;
           weakPhrases.forEach(phrase => {
               if (textLower.includes(phrase)) weakCount++;
           });
           if (weakCount > 0) {
               setWeakPhrasesCount(prev => prev + weakCount);
           }

           baseTextRef.current += currentTranscript;
        }
      };

      recognition.onerror = (event) => {
        if (event.error === 'not-allowed') {
          setPermissionError("Microphone permission denied. You can type your answer manually.");
          setIsRecording(false);
          isRecordingRef.current = false;
          setAiState("idle");
        }
      };

      recognition.onend = () => {
        setIsRecording(false);
        isRecordingRef.current = false;
        setAiState("idle");
      };

      recognition.start();
      recognitionRef.current = recognition;
    } catch (e) {
      console.error(e);
      setPermissionError("Microphone permission denied. You can type your answer manually.");
    }
  };

  const evaluateAnswer = () => {
    const wordCount = answerText.split(" ").filter(w => w.length > 0).length;
    let answerScore = 10;
    if (wordCount < 15) answerScore -= 4;
    else if (wordCount < 30) answerScore -= 2;
    if (weakPhrasesCount > 0) answerScore -= 3;

    let commScore = 10;
    commScore -= Math.min(5, fillerWordsCount * 0.5);
    commScore -= Math.min(3, pauseCount * 0.5);
    commScore -= Math.min(2, repeatedWordsCount * 0.5);

    let confScore = 10;
    if (fillerWordsCount > 5 || pauseCount > 3 || weakPhrasesCount > 0) confScore -= 6;
    else if (fillerWordsCount > 2 || pauseCount > 1 || repeatedWordsCount > 1) confScore -= 3;

    if (!cameraActive) confScore -= 2;

    const totalMistakes = fillerWordsCount + pauseCount + repeatedWordsCount + weakPhrasesCount;

    const result = {
      answerScore: Math.max(1, Math.round(answerScore)),
      commScore: Math.max(1, Math.round(commScore)),
      confScore: Math.max(1, Math.round(confScore)),
      mistakesCount: totalMistakes,
      feedback: confScore > 7 ? "Great delivery and confidence." : "Need to work on smoothness and confidence.",
      suggestions: suggestions.length > 0 ? suggestions.join(". ") : "Keep up the good work. No major mistakes detected!"
    };

    setEvaluationResult(result);
    setAllEvaluations(prev => [...prev, result]);
  };

  const handleEndAnswer = () => {
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch(e){}
    }
    setIsRecording(false);
    isRecordingRef.current = false;
    setAiState("idle");
    evaluateAnswer();
  };

  const handleNextQuestion = () => {
    if (!answerText.trim()) {
      alert("Please answer before moving to next question.");
      return;
    }

    if (isRecording) {
      handleEndAnswer();
    }

    const newAnswers = [...answers, { 
      question: questions[currentQuestionIndex], 
      answer: answerText,
      evaluation: evaluationResult 
    }];
    setAnswers(newAnswers);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setAnswerText("");
      setEvaluationResult(null);
      setFillerWordsCount(0);
      setFillerWordsList([]);
      setPauseCount(0);
      setRepeatedWordsCount(0);
      setWeakPhrasesCount(0);
      setSuggestions([]);
      speakText(questions[currentQuestionIndex + 1]);
    } else {
      const finalReport = {
         role: selectedRole,
         questions: questions,
         answers: newAnswers,
         totalMistakes: allEvaluations.reduce((sum, ev) => sum + ev.mistakesCount, 0),
         avgConfidence: allEvaluations.length ? Math.round(allEvaluations.reduce((sum, ev) => sum + ev.confScore, 0) / allEvaluations.length) : 0,
         avgCommunication: allEvaluations.length ? Math.round(allEvaluations.reduce((sum, ev) => sum + ev.commScore, 0) / allEvaluations.length) : 0,
         avgAnswer: allEvaluations.length ? Math.round(allEvaluations.reduce((sum, ev) => sum + ev.answerScore, 0) / allEvaluations.length) : 0,
         feedback: "Interview completed. Review your metrics below."
      };
      localStorage.setItem("mockInterviewResults", JSON.stringify(finalReport));
      localStorage.setItem("mockInterviewAnswers", JSON.stringify(newAnswers));
      setIsFinished(true);
      stopCamera();
    }
  };

  if (!selectedRole) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900/50 flex items-center justify-center p-6">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl max-w-md w-full text-center border border-gray-100 dark:border-gray-700">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No interview setup found</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8">Please select a role first.</p>
          <button 
            onClick={() => navigate('/role-interviews')}
            className="w-full bg-primary hover:bg-primary/90 text-white font-medium py-3 rounded-xl transition-colors mb-4"
          >
            Go to Role Interviews
          </button>
        </div>
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 flex flex-col items-center">
        <div className="max-w-3xl w-full bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-100 dark:border-gray-700 text-center">
          <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6">Interview completed successfully</h2>
          
          <div className="mb-8 space-y-2 text-lg text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-900/50 p-6 rounded-xl border border-gray-100 dark:border-gray-700">
            <p><span className="font-bold text-gray-900 dark:text-white">Role:</span> {selectedRole}</p>
            <p><span className="font-bold text-gray-900 dark:text-white">Total questions answered:</span> {questions.length}</p>
          </div>
           
          <div className="space-y-6 mb-8 text-left">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Your Answers</h3>
            {answers.map((item, idx) => (
              <div key={idx} className="bg-gray-50 dark:bg-gray-900/50 p-6 rounded-xl border border-gray-100 dark:border-gray-700">
                 <p className="font-bold text-gray-900 dark:text-white mb-3">Q{idx+1}: {item.question}</p>
                 <p className="text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-100 dark:border-gray-700 mb-4">{item.answer}</p>
                 
                 {item.evaluation && (
                   <div className="grid grid-cols-3 gap-3">
                     <div className="bg-white dark:bg-gray-800 p-3 rounded-lg border border-gray-100 dark:border-gray-700 text-center">
                       <p className="text-[10px] text-gray-500 font-bold uppercase mb-1">Answer</p>
                       <p className="text-lg font-black text-primary">{item.evaluation.answerScore}/10</p>
                     </div>
                     <div className="bg-white dark:bg-gray-800 p-3 rounded-lg border border-gray-100 dark:border-gray-700 text-center">
                       <p className="text-[10px] text-gray-500 font-bold uppercase mb-1">Communication</p>
                       <p className="text-lg font-black text-primary">{item.evaluation.commScore}/10</p>
                     </div>
                     <div className="bg-white dark:bg-gray-800 p-3 rounded-lg border border-gray-100 dark:border-gray-700 text-center">
                       <p className="text-[10px] text-gray-500 font-bold uppercase mb-1">Confidence</p>
                       <p className="text-lg font-black text-primary">{item.evaluation.confScore}/10</p>
                     </div>
                   </div>
                 )}
              </div>
            ))}
          </div>
           
          <button 
            onClick={() => navigate('/dashboard')}
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl transition-colors shadow-sm"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4 flex flex-col items-center">
      <div className="max-w-6xl w-full mt-10">
        
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              AI Interview for: <span className="text-primary">{selectedRole}</span>
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1 capitalize font-medium">
              Round: {selectedRound?.replace('_', ' ')} &nbsp;|&nbsp; Interviewer: {selectedInterviewer}
            </p>
          </div>
          <button onClick={() => {
            localStorage.removeItem("selectedInterviewRole");
            navigate('/role-interviews');
          }} className="px-5 py-2 text-sm font-semibold text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            Exit
          </button>
        </div>

        {permissionError && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50 rounded-xl flex items-center gap-3 text-red-600 dark:text-red-400">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <p className="text-sm font-medium">{permissionError}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Panel: Camera & Live Analysis */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Camera Card */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="relative w-full aspect-video rounded-[16px] overflow-hidden mb-6 shadow-inner" style={{ minHeight: '320px', background: '#000' }}>
                <video 
                  ref={videoRef} 
                  autoPlay 
                  playsInline 
                  muted 
                  className={`w-full h-full object-cover transform -scale-x-100 absolute inset-0 ${cameraActive ? 'block' : 'hidden'}`} 
                />
                {!cameraActive && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500">
                    <VideoOff className="w-12 h-12 mb-2 opacity-50" />
                    <p className="font-medium">Camera preview not available</p>
                  </div>
                )}
                {cameraActive && (
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center pointer-events-none">
                     <span className="bg-black/50 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm">Camera is live</span>
                  </div>
                )}
                
                {/* Status Indicators */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <div className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold backdrop-blur-md ${cameraActive ? 'bg-green-500/80 text-white shadow-lg' : 'bg-red-500/80 text-white shadow-lg'}`}>
                    Camera: {cameraActive ? 'On' : 'Off'}
                  </div>
                  <div className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold backdrop-blur-md ${micActive ? 'bg-green-500/80 text-white shadow-lg' : 'bg-red-500/80 text-white shadow-lg'}`}>
                    Mic: {micActive ? 'On' : 'Off'}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 justify-center">
                {!cameraActive ? (
                  <button onClick={startCamera} className="px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all">
                    Start Camera
                  </button>
                ) : (
                  <button onClick={stopCamera} className="px-5 py-2.5 bg-red-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-red-500/20 hover:-translate-y-0.5 transition-all">
                    Stop Camera
                  </button>
                )}
                <button onClick={toggleMic} disabled={!cameraActive} className="px-5 py-2.5 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-xl text-sm font-bold disabled:opacity-50 transition-colors">
                  {micActive ? 'Mute Mic' : 'Unmute Mic'}
                </button>
              </div>
            </div>

            {/* Live Analysis Card */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <h3 className="text-lg font-bold text-text mb-5 flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" /> Live Mistake Detection
              </h3>
              
              <div className="grid grid-cols-4 gap-3 mb-5">
                <div className="bg-gray-50 dark:bg-gray-900/50 p-3 rounded-xl border border-gray-100 dark:border-gray-700 text-center">
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-1">Fillers</p>
                  <p className="text-2xl font-black text-primary">{fillerWordsCount}</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-900/50 p-3 rounded-xl border border-gray-100 dark:border-gray-700 text-center">
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-1">Repeats</p>
                  <p className="text-2xl font-black text-yellow-500">{repeatedWordsCount}</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-900/50 p-3 rounded-xl border border-gray-100 dark:border-gray-700 text-center">
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-1">Pauses</p>
                  <p className="text-2xl font-black text-orange-500">{pauseCount}</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-900/50 p-3 rounded-xl border border-gray-100 dark:border-gray-700 text-center">
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-1">Weak</p>
                  <p className="text-2xl font-black text-red-500">{weakPhrasesCount}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center p-3.5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-700">
                  <span className="text-sm font-semibold text-gray-600 dark:text-gray-300">Speaking Status</span>
                  <span className={`text-[10px] font-bold px-2.5 py-1 uppercase tracking-wide rounded-md ${isSpeakingLive ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400 animate-pulse' : 'bg-gray-200 text-gray-500 dark:bg-gray-700 dark:text-gray-400'}`}>
                    {isSpeakingLive ? 'Speaking' : 'Silent'}
                  </span>
                </div>
              </div>

              {suggestions.length > 0 && (
                <div className="mt-5 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800/50">
                  <p className="text-[10px] font-bold text-red-600 dark:text-red-400 uppercase tracking-wider mb-2 flex items-center gap-1.5"><AlertCircle className="w-3.5 h-3.5"/> Suggestions & Warnings</p>
                  <ul className="list-disc list-inside text-sm font-medium text-red-600 dark:text-red-400 space-y-1">
                    {suggestions.map((m, i) => <li key={i}>{m}</li>)}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel: AI Question & User Answer */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col relative h-full">
              
              <div className="flex items-center gap-3 mb-4 border-b border-gray-100 dark:border-gray-700 pb-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${aiState === 'speaking' ? 'bg-primary text-white animate-pulse' : 'bg-gray-100 dark:bg-gray-700 text-gray-500'}`}>
                  <Bot className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-text flex-1">Interviewer Question</h3>
                <button onClick={() => speakText(currentQuestion)} className="flex items-center gap-1.5 text-primary hover:text-primary/80 font-bold text-xs bg-primary/10 px-3 py-1.5 rounded-lg transition-colors">
                  <PlayCircle className="w-4 h-4" /> Replay
                </button>
              </div>

              <div className="mb-8 p-5 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-100 dark:border-gray-800">
                <p className="text-gray-800 dark:text-gray-200 font-medium text-lg leading-relaxed">
                  "{currentQuestion}"
                </p>
              </div>

              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-primary" /> Your Answer
              </h3>
              
              {isRecording ? (
                <div className="flex items-center gap-3 mb-4 p-3.5 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl border border-red-100 dark:border-red-800/50">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></span>
                  <span className="text-sm font-semibold">Listening to your answer...</span>
                </div>
              ) : (
                <div className="mb-4 p-3.5 bg-gray-50 dark:bg-gray-900/50 text-gray-500 dark:text-gray-400 rounded-xl border border-gray-100 dark:border-gray-800 text-sm font-medium">
                  Click "Start Answer" to record, or type your answer manually.
                </div>
              )}

              <textarea 
                value={answerText}
                onChange={(e) => setAnswerText(e.target.value)}
                placeholder="Type your answer here..."
                className="flex-1 w-full p-5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none resize-none text-gray-900 dark:text-white mb-6 min-h-[180px]"
              ></textarea>
              
              <div className="flex gap-4 w-full mb-6">
                <button 
                  onClick={handleStartAnswer}
                  disabled={isRecording}
                  className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold transition-all ${isRecording ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed border border-gray-200 dark:border-gray-700' : 'bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 hover:-translate-y-0.5'}`}
                >
                  <Mic className="w-5 h-5" /> Start Answer
                </button>
                <button 
                  onClick={handleEndAnswer}
                  disabled={!isRecording}
                  className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold transition-all ${!isRecording ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed border border-gray-200 dark:border-gray-700' : 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/20 hover:-translate-y-0.5'}`}
                >
                  <Square className="w-5 h-5" fill="currentColor" /> End Answer
                </button>
              </div>

              {evaluationResult && (
                <div className="mb-6 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl p-5 border border-indigo-100 dark:border-indigo-800/50 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h4 className="text-sm font-bold text-indigo-900 dark:text-indigo-200 mb-4 flex items-center gap-2 uppercase tracking-wider">
                    <CheckCircle className="w-4 h-4 text-indigo-500" /> Answer Evaluation
                  </h4>
                  <div className="grid grid-cols-4 gap-3 mb-4">
                    <div className="text-center p-2.5 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-indigo-50 dark:border-indigo-900/50">
                      <p className="text-[10px] text-gray-500 font-bold uppercase mb-0.5">Content</p>
                      <p className="text-lg font-black text-indigo-600">{evaluationResult.answerScore}/10</p>
                    </div>
                    <div className="text-center p-2.5 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-indigo-50 dark:border-indigo-900/50">
                      <p className="text-[10px] text-gray-500 font-bold uppercase mb-0.5">Speech</p>
                      <p className="text-lg font-black text-indigo-600">{evaluationResult.commScore}/10</p>
                    </div>
                    <div className="text-center p-2.5 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-indigo-50 dark:border-indigo-900/50">
                      <p className="text-[10px] text-gray-500 font-bold uppercase mb-0.5">Confidence</p>
                      <p className="text-lg font-black text-indigo-600">{evaluationResult.confScore}/10</p>
                    </div>
                    <div className="text-center p-2.5 bg-red-50 dark:bg-red-900/20 rounded-lg shadow-sm border border-red-100 dark:border-red-900/50">
                      <p className="text-[10px] text-red-500 font-bold uppercase mb-0.5">Mistakes</p>
                      <p className="text-lg font-black text-red-600">{evaluationResult.mistakesCount}</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm text-indigo-900 dark:text-indigo-200 bg-white/50 dark:bg-gray-800/50 p-3 rounded-lg">
                    <p className="font-medium"><strong>Feedback:</strong> {evaluationResult.feedback}</p>
                    <p className="font-medium"><strong>Improvement Tips:</strong> {evaluationResult.suggestions}</p>
                  </div>
                </div>
              )}

              <div className="flex justify-between items-center pt-4 mt-auto border-t border-gray-100 dark:border-gray-800">
                <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider px-3 py-1 bg-gray-50 dark:bg-gray-900 rounded-full">
                  Question {currentQuestionIndex + 1} of {questions.length}
                </span>
                <button 
                  onClick={handleNextQuestion}
                  className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 font-bold px-6 py-3 rounded-xl transition-all shadow-md hover:shadow-lg"
                >
                  {isLastQuestion ? "Finish Interview" : "Next Question"}
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
