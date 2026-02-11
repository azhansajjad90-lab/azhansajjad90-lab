
import React, { useState } from 'react';
import { Course } from '../types';

interface DashboardProps {
  courses: Course[];
  onAddCourse: (course: Course) => void;
  onDeleteCourse: (id: string) => void;
  onUpdateCourse: (course: Course) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ courses, onAddCourse, onDeleteCourse, onUpdateCourse }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Course>>({
    title: '',
    category: 'Clinical',
    description: '',
    price: 45,
    icon: '📚',
    duration: '2 hours',
    modules: []
  });

  const [moduleInput, setModuleInput] = useState('');

  const resetForm = () => {
    setFormData({
      title: '',
      category: 'Clinical',
      description: '',
      price: 45,
      icon: '📚',
      duration: '2 hours',
      modules: []
    });
    setModuleInput('');
    setEditingCourseId(null);
    setIsModalOpen(false);
  };

  const openAddModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const openEditModal = (course: Course) => {
    setFormData(course);
    setModuleInput(course.modules.join(', '));
    setEditingCourseId(course.id);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const modulesArray = moduleInput.split(',').map(m => m.trim()).filter(m => m !== '');
    
    if (editingCourseId) {
      onUpdateCourse({
        ...formData,
        id: editingCourseId,
        modules: modulesArray
      } as Course);
    } else {
      onAddCourse({
        ...formData,
        id: `c${Date.now()}`,
        modules: modulesArray
      } as Course);
    }
    resetForm();
  };

  return (
    <div className="min-h-screen bg-[#f0f0f1] p-8 lg:p-12 flex gap-12">
      {/* Sidebar */}
      <aside className="w-72 flex-shrink-0 space-y-2 hidden xl:block">
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 sticky top-12">
          <div className="font-black text-slate-900 text-xl mb-12 flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center">H</div>
            Admin Portal
          </div>
          <div className="space-y-1">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 mb-4">Core Management</div>
            {['Courses', 'Analytics', 'Students', 'Certificates'].map(item => (
              <button key={item} className={`w-full text-left px-4 py-3 rounded-2xl transition-all font-bold text-sm ${item === 'Courses' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'hover:bg-slate-50 text-slate-600'}`}>
                {item}
              </button>
            ))}
            <div className="pt-10 text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 mb-4">Settings</div>
            {['Users', 'Gateway', 'Theme'].map(item => (
              <button key={item} className="w-full text-left px-4 py-3 rounded-2xl hover:bg-slate-50 text-slate-600 font-bold text-sm">
                {item}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto">
        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {[
            { l: 'Total Revenue', v: '£12,450', c: 'text-green-600' },
            { l: 'Active Students', v: '2,482', c: 'text-blue-600' },
            { l: 'Courses Live', v: courses.length.toString(), c: 'text-slate-900' },
            { l: 'Completion Rate', v: '84%', c: 'text-purple-600' }
          ].map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">{stat.l}</span>
              <span className={`text-3xl font-black ${stat.c}`}>{stat.v}</span>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center mb-12">
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Course Inventory</h1>
          <button 
            onClick={openAddModal}
            className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-600 transition-all shadow-xl active:scale-95"
          >
            + Create New Course
          </button>
        </div>

        {isModalOpen && (
          <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-6 overflow-y-auto">
            <div className="bg-white rounded-[3rem] w-full max-w-2xl overflow-hidden shadow-2xl animate-in zoom-in duration-300 my-8">
              <div className="bg-slate-900 p-8 text-white flex justify-between items-center">
                <h2 className="text-2xl font-bold">{editingCourseId ? 'Edit Clinical Pathway' : 'New Course Configuration'}</h2>
                <button onClick={resetForm} className="text-slate-400 hover:text-white text-3xl">&times;</button>
              </div>
              <form onSubmit={handleSubmit} className="p-10 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Title</label>
                    <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. Advanced Wound Care" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Price (£)</label>
                    <input required type="number" value={formData.price} onChange={e => setFormData({...formData, price: parseInt(e.target.value)})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Category</label>
                    <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>Clinical</option>
                      <option>Compliance</option>
                      <option>Wellness</option>
                      <option>Safeguarding</option>
                      <option>Safety</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Duration</label>
                    <input required type="text" value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. 3 hours" />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Description</label>
                  <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 h-32 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" placeholder="Brief overview of course outcomes..."></textarea>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Modules (comma separated)</label>
                  <input required type="text" value={moduleInput} onChange={e => setModuleInput(e.target.value)} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Introduction, Core Concepts, Summary..." />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Icon Emoji</label>
                  <input type="text" value={formData.icon} onChange={e => setFormData({...formData, icon: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-center text-2xl" />
                </div>

                <button type="submit" className="w-full bg-blue-600 text-white font-black py-5 rounded-2xl hover:bg-slate-900 transition-all shadow-xl shadow-blue-600/20 active:scale-95">
                  {editingCourseId ? 'Save Clinical Pathway' : 'Publish to Catalog'}
                </button>
              </form>
            </div>
          </div>
        )}

        <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">
                <th className="px-10 py-6">Course Details</th>
                <th className="px-10 py-6">Category</th>
                <th className="px-10 py-6">Price</th>
                <th className="px-10 py-6">Students</th>
                <th className="px-10 py-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {courses.map(c => (
                <tr key={c.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-6">
                      <div className="text-4xl">{c.icon}</div>
                      <div>
                        <div className="font-bold text-slate-900 text-lg">{c.title}</div>
                        <div className="text-xs text-slate-400">{c.duration} duration</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <span className="bg-slate-100 px-3 py-1 rounded-full text-[10px] font-black uppercase text-slate-500">{c.category}</span>
                  </td>
                  <td className="px-10 py-8 font-black text-slate-900">
                    £{c.price}
                  </td>
                  <td className="px-10 py-8 text-slate-500 font-bold">124</td>
                  <td className="px-10 py-8 text-right">
                    <div className="flex items-center justify-end gap-6">
                      <button 
                        onClick={() => openEditModal(c)}
                        className="text-blue-600 font-bold text-sm hover:underline flex items-center gap-1"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                        Edit
                      </button>
                      <button 
                        onClick={() => onDeleteCourse(c.id)}
                        className="text-red-500 font-bold text-sm hover:underline flex items-center gap-1"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        Archive
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="p-8 bg-slate-50 text-center text-xs font-bold text-slate-400 uppercase tracking-widest">
            Showing {courses.length} active clinical pathways
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
