
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white py-16 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <div className="text-3xl font-bold mb-6">HCA Healthcare UK</div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Leading the way in private healthcare with a network of world-class hospitals and specialized centers across London and the UK.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-6">Hospitals</h4>
          <ul className="space-y-3 text-slate-400 text-sm">
            <li><a href="#" className="hover:text-blue-400">London Bridge Hospital</a></li>
            <li><a href="#" className="hover:text-blue-400">The Wellington Hospital</a></li>
            <li><a href="#" className="hover:text-blue-400">The Lister Hospital</a></li>
            <li><a href="#" className="hover:text-blue-400">Princess Grace Hospital</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-6">Patient Info</h4>
          <ul className="space-y-3 text-slate-400 text-sm">
            <li><a href="#" className="hover:text-blue-400">Paying for your care</a></li>
            <li><a href="#" className="hover:text-blue-400">Insurance partners</a></li>
            <li><a href="#" className="hover:text-blue-400">International patients</a></li>
            <li><a href="#" className="hover:text-blue-400">Quality and Safety</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-6">Contact Us</h4>
          <ul className="space-y-3 text-slate-400 text-sm">
            <li>020 7079 4344</li>
            <li>General Enquiries</li>
            <li>Press Office</li>
            <li className="pt-4 flex gap-4">
              <span className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 cursor-pointer transition-colors">f</span>
              <span className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-400 cursor-pointer transition-colors">t</span>
              <span className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-pink-600 cursor-pointer transition-colors">i</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
        &copy; 2024 HCA International Ltd. All Rights Reserved. Private Healthcare Information.
      </div>
    </footer>
  );
};

export default Footer;
