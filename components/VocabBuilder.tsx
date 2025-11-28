import React, { useState } from 'react';
import { Search, Loader2, Volume2, Book, Sparkles } from 'lucide-react';
import { VocabCard } from '../types';
import { generateVocabulary } from '../services/geminiService';

const VocabBuilder: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [count, setCount] = useState(5);
  const [cards, setCards] = useState<VocabCard[]>([]);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    
    setLoading(true);
    setCards([]);
    try {
      const result = await generateVocabulary(topic, count);
      setCards(result);
    } catch (error) {
      console.error("Error generating vocabulary:", error);
      // Optional: Show error toast
    } finally {
      setLoading(false);
    }
  };

  const speakWord = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-2 flex items-center gap-2">
            <Book className="text-indigo-600" /> Vocabulary Builder
        </h2>
        <p className="text-slate-600 mb-6">Enter a topic (e.g., "Business", "Travel", "Cooking") and choose how many words to learn.</p>
        
        <div className="flex flex-col gap-4 max-w-xl">
          {/* Input and Search Button */}
          <div className="flex gap-3">
            <div className="relative flex-1">
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                placeholder="Enter a topic..."
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <Search className="absolute left-3 top-3.5 text-slate-400" size={18} />
            </div>
            <button
              onClick={handleGenerate}
              disabled={loading || !topic}
              className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-all shadow-md hover:shadow-lg"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
              Generate
            </button>
          </div>

          {/* Word Count Slider */}
          <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-xl border border-slate-100">
              <span className="text-sm font-medium text-slate-600 whitespace-nowrap min-w-[100px]">
                Word Count: <span className="text-indigo-600 font-bold text-base">{count}</span>
              </span>
              <input 
                type="range" 
                min="5" 
                max="20" 
                step="1"
                value={count} 
                onChange={(e) => setCount(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
              />
              <span className="text-xs text-slate-400 font-medium">5-20</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {cards.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-6">
            {cards.map((card, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
                <div className="flex justify-between items-start mb-3">
                    <div>
                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{card.word}</h3>
                        <span className="text-xs font-semibold px-2 py-1 bg-slate-100 text-slate-600 rounded-full mt-1 inline-block">{card.partOfSpeech}</span>
                    </div>
                    <button 
                        onClick={() => speakWord(card.word)}
                        className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors"
                        title="Listen to pronunciation"
                    >
                        <Volume2 size={20} />
                    </button>
                </div>
                
                <div className="space-y-3">
                    <div>
                        <p className="text-sm text-slate-500 font-medium uppercase tracking-wide text-[10px] mb-1">Definition</p>
                        <p className="text-slate-700 leading-snug">{card.definition}</p>
                    </div>
                    
                    <div>
                        <p className="text-sm text-slate-500 font-medium uppercase tracking-wide text-[10px] mb-1">Vietnamese</p>
                        <p className="text-emerald-700 font-medium">{card.translation}</p>
                    </div>

                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 mt-2">
                        <p className="text-sm text-slate-600 italic">"{card.example}"</p>
                    </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
           !loading && (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 opacity-60">
                <Book size={64} strokeWidth={1} className="mb-4"/>
                <p>No words generated yet. Try a topic!</p>
            </div>
           )
        )}
        
        {loading && (
             <div className="h-full flex items-center justify-center">
                 <div className="text-center">
                     <Loader2 size={48} className="animate-spin text-indigo-600 mx-auto mb-4" />
                     <p className="text-slate-500">Creating your vocabulary list...</p>
                 </div>
             </div>
        )}
      </div>
    </div>
  );
};

export default VocabBuilder;