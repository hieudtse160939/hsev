
import React, { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Play, RefreshCw, Award, AlertCircle, ChevronRight, Volume2, Edit3, Check, Type } from 'lucide-react';
import { analyzePronunciation, getPracticeSentence } from '../services/geminiService';
import { IWindow, PronunciationAnalysis } from '../types';

const PronunciationCheck: React.FC = () => {
  const [targetText, setTargetText] = useState('The quick brown fox jumps over the lazy dog.');
  const [spokenText, setSpokenText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<PronunciationAnalysis | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Focus textarea when entering edit mode
  useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isEditing]);

  const handleGetSentence = async (level: 'easy' | 'medium' | 'hard') => {
    setLoading(true);
    setIsEditing(false); // Exit edit mode if picking a preset
    try {
      const sentence = await getPracticeSentence(level);
      setTargetText(sentence);
      setSpokenText('');
      setAnalysis(null);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const speakTarget = () => {
    if (!targetText.trim()) return;
    const utterance = new SpeechSynthesisUtterance(targetText);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  const toggleMic = () => {
    if (!targetText.trim()) {
        alert("Please enter some text to practice first.");
        return;
    }

    const w = window as unknown as IWindow;
    const SpeechRecognition = w.SpeechRecognition || w.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Your browser does not support Speech Recognition.");
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      setSpokenText('');
      setAnalysis(null);
    };
    
    recognition.onend = () => {
      setIsListening(false);
      // Automatically trigger analysis when recording stops if text was captured
    };
    
    recognition.onresult = async (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSpokenText(transcript);
      
      // Analyze immediately
      setLoading(true);
      try {
        const result = await analyzePronunciation(targetText, transcript);
        setAnalysis(result);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    recognition.start();
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-2 flex items-center gap-2">
           <Mic className="text-indigo-600" /> Pronunciation Checker
        </h2>
        <p className="text-slate-600 mb-6">Practice your speaking skills. Read the sentence aloud and get AI feedback.</p>

        {/* Mode Selection */}
        <div className="flex flex-wrap gap-2 mb-6">
           <button 
             onClick={() => handleGetSentence('easy')} 
             className="px-4 py-2 text-sm bg-green-50 text-green-700 rounded-lg hover:bg-green-100 font-medium transition-colors"
           >
             Easy Sentence
           </button>
           <button 
             onClick={() => handleGetSentence('medium')} 
             className="px-4 py-2 text-sm bg-yellow-50 text-yellow-700 rounded-lg hover:bg-yellow-100 font-medium transition-colors"
           >
             Medium Sentence
           </button>
           <button 
             onClick={() => handleGetSentence('hard')} 
             className="px-4 py-2 text-sm bg-red-50 text-red-700 rounded-lg hover:bg-red-100 font-medium transition-colors"
           >
             Hard Sentence
           </button>
           
           <div className="w-px h-8 bg-slate-200 mx-2 hidden sm:block"></div>

           <button 
             onClick={() => {
                 setIsEditing(true);
                 setTargetText('');
                 setAnalysis(null);
                 setSpokenText('');
             }} 
             className={`px-4 py-2 text-sm rounded-lg font-medium transition-colors flex items-center gap-2 ${isEditing ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
           >
             <Type size={16} />
             Custom Text
           </button>
        </div>

        {/* Target Text Display / Input */}
        <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 text-center mb-6 relative group transition-all">
           {isEditing ? (
             <div className="relative">
                <textarea
                    ref={textareaRef}
                    value={targetText}
                    onChange={(e) => setTargetText(e.target.value)}
                    placeholder="Type a word or sentence here to practice..."
                    className="w-full bg-white border-2 border-indigo-200 rounded-lg p-4 text-center text-xl md:text-2xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                    rows={3}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            setIsEditing(false);
                        }
                    }}
                />
                <button 
                    onClick={() => setIsEditing(false)}
                    className="absolute bottom-2 right-2 p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-xs font-bold flex items-center gap-1 shadow-sm"
                >
                    <Check size={14} /> Done
                </button>
             </div>
           ) : (
             <>
                <p className="text-2xl md:text-3xl font-medium text-slate-800 leading-relaxed font-serif min-h-[3rem] flex items-center justify-center">
                    "{targetText || "..."}"
                </p>
                
                <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                        onClick={() => setIsEditing(true)}
                        className="p-2 bg-white text-slate-400 hover:text-indigo-600 rounded-full shadow-sm hover:shadow-md transition-all border border-slate-100"
                        title="Edit Text"
                    >
                        <Edit3 size={18} />
                    </button>
                    <button 
                        onClick={speakTarget}
                        className="p-2 bg-white text-indigo-600 rounded-full shadow-sm hover:shadow-md transition-all border border-slate-100"
                        title="Listen to pronunciation"
                    >
                        <Volume2 size={18} />
                    </button>
                </div>
                {/* Mobile visible play button (since hover doesn't work well on mobile) */}
                <button 
                        onClick={speakTarget}
                        className="absolute bottom-[-16px] left-1/2 transform -translate-x-1/2 p-2 bg-indigo-100 text-indigo-600 rounded-full shadow-sm md:hidden"
                >
                        <Volume2 size={20} />
                </button>
             </>
           )}
        </div>

        {/* Controls */}
        <div className="flex flex-col items-center gap-4">
           <button
             onClick={toggleMic}
             disabled={loading || isEditing || !targetText.trim()}
             className={`
               w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-lg
               ${isListening 
                 ? 'bg-red-500 text-white animate-pulse ring-4 ring-red-200' 
                 : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-105 disabled:bg-slate-300 disabled:hover:scale-100 disabled:cursor-not-allowed'}
             `}
           >
             {isListening ? <MicOff size={32} /> : <Mic size={32} />}
           </button>
           <p className="text-sm text-slate-400 font-medium">
             {isListening ? 'Listening... Speak now!' : isEditing ? 'Finish editing to record' : 'Tap microphone to speak'}
           </p>
        </div>
      </div>

      {/* Analysis Results */}
      {(spokenText || loading) && (
        <div className="flex-1 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 animate-fade-in overflow-y-auto">
           {loading ? (
             <div className="flex items-center justify-center h-40">
                <RefreshCw className="animate-spin text-indigo-600 mr-3" />
                <span className="text-slate-500">Analyzing your pronunciation...</span>
             </div>
           ) : (
             <>
               {/* What was heard */}
               <div className="mb-6 pb-6 border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">We Heard</span>
                  <p className={`text-lg mt-2 ${analysis && analysis.score > 80 ? 'text-green-700' : 'text-slate-700'}`}>
                    {spokenText}
                  </p>
               </div>

               {analysis && (
                 <div className="space-y-6">
                    {/* Score */}
                    <div className="flex items-center gap-4">
                       <div className={`
                         w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold border-4
                         ${analysis.score >= 80 ? 'border-green-500 text-green-700 bg-green-50' : 
                           analysis.score >= 50 ? 'border-yellow-500 text-yellow-700 bg-yellow-50' : 
                           'border-red-500 text-red-700 bg-red-50'}
                       `}>
                         {analysis.score}
                       </div>
                       <div>
                         <h3 className="font-bold text-lg text-slate-900">
                           {analysis.score >= 80 ? 'Excellent!' : analysis.score >= 50 ? 'Good Effort!' : 'Keep Practicing'}
                         </h3>
                         <p className="text-slate-500 text-sm">Pronunciation Accuracy Score</p>
                       </div>
                    </div>

                    {/* Feedback */}
                    <div className="bg-indigo-50 p-5 rounded-xl border border-indigo-100">
                       <h4 className="font-bold text-indigo-900 mb-2 flex items-center gap-2">
                         <Award size={18} /> Feedback
                       </h4>
                       <p className="text-indigo-800 leading-relaxed">{analysis.feedback}</p>
                    </div>

                    {/* Mispronounced Words */}
                    {analysis.mispronouncedWords.length > 0 && (
                      <div>
                        <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                           <AlertCircle size={18} className="text-amber-500"/> Check these words
                        </h4>
                        <div className="flex flex-wrap gap-2">
                           {analysis.mispronouncedWords.map((word, i) => (
                             <span key={i} className="px-3 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded-lg text-sm font-medium">
                               {word}
                             </span>
                           ))}
                        </div>
                      </div>
                    )}

                    {/* Tips */}
                    {analysis.tips.length > 0 && (
                      <div>
                        <h4 className="font-bold text-slate-800 mb-3">Improvement Tips</h4>
                        <ul className="space-y-2">
                          {analysis.tips.map((tip, i) => (
                            <li key={i} className="flex items-start gap-2 text-slate-700 text-sm">
                               <ChevronRight size={16} className="text-indigo-500 mt-0.5 shrink-0" />
                               {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                 </div>
               )}
             </>
           )}
        </div>
      )}
    </div>
  );
};

export default PronunciationCheck;
