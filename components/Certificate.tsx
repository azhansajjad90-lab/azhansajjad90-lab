
import React from 'react';
import { Course } from '../types';

const Certificate: React.FC<{ course: Course; userName: string }> = ({ course, userName }) => {
  return (
    <div className="bg-white p-12 border-[20px] border-slate-900 relative shadow-2xl max-w-4xl mx-auto my-12 text-center overflow-hidden">
      {/* Decorative Corners */}
      <div className="absolute top-0 left-0 w-32 h-32 border-t-[10px] border-l-[10px] border-yellow-500"></div>
      <div className="absolute bottom-0 right-0 w-32 h-32 border-b-[10px] border-r-[10px] border-yellow-500"></div>
      
      <div className="border-4 border-slate-100 p-12">
        <div className="text-blue-900 font-black text-4xl mb-2 tracking-tighter">HCA HEALTHCARE UK</div>
        <div className="text-slate-400 font-bold uppercase tracking-[0.4em] text-xs mb-12">Clinical Education & Training</div>
        
        <h1 className="text-6xl font-serif italic text-slate-800 mb-8">Certificate of Achievement</h1>
        <p className="text-slate-500 text-lg mb-4">This is to certify that</p>
        <h2 className="text-4xl font-bold text-slate-900 mb-8 underline decoration-blue-500 underline-offset-8 decoration-2">{userName}</h2>
        
        <p className="text-slate-500 text-lg mb-4">has successfully completed the professional training course in</p>
        <h3 className="text-3xl font-black text-blue-600 mb-12 uppercase tracking-wide">{course.title}</h3>
        
        <div className="grid grid-cols-2 gap-12 mt-16 items-end">
          <div className="text-center">
            <div className="font-serif italic text-2xl mb-2 text-slate-700">James Arbuthnot</div>
            <div className="h-px bg-slate-300 w-full mb-2"></div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Chief Clinical Officer</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold mb-2 text-slate-700">{new Date().toLocaleDateString('en-GB')}</div>
            <div className="h-px bg-slate-300 w-full mb-2"></div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Date of Completion</div>
          </div>
        </div>

        <div className="mt-16 flex justify-center">
          <div className="w-24 h-24 rounded-full border-4 border-yellow-500 flex items-center justify-center relative bg-yellow-50 shadow-inner">
            <span className="text-yellow-600 font-black text-[10px] text-center leading-none uppercase">Certified<br/>Healthcare<br/>Professional</span>
            <div className="absolute -bottom-2 -right-2 bg-blue-900 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs">UK</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certificate;
