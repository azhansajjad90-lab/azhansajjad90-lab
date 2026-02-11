
import React, { useState } from 'react';
import { getTrainingRecommendation } from '../services/geminiService';

const AIAssistant: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    const res = await getTrainingRecommendation(query);
    setResult(res);
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl border border-slate-100 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-2 h-full bg-blue-600"></div>
      <div className="flex items-center gap-4 mb-8">
        <div className="bg-blue-600 w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-600/30">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>
        </div>
        <h3 className="text-2xl font-black text-slate-900 tracking-tight">Training Advisor</h3>
      </div>
      
      <p className="text-slate-500 text-sm mb-8 leading-relaxed">Tell our clinical AI about your current role or career goals, and we'll recommend the mandatory training modules you need.</p>

      <form onSubmit={handleSearch} className="relative mb-8">
        <input 
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. I'm starting a job in a residential care home..."
          className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-5 pr-20 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all placeholder:text-slate-300"
        />
        <button 
          type="submit"
          disabled={loading}
          className="absolute right-3 top-3 bg-slate-900 hover:bg-blue-600 text-white w-14 h-14 rounded-xl flex items-center justify-center transition-all disabled:opacity-50"
        >
          {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <span className="text-xl">&rarr;</span>}
        </button>
      </form>

      {result && (
        <div className="bg-blue-50/50 p-6 rounded-3xl border border-blue-100 animate-in slide-in-from-bottom-4 duration-500">
          <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-2 block">Recommendation</span>
          <h4 className="text-lg font-bold text-slate-900 mb-2">{result.specialty}</h4>
          <p className="text-slate-600 text-sm mb-6 leading-relaxed">{result.recommendation}</p>
          <div className="flex justify-between items-center pt-4 border-t border-blue-100">
             <span className="text-xs font-bold text-slate-400 italic">{result.suggestedAction}</span>
             <button className="text-blue-600 font-bold text-xs hover:underline">View Course</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
