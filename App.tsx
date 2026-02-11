
import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import AdminBar from './components/AdminBar';
import Dashboard from './components/Dashboard';
import Insights from './components/Insights';
import AIAssistant from './components/AIAssistant';
import CheckoutModal from './components/CheckoutModal';
import Certificate from './components/Certificate';
import Contact from './components/Contact';
import LoginModal from './components/LoginModal';
import { COURSES as initialCourses } from './constants';
import { Course, Enrollment, User } from './types';

declare global {
  interface Window {
    html2pdf: any;
  }
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [checkoutCourse, setCheckoutCourse] = useState<Course | null>(null);
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [pendingCourse, setPendingCourse] = useState<Course | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleEnrollClick = (course: Course) => {
    if (!user) {
      setPendingCourse(course);
      setShowLoginModal(true);
    } else {
      setCheckoutCourse(course);
    }
  };

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    setShowLoginModal(false);
    if (pendingCourse) {
      setCheckoutCourse(pendingCourse);
      setPendingCourse(null);
    }
  };

  const purchaseCourse = (course: Course) => {
    const enrollment: Enrollment = {
      courseId: course.id,
      status: 'purchased',
      purchasedAt: new Date().toISOString()
    };
    setEnrollments(prev => [...prev, enrollment]);
    setCheckoutCourse(null);
    setActiveTab('mylearning');
  };

  const completeCourse = (courseId: string) => {
    setEnrollments(prev => prev.map(e => 
      e.courseId === courseId ? { ...e, status: 'completed' } : e
    ));
    setActiveCourse(null);
  };

  const addCourse = (newCourse: Course) => {
    setCourses(prev => [...prev, newCourse]);
  };

  const deleteCourse = (id: string) => {
    setCourses(prev => prev.filter(c => c.id !== id));
  };

  const updateCourse = (updatedCourse: Course) => {
    setCourses(prev => prev.map(c => c.id === updatedCourse.id ? updatedCourse : c));
  };

  const downloadCertificate = () => {
    const element = document.getElementById('certificate-to-download');
    if (element && window.html2pdf) {
      setIsDownloading(true);
      const opt = {
        margin: 0.2,
        filename: `HCA-Certificate-${activeCourse?.title.replace(/\s+/g, '-')}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 3, useCORS: true, logging: false, letterRendering: true },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'landscape' }
      };
      
      window.html2pdf()
        .set(opt)
        .from(element)
        .save()
        .then(() => setIsDownloading(false))
        .catch((err: any) => {
          console.error('PDF Download Error:', err);
          setIsDownloading(false);
        });
    } else {
      window.print();
    }
  };

  const isPurchased = (id: string) => enrollments.some(e => e.courseId === id);
  const isCompleted = (id: string) => enrollments.some(e => e.courseId === id && e.status === 'completed');

  const renderContent = () => {
    if (activeTab === 'dashboard') {
      return (
        <Dashboard 
          courses={courses} 
          onAddCourse={addCourse} 
          onDeleteCourse={deleteCourse} 
          onUpdateCourse={updateCourse} 
        />
      );
    }

    switch (activeTab) {
      case 'home':
        return (
          <div className="space-y-32 pb-32">
            {/* Hero Section */}
            <section className="relative h-[800px] flex items-center overflow-hidden">
              <div className="absolute inset-0 z-0">
                <img 
                  src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=2000" 
                  alt="Medical Training" 
                  className="w-full h-full object-cover brightness-[0.25]"
                />
              </div>
              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white w-full">
                <div className="max-w-3xl animate-in fade-in slide-in-from-left duration-1000">
                  <div className="flex items-center gap-4 mb-8">
                    <span className="h-0.5 w-12 bg-blue-500"></span>
                    <span className="text-sm font-black uppercase tracking-[0.4em] text-blue-400">UK's Leading Care Provider</span>
                  </div>
                  <h1 className="text-7xl md:text-8xl font-black mb-8 leading-[1.05] tracking-tighter">
                    Empowering <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">Care Leaders.</span>
                  </h1>
                  <p className="text-xl text-slate-300 mb-12 leading-relaxed max-w-xl font-medium">
                    Professional clinical training designed by world-renowned specialists. Master mandatory standards with 100% online flexibility.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-6">
                    <button 
                      onClick={() => setActiveTab('courses')} 
                      className="bg-blue-600 text-white px-12 py-5 rounded-2xl font-bold text-lg hover:bg-white hover:text-blue-600 transition-all shadow-2xl shadow-blue-600/20 active:scale-95"
                    >
                      Start Learning Now
                    </button>
                    <button 
                      onClick={() => setActiveTab('contact')}
                      className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-12 py-5 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all"
                    >
                      Corporate Inquiry
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Trust Bar */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-40 relative z-20">
              <div className="bg-white rounded-[3rem] shadow-2xl p-12 flex flex-wrap justify-center items-center gap-12 border border-slate-50">
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-black text-slate-900 mb-1">98%</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Satisfaction</span>
                </div>
                <div className="h-12 w-px bg-slate-100 hidden md:block"></div>
                {['NHS', 'BUPA', 'AXA', 'AVIVA', 'VITALITY'].map((brand) => (
                  <span key={brand} className="text-2xl font-black text-slate-200 tracking-tighter hover:text-slate-400 transition-colors cursor-default">
                    {brand}
                  </span>
                ))}
              </div>
            </section>

            {/* Featured Courses Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
                <div>
                  <h2 className="text-5xl font-black text-slate-900 mb-6 tracking-tight">Essential Training Modules</h2>
                  <p className="text-slate-500 max-w-2xl text-lg leading-relaxed">
                    Our most sought-after accredited courses. Every module is created by HCA's clinical excellence team to exceed national standards.
                  </p>
                </div>
                <button onClick={() => setActiveTab('courses')} className="group flex items-center gap-3 text-blue-600 font-bold text-lg hover:gap-5 transition-all">
                  Browse Full Catalog <span className="text-2xl">&rarr;</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {courses.slice(0, 3).map(course => (
                  <div key={course.id} className="group bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] transition-all duration-500 relative flex flex-col">
                    <div className="absolute top-8 right-10 text-4xl grayscale group-hover:grayscale-0 transition-all group-hover:scale-125 duration-500">{course.icon}</div>
                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-4 block">{course.category}</span>
                    <h3 className="text-3xl font-bold text-slate-900 mb-6 pr-10">{course.title}</h3>
                    <p className="text-slate-500 leading-relaxed mb-10 flex-grow">{course.description}</p>
                    <div className="flex items-center justify-between pt-8 border-t border-slate-50">
                      <div className="flex flex-col">
                        <span className="text-3xl font-black text-slate-900 tracking-tighter">£{course.price}</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">One-time payment</span>
                      </div>
                      <button 
                        onClick={() => handleEnrollClick(course)}
                        className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold text-sm hover:bg-blue-600 transition-all active:scale-95"
                      >
                        Enroll
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Why Us Section */}
            <section className="bg-slate-900 py-32 text-white overflow-hidden relative">
              <div className="absolute -top-64 -right-64 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]"></div>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                  <div className="relative">
                    <div className="relative rounded-[3rem] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700">
                      <img src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=1000" alt="Training" className="w-full h-[500px] object-cover" />
                    </div>
                    <div className="absolute -bottom-10 -right-10 bg-blue-600 p-8 rounded-[2rem] shadow-2xl hidden md:block">
                      <span className="text-4xl font-black block">10k+</span>
                      <span className="text-xs font-bold uppercase tracking-widest text-blue-200">Certificates Issued</span>
                    </div>
                  </div>
                  <div>
                    <h2 className="text-5xl font-bold mb-10 leading-tight">Professional standards <br/>from the hospital up.</h2>
                    <div className="space-y-8">
                      {[
                        { t: 'Clinically Verified', d: 'Content reviewed by senior consultants and safety leads.' },
                        { t: 'Instant Certification', d: 'Get your accredited PDF certificate the moment you pass.' },
                        { t: 'Lifetime Access', d: 'Return to your course materials anytime for reference.' }
                      ].map((item, i) => (
                        <div key={i} className="flex gap-6">
                          <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 text-blue-400">
                            <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                          </div>
                          <div>
                            <h4 className="text-xl font-bold mb-2">{item.t}</h4>
                            <p className="text-slate-400 leading-relaxed">{item.d}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* AI Career Advisor */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-blue-600 rounded-[4rem] p-16 md:p-24 flex flex-col lg:flex-row items-center gap-20 overflow-hidden relative shadow-2xl shadow-blue-600/20">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-24"></div>
                <div className="lg:w-1/2 relative z-10">
                  <h2 className="text-5xl font-black text-white mb-8 tracking-tighter leading-none">Find your <br/>perfect path.</h2>
                  <p className="text-blue-100 text-lg mb-12 leading-relaxed">Not sure which courses are mandatory for your specific role? Ask our clinical AI advisor for a tailored training roadmap.</p>
                  <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="bg-white text-blue-600 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-slate-900 hover:text-white transition-all">Launch Advisor</button>
                </div>
                <div className="lg:w-1/2 w-full">
                  <AIAssistant />
                </div>
              </div>
            </section>
          </div>
        );

      case 'courses':
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <h1 className="text-6xl font-black text-slate-900 mb-6 tracking-tighter">Course Catalog</h1>
            <p className="text-slate-500 text-xl mb-16 max-w-2xl">Access professional-grade healthcare education on-demand.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {courses.map(course => (
                <div key={course.id} className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm flex flex-col hover:shadow-2xl transition-all duration-500 group">
                  <div className="bg-slate-50 h-48 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-700">
                    {course.icon}
                  </div>
                  <div className="p-8 flex-grow flex flex-col">
                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-3">{course.category}</span>
                    <h3 className="text-xl font-bold text-slate-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors">{course.title}</h3>
                    <p className="text-slate-500 text-sm mb-8 line-clamp-2 leading-relaxed">{course.description}</p>
                    <div className="mt-auto flex items-center justify-between pt-6 border-t border-slate-50">
                      <span className="text-2xl font-black text-slate-900">£{course.price}</span>
                      {isPurchased(course.id) ? (
                        <button onClick={() => setActiveTab('mylearning')} className="bg-green-100 text-green-700 px-5 py-2.5 rounded-xl font-bold text-xs">Access Now</button>
                      ) : (
                        <button onClick={() => handleEnrollClick(course)} className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold text-xs hover:bg-slate-900 transition-colors">Enroll Now</button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'contact':
        return <Contact />;

      case 'mylearning':
        const purchasedCourses = courses.filter(c => isPurchased(c.id));
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
             <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div>
                <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tighter">My Learning</h1>
                <p className="text-slate-500 text-lg">Your progress, records, and clinical certificates.</p>
              </div>
              <div className="bg-white px-10 py-6 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 flex items-center gap-6">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block mb-1 uppercase tracking-widest">Enrollments</span>
                  <span className="text-3xl font-black text-blue-600 leading-none">{purchasedCourses.length}</span>
                </div>
                <div className="w-px h-10 bg-slate-100"></div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block mb-1 uppercase tracking-widest">Completed</span>
                  <span className="text-3xl font-black text-slate-900 leading-none">{enrollments.filter(e => e.status === 'completed').length}</span>
                </div>
              </div>
            </div>

            {purchasedCourses.length === 0 ? (
              <div className="text-center py-40 bg-white rounded-[4rem] border border-slate-100 shadow-sm">
                <div className="text-8xl mb-8">📚</div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">No Courses Yet</h2>
                <p className="text-slate-500 mb-10 max-w-sm mx-auto">Start your clinical excellence journey by browsing our accredited catalog.</p>
                <button onClick={() => setActiveTab('courses')} className="bg-blue-600 text-white px-12 py-5 rounded-2xl font-bold shadow-2xl shadow-blue-600/20 hover:scale-105 transition-all">Explore Courses</button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {purchasedCourses.map(course => {
                  const completed = isCompleted(course.id);
                  return (
                    <div key={course.id} className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm flex flex-col sm:flex-row gap-10 items-center hover:shadow-2xl transition-all duration-500 group">
                      <div className="w-28 h-28 bg-slate-50 rounded-[2rem] flex items-center justify-center text-6xl group-hover:rotate-6 transition-transform">
                        {course.icon}
                      </div>
                      <div className="flex-grow">
                        <div className="flex justify-between items-start mb-4">
                          <h3 className="text-2xl font-bold text-slate-900 tracking-tight leading-tight">{course.title}</h3>
                          {completed && <span className="bg-green-100 text-green-700 text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest">Verified</span>}
                        </div>
                        <div className="flex gap-4 mb-8">
                          <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">⏱️ {course.duration}</span>
                          <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">🎓 CPD Accredited</span>
                        </div>
                        <button 
                          onClick={() => setActiveCourse(course)}
                          className={`w-full py-4 rounded-2xl font-bold text-sm transition-all shadow-lg ${completed ? 'bg-slate-900 text-white hover:bg-blue-600' : 'bg-blue-600 text-white hover:bg-slate-900 shadow-blue-600/10'}`}
                        >
                          {completed ? 'View Certification' : 'Resume Learning'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );

      case 'insights':
        return <Insights />;

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fafafa]">
      <AdminBar isAdmin={isAdminMode} setIsAdmin={setIsAdminMode} activeTab={activeTab} setActiveTab={setActiveTab} />
      <Header activeTab={activeTab} setActiveTab={setActiveTab} user={user} onLogout={() => setUser(null)} />
      
      <main className="flex-grow">
        {activeCourse ? (
          <div className="bg-slate-950 min-h-screen p-4 md:p-12 text-white">
            <div className="max-w-7xl mx-auto">
              <div className="flex justify-between items-center mb-12">
                <button onClick={() => setActiveCourse(null)} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group">
                  <span className="text-2xl group-hover:-translate-x-1 transition-transform">&larr;</span> Back to Portal
                </button>
                <div className="text-center">
                  <h1 className="text-xl md:text-3xl font-black tracking-tighter">{activeCourse.title}</h1>
                  <span className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.4em]">Clinical Training Module</span>
                </div>
                <div className="w-32 md:w-64 h-2 bg-slate-900 rounded-full overflow-hidden hidden sm:block">
                  <div className={`h-full bg-blue-500 transition-all duration-1000 ${isCompleted(activeCourse.id) ? 'w-full' : 'w-1/3'}`}></div>
                </div>
              </div>

              {isCompleted(activeCourse.id) ? (
                <div className="animate-in fade-in zoom-in-95 duration-1000">
                  <div id="certificate-to-download">
                    <Certificate course={activeCourse} userName={user?.name || "Professional Practitioner"} />
                  </div>
                  <div className="flex flex-col sm:flex-row justify-center gap-6 mt-16">
                    <button 
                      onClick={downloadCertificate} 
                      disabled={isDownloading}
                      className="bg-blue-600 text-white px-12 py-5 rounded-2xl font-bold text-lg hover:bg-white hover:text-blue-600 transition-all shadow-xl shadow-blue-600/20 flex items-center gap-3 disabled:opacity-50"
                    >
                      {isDownloading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Generating PDF...
                        </>
                      ) : (
                        <>
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                          Download Secure PDF
                        </>
                      )}
                    </button>
                    <button onClick={() => setActiveCourse(null)} className="bg-white/10 text-white px-12 py-5 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all">Return to Dashboard</button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                  <div className="lg:col-span-2 space-y-8">
                    <div className="aspect-video bg-black rounded-[2.5rem] flex items-center justify-center text-slate-700 overflow-hidden shadow-2xl relative border border-white/5">
                      <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover opacity-40" alt="Video Player" />
                      <div className="absolute inset-0 flex items-center justify-center group cursor-pointer">
                        <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center pl-2 group-hover:scale-110 transition-transform shadow-2xl shadow-blue-600/40">
                          <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M4.5 3L15.5 10L4.5 17V3Z"/></svg>
                        </div>
                      </div>
                    </div>
                    <div className="p-10 bg-white/5 rounded-[2.5rem] border border-white/10">
                      <h2 className="text-3xl font-bold mb-6">Learning Objectives</h2>
                      <p className="text-slate-400 text-lg leading-relaxed mb-8">
                        By the end of this professional module, you will demonstrate competence in identifying core risks, implementing evidence-based interventions, and maintaining compliant records within the {activeCourse.category} framework.
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {activeCourse.modules.map((m, i) => (
                          <div key={i} className="flex items-start gap-4 p-5 bg-white/5 rounded-2xl border border-white/5">
                            <span className="text-blue-500 font-black">0{i+1}</span>
                            <span className="text-sm text-slate-300 font-medium">{m}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-8">
                    <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10 h-fit">
                      <h3 className="text-2xl font-bold mb-8 tracking-tight">Your Progress</h3>
                      <div className="space-y-6">
                        {['Module 1: Foundations', 'Module 2: Practical Application', 'Final Assessment'].map((step, i) => (
                          <div key={i} className="flex items-center gap-5 group">
                            <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-colors ${i === 0 ? 'bg-blue-600 border-blue-600' : 'border-slate-800 text-slate-600'}`}>
                              {i === 0 ? '✓' : i + 1}
                            </div>
                            <span className={`font-bold text-sm ${i === 0 ? 'text-white' : 'text-slate-600'}`}>{step}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-12 pt-10 border-t border-white/10">
                        <p className="text-xs text-slate-500 mb-8 leading-relaxed">Ensure you have completed the video materials before attempting the clinical assessment.</p>
                        <button 
                          onClick={() => completeCourse(activeCourse.id)}
                          className="w-full bg-blue-600 text-white font-bold py-5 rounded-2xl hover:bg-white hover:text-blue-600 transition-all shadow-xl shadow-blue-600/20 active:scale-95"
                        >
                          Unlock Certification
                        </button>
                      </div>
                    </div>

                    <div className="bg-blue-600 p-8 rounded-[2.5rem] shadow-2xl shadow-blue-600/20">
                      <h4 className="font-bold mb-4">Clinical Support</h4>
                      <p className="text-sm text-blue-100 mb-6">Need clarification on a clinical concept? Connect with a training lead.</p>
                      <button onClick={() => setActiveTab('contact')} className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-xs hover:bg-white hover:text-slate-900 transition-all">Submit Question</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : renderContent()}
      </main>

      {activeTab !== 'dashboard' && !activeCourse && <Footer />}

      {checkoutCourse && (
        <CheckoutModal 
          course={checkoutCourse} 
          onClose={() => setCheckoutCourse(null)} 
          onSuccess={() => purchaseCourse(checkoutCourse)} 
        />
      )}

      {showLoginModal && (
        <LoginModal 
          onLogin={handleLoginSuccess} 
          onClose={() => {
            setShowLoginModal(false);
            setPendingCourse(null);
          }} 
        />
      )}
    </div>
  );
};

export default App;
