
import React from 'react';

interface AdminBarProps {
  isAdmin: boolean;
  setIsAdmin: (val: boolean) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const AdminBar: React.FC<AdminBarProps> = ({ isAdmin, setIsAdmin, activeTab, setActiveTab }) => {
  return (
    <div className="bg-[#1d2327] text-gray-300 text-sm h-8 flex items-center px-4 justify-between select-none z-[60] relative">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 hover:text-white cursor-pointer px-2 py-1 transition-colors">
          <span className="text-lg">Ⓜ️</span>
          <span className="font-medium">HCA London CMS</span>
        </div>
        <button 
          onClick={() => setActiveTab(isAdmin ? 'home' : 'dashboard')}
          className={`flex items-center gap-1.5 px-2 py-1 transition-colors hover:text-white ${activeTab === 'dashboard' ? 'text-white font-bold' : ''}`}
        >
          <span>📊</span>
          Dashboard
        </button>
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex items-center gap-1.5 px-2 py-1 transition-colors hover:text-white ${activeTab !== 'dashboard' ? 'text-white font-bold' : ''}`}
        >
          <span>🏠</span>
          View Site
        </button>
      </div>
      <div className="flex items-center gap-4">
        <span className="hover:text-white cursor-pointer">Howdy, Administrator</span>
        <button 
          onClick={() => setIsAdmin(!isAdmin)}
          className="bg-blue-600 hover:bg-blue-500 text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase"
        >
          {isAdmin ? 'Log Out' : 'Admin Login'}
        </button>
      </div>
    </div>
  );
};

export default AdminBar;
