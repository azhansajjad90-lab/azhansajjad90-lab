
import React, { useState, useEffect } from 'react';
import { Course } from '../types';

interface CheckoutProps {
  course: Course;
  onClose: () => void;
  onSuccess: () => void;
}

const CheckoutModal: React.FC<CheckoutProps> = ({ course, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [paymentStep, setPaymentStep] = useState<'details' | 'processing' | 'success'>('details');

  const handlePay = () => {
    setLoading(true);
    setPaymentStep('processing');
    
    // Simulate Stripe payment processing
    setTimeout(() => {
      setPaymentStep('success');
      setTimeout(() => {
        setLoading(false);
        onSuccess();
      }, 1500);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4 overflow-y-auto">
      <div className="bg-white rounded-[2rem] w-full max-w-[480px] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] animate-in zoom-in duration-300">
        
        {/* Stripe Header */}
        <div className="p-8 pb-4 flex justify-between items-start">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">HCA Healthcare Training</h2>
              <p className="text-slate-400 text-xs font-medium">HCA International Ltd.</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-300 hover:text-slate-500 transition-colors p-1">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {paymentStep === 'success' ? (
          <div className="p-12 text-center animate-in fade-in zoom-in-95 duration-500">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Payment Successful</h3>
            <p className="text-slate-500">We've sent a receipt to your email. Redirecting to your course...</p>
          </div>
        ) : paymentStep === 'processing' ? (
          <div className="p-12 text-center">
            <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mx-auto mb-8"></div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Processing Payment</h3>
            <p className="text-slate-500 text-sm">Please do not close this window</p>
          </div>
        ) : (
          <div className="p-8 pt-2">
            <div className="mb-8">
              <div className="flex justify-between items-end mb-1">
                <span className="text-slate-400 text-sm font-medium">Total due</span>
                <span className="text-4xl font-black text-slate-900 tracking-tight">£{course.price}.00</span>
              </div>
              <p className="text-slate-500 text-[13px]">{course.title}</p>
            </div>

            {/* Express Checkout */}
            <div className="space-y-3 mb-8">
              <button className="w-full bg-black text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.96.95-2.22 1.5-3.55 1.52-1.3-.02-2.3-.65-3.32-.65-.98 0-2.2.63-3.23.65-1.3-.02-2.58-.55-3.55-1.52-1.95-1.93-2.92-5.5-2.92-8.23 0-1.85.5-3.35 1.48-4.43.98-1.1 2.38-1.78 3.82-1.82 1.05.02 1.95.42 2.62.42.68 0 1.7-.42 2.85-.42 1.25.04 2.5.58 3.32 1.52.82.93 1.25 2.18 1.25 3.35 0 2.73-.97 6.3-2.92 8.23M12.03 7.25c-.02-1.1.4-2.12 1.15-2.9.75-.78 1.83-1.33 2.92-1.35.02 1.1-.4 2.15-1.15 2.93-.75.78-1.88 1.3-3 1.32z" /></svg>
                Apple Pay
              </button>
              <button className="w-full bg-[#eeeeee] text-slate-900 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#e5e5e5] transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                Google Pay
              </button>
            </div>

            <div className="flex items-center gap-4 mb-8">
              <div className="h-px bg-slate-100 flex-grow"></div>
              <span className="text-slate-300 text-[10px] font-black uppercase tracking-widest">Or pay by card</span>
              <div className="h-px bg-slate-100 flex-grow"></div>
            </div>

            <div className="space-y-6">
              <div className="group">
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 group-focus-within:text-blue-600 transition-colors">Card Information</label>
                <div className="border border-slate-200 rounded-xl overflow-hidden shadow-sm group-focus-within:border-blue-500 group-focus-within:ring-4 group-focus-within:ring-blue-50 transition-all">
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                    <input type="text" placeholder="Card number" className="bg-transparent w-full text-slate-900 focus:outline-none placeholder:text-slate-300" />
                    <div className="flex gap-1">
                      <div className="w-8 h-5 bg-slate-100 rounded-sm"></div>
                      <div className="w-8 h-5 bg-slate-100 rounded-sm"></div>
                    </div>
                  </div>
                  <div className="flex divide-x divide-slate-100">
                    <input type="text" placeholder="MM / YY" className="p-4 w-1/2 bg-transparent text-slate-900 focus:outline-none placeholder:text-slate-300" />
                    <input type="text" placeholder="CVC" className="p-4 w-1/2 bg-transparent text-slate-900 focus:outline-none placeholder:text-slate-300" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Billing address</label>
                <div className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                  <select className="p-4 w-full bg-transparent text-slate-900 focus:outline-none border-b border-slate-100">
                    <option>United Kingdom</option>
                    <option>United States</option>
                    <option>Canada</option>
                  </select>
                  <input type="text" placeholder="Postcode" className="p-4 w-full bg-transparent text-slate-900 focus:outline-none placeholder:text-slate-300" />
                </div>
              </div>
            </div>

            <button 
              disabled={loading}
              onClick={handlePay}
              className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl mt-10 hover:bg-slate-900 transition-all shadow-xl shadow-blue-600/20 active:scale-[0.98] disabled:opacity-50"
            >
              Pay £{course.price}.00
            </button>
            
            <div className="mt-8 flex items-center justify-center gap-2">
              <svg className="w-4 h-4 text-slate-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
              </svg>
              <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Secure payment powered by</span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Stripe</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutModal;
