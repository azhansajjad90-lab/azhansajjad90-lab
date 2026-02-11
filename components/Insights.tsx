
import React from 'react';

const POSTS = [
  {
    id: 1,
    title: "Innovations in Cardiac Surgery for 2025",
    excerpt: "New robotic-assisted techniques are reducing recovery times for valve replacements by up to 50%...",
    author: "Prof. James Arbuthnot",
    date: "Oct 12, 2024",
    image: "https://picsum.photos/id/101/600/400",
    category: "Cardiology"
  },
  {
    id: 2,
    title: "Mental Health: Navigating Post-Surgery Recovery",
    excerpt: "While physical healing is prioritized, the psychological impact of major surgery is often overlooked...",
    author: "Dr. Sarah Jenkins",
    date: "Oct 15, 2024",
    image: "https://picsum.photos/id/160/600/400",
    category: "Wellness"
  },
  {
    id: 3,
    title: "The Future of Personalized Oncology",
    excerpt: "How genetic testing is allowing us to tailor chemotherapy to the individual patient's DNA profile...",
    author: "Mr. David Chen",
    date: "Oct 20, 2024",
    image: "https://picsum.photos/id/212/600/400",
    category: "Oncology"
  }
];

const Insights: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex items-center gap-4 mb-12">
        <h1 className="text-4xl font-black text-slate-900">Health Insights</h1>
        <div className="h-1 flex-grow bg-blue-100 rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-16">
          {POSTS.map(post => (
            <article key={post.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl mb-6 aspect-video">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 left-4 bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter">
                  {post.category}
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-xs text-slate-400 font-medium">
                  <span>By {post.author}</span>
                  <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                  <span>{post.date}</span>
                </div>
                <h2 className="text-3xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-tight">
                  {post.title}
                </h2>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {post.excerpt}
                </p>
                <button className="text-blue-600 font-bold border-b-2 border-blue-100 pb-1 hover:border-blue-600 transition-all">
                  Continue Reading
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Sidebar */}
        <aside className="space-y-12">
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Search Articles</h3>
            <div className="relative">
              <input type="text" placeholder="Search..." className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-6 border-l-4 border-blue-600 pl-4">Categories</h3>
            <ul className="space-y-3">
              {['Cardiology', 'Oncology', 'Maternity', 'Surgery', 'Wellness'].map(cat => (
                <li key={cat} className="flex justify-between items-center text-slate-600 hover:text-blue-600 cursor-pointer font-medium py-2 border-b border-slate-50">
                  <span>{cat}</span>
                  <span className="bg-slate-100 text-[10px] px-2 py-0.5 rounded-full text-slate-400">12</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-blue-600 text-white p-8 rounded-3xl shadow-xl shadow-blue-200 text-center">
            <h3 className="text-2xl font-bold mb-4">Newsletter</h3>
            <p className="text-blue-100 text-sm mb-6">Get the latest healthcare breakthroughs in your inbox.</p>
            <input type="email" placeholder="Your email" className="w-full px-4 py-3 rounded-xl bg-blue-500 text-white placeholder:text-blue-200 mb-4 focus:outline-none border border-blue-400" />
            <button className="w-full bg-white text-blue-600 font-bold py-3 rounded-xl hover:bg-blue-50 transition-colors">Subscribe</button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Insights;
