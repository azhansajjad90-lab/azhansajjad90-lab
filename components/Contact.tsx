
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
        <div>
          <span className="text-blue-600 font-black uppercase tracking-[0.4em] text-xs mb-6 block">Get in Touch</span>
          <h1 className="text-6xl font-black text-slate-900 mb-8 tracking-tighter leading-none">We're here <br/>to support you.</h1>
          <p className="text-xl text-slate-500 leading-relaxed mb-12">Whether you're a student needing clinical clarification or a healthcare provider seeking corporate training packages.</p>
          
          <div className="space-y-10">
            {[
              { t: 'General Support', v: '020 7079 4344', d: 'Available 9am - 5pm GMT' },
              { t: 'Corporate Sales', v: 'corporate@hcalondon.co.uk', d: 'Training packages for 20+ staff' },
              { t: 'Main Office', v: 'HCA International Ltd, London Bridge', d: '80 Victoria St, London' }
            ].map((item, i) => (
              <div key={i} className="flex gap-6">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">{item.t}</h4>
                  <p className="text-blue-600 font-bold mb-1">{item.v}</p>
                  <p className="text-slate-400 text-sm font-medium">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[3rem] p-12 shadow-2xl border border-slate-50 relative">
          {submitted ? (
            <div className="text-center py-20 animate-in fade-in zoom-in duration-500">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 text-4xl">✓</div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Message Received</h2>
              <p className="text-slate-500">Our team will get back to you within 24 business hours.</p>
              <button onClick={() => setSubmitted(false)} className="mt-8 text-blue-600 font-bold hover:underline">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">First Name</label>
                  <input required type="text" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Last Name</label>
                  <input required type="text" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Work Email</label>
                <input required type="email" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Department</label>
                <select className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all">
                  <option>Training Support</option>
                  <option>Corporate Sales</option>
                  <option>Certification Issues</option>
                  <option>Clinical Advice</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Message</label>
                <textarea required className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 h-40 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"></textarea>
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white font-black py-5 rounded-2xl hover:bg-slate-900 transition-all shadow-xl shadow-blue-600/20 active:scale-95">
                Send Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
