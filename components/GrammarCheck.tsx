import React, { useState } from 'react';
import { Check, AlertTriangle, ArrowRight, CheckCircle, RotateCcw, Copy } from 'lucide-react';
import { checkGrammar } from '../services/geminiService';
import { GrammarAnalysis } from '../types';

const GrammarCheck: React.FC = () => {
  const [text, setText] = useState('');
  const [analysis, setAnalysis] = useState<GrammarAnalysis | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCheck = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setAnalysis(null);
    try {
      const result = await checkGrammar(text);
      setAnalysis(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
         <h2 className="text-2xl font-bold text-slate-800 mb-2 flex items-center gap-2">
            <CheckCircle className="text-indigo-600" /> Grammar Checker
        </h2>
        <p className="text-slate-600 mb-6">Paste your text below to check for grammar, spelling, and phrasing errors.</p>

        <div className="relative">
            <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type or paste English text here..."
            className="w-full h-40 p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none text-slate-700"
            />
            <button
            onClick={handleCheck}
            disabled={loading || !text}
            className="absolute bottom-4 right-4 px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors shadow-sm"
            >
            {loading ? 'Checking...' : 'Check Grammar'}
            </button>
        </div>
      </div>

      {analysis && (
        <div className="flex-1 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 overflow-y-auto animate-fade-in">
          <div className={`flex items-center gap-3 mb-6 p-4 rounded-xl ${analysis.errorsFound ? 'bg-amber-50 border border-amber-100' : 'bg-emerald-50 border border-emerald-100'}`}>
             {analysis.errorsFound ? (
                 <AlertTriangle className="text-amber-600" size={24} />
             ) : (
                 <CheckCircle className="text-emerald-600" size={24} />
             )}
             <div>
                 <h3 className={`font-bold ${analysis.errorsFound ? 'text-amber-800' : 'text-emerald-800'}`}>
                     {analysis.errorsFound ? 'Issues Found' : 'Perfect!'}
                 </h3>
                 <p className={`text-sm ${analysis.errorsFound ? 'text-amber-700' : 'text-emerald-700'}`}>
                     {analysis.errorsFound ? 'We found some ways to improve your text.' : 'Your text looks great! No errors found.'}
                 </p>
             </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Original</h4>
                  <div className="p-4 bg-red-50 text-red-900 rounded-xl border border-red-100 min-h-[100px]">
                      {text}
                  </div>
              </div>
              
              <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex justify-between">
                      <span>Corrected</span>
                      <button 
                        onClick={() => {navigator.clipboard.writeText(analysis.correctedText)}}
                        className="text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer"
                      >
                          <Copy size={12}/> Copy
                      </button>
                  </h4>
                  <div className="p-4 bg-green-50 text-green-900 rounded-xl border border-green-100 min-h-[100px]">
                      {analysis.correctedText}
                  </div>
              </div>
          </div>

          <div className="mt-8">
              <h4 className="text-lg font-bold text-slate-800 mb-3">Analysis & Explanation</h4>
              <div className="prose prose-slate max-w-none bg-slate-50 p-6 rounded-xl border border-slate-100">
                  <p className="whitespace-pre-line text-slate-700">{analysis.explanation}</p>
              </div>
          </div>
          
          <div className="mt-8 flex justify-center">
              <button 
                onClick={() => {
                    setText('');
                    setAnalysis(null);
                }}
                className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors"
              >
                  <RotateCcw size={16} /> Check another text
              </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GrammarCheck;
