'use client';
import { useState } from 'react';
import Link from 'next/link';

const colleges = [
  { id: 1, name: 'IIT Bombay', location: 'Mumbai, Maharashtra', fees: '2,00,000', rating: 4.8, type: 'Engineering', tag: '🏆 #1 Engineering', students: '10,000+' },
  { id: 2, name: 'NIT Trichy', location: 'Trichy, Tamil Nadu', fees: '1,20,000', rating: 4.5, type: 'Engineering', tag: '🔥 Top NIT', students: '8,500+' },
  { id: 3, name: 'BITS Pilani', location: 'Pilani, Rajasthan', fees: '4,50,000', rating: 4.7, type: 'Engineering', tag: '⚡ Best Private', students: '7,000+' },
  { id: 4, name: 'Delhi University', location: 'Delhi', fees: '20,000', rating: 4.3, type: 'Arts & Science', tag: '🎨 Most Diverse', students: '3,00,000+' },
  { id: 5, name: 'IIM Ahmedabad', location: 'Ahmedabad, Gujarat', fees: '23,00,000', rating: 4.9, type: 'Management', tag: '💼 #1 MBA', students: '1,200+' },
  { id: 6, name: 'VIT Vellore', location: 'Vellore, Tamil Nadu', fees: '1,98,000', rating: 4.2, type: 'Engineering', tag: '🌍 Most International', students: '50,000+' },
  { id: 7, name: 'Christ University', location: 'Bangalore, Karnataka', fees: '1,50,000', rating: 4.1, type: 'Arts & Science', tag: '✝️ Holistic Education', students: '25,000+' },
  { id: 8, name: 'IIT Delhi', location: 'New Delhi', fees: '2,10,000', rating: 4.9, type: 'Engineering', tag: '🚀 Research Powerhouse', students: '8,000+' },
  { id: 9, name: 'Jadavpur University', location: 'Kolkata, West Bengal', fees: '15,000', rating: 4.4, type: 'Engineering', tag: '💡 Hidden Gem', students: '12,000+' },
  { id: 10, name: 'SRCC Delhi', location: 'Delhi', fees: '25,000', rating: 4.6, type: 'Arts & Science', tag: '📊 Best Commerce', students: '2,000+' },
];

const avatars = ['👨‍🎓', '👩‍🎓', '🧑‍💻', '👩‍🔬', '👨‍💼', '👩‍🏫', '🧑‍🎨', '👨‍🔬'];

export default function Home() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filtered = colleges.filter(c => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.location.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || c.type === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Navbar */}
      <nav className="border-b border-white/10 px-6 py-4 flex items-center justify-between sticky top-0 bg-[#0a0a0f]/90 backdrop-blur-sm z-10">
        <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          🎓 CollegeFinder
        </span>
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {avatars.slice(0, 4).map((a, i) => (
              <div key={i} className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-sm">
                {a}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <span className="text-white/40 text-sm hidden sm:block">50,000+ students found their college here</span>
            <span className="text-xs text-white/20 border border-white/10 px-3 py-1 rounded-full">Made by SACHIN A</span>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="relative px-6 py-20 text-center overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative">
          <div className="inline-block bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white/50 mb-6">
            👋 Hey there! Let's find the perfect college for you
          </div>
          <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-cyan-400 via-white to-purple-400 bg-clip-text text-transparent leading-tight">
            Your Dream College<br />is One Search Away
          </h1>
          <p className="text-white/40 text-lg mb-10 max-w-xl mx-auto">
            Real data. Real reviews. From students just like you. No paid rankings, no bias.
          </p>

          {/* Search + Filter */}
          <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
            <input
              type="text"
              placeholder="🔍  Search colleges, cities, courses..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white placeholder-white/25 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition"
            />
            <select
              value={filter}
              onChange={e => setFilter(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white focus:outline-none focus:border-purple-500 transition"
            >
              <option value="All" className="bg-[#0a0a0f]">🎯 All Types</option>
              <option value="Engineering" className="bg-[#0a0a0f]">⚙️ Engineering</option>
              <option value="Management" className="bg-[#0a0a0f]">💼 Management</option>
              <option value="Arts & Science" className="bg-[#0a0a0f]">🎨 Arts & Science</option>
            </select>
          </div>

          {/* Quick stats */}
          <div className="flex justify-center gap-8 mt-10 text-center">
            {[['10+', 'Top Colleges'], ['4 States', 'Covered'], ['Real Reviews', 'From Students']].map(([val, label]) => (
              <div key={label}>
                <div className="text-xl font-bold text-cyan-400">{val}</div>
                <div className="text-white/30 text-xs mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-6xl mx-auto px-6 pb-20">
        <div className="flex items-center justify-between mb-6">
          <p className="text-white/30 text-sm">
            {filtered.length === colleges.length
              ? `Showing all ${filtered.length} colleges`
              : `Found ${filtered.length} colleges matching "${search || filter}"`}
          </p>
          {search && (
            <button
              onClick={() => { setSearch(''); setFilter('All'); }}
              className="text-xs text-white/30 hover:text-cyan-400 transition"
            >
              ✕ Clear filters
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.length === 0 ? (
            <div className="col-span-3 text-center py-20 text-white/30">
              <p className="text-5xl mb-4">🤷</p>
              <p className="text-lg">No colleges found for "{search}"</p>
              <p className="text-sm mt-2">Try searching for a city or course instead</p>
              <button onClick={() => { setSearch(''); setFilter('All'); }} className="mt-4 text-cyan-400 text-sm hover:underline">
                Show all colleges
              </button>
            </div>
          ) : (
            filtered.map(college => (
              <div
                key={college.id}
                className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-cyan-500/50 transition-all duration-300"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/0 to-purple-500/0 group-hover:from-cyan-500/5 group-hover:to-purple-500/5 transition-all duration-300 pointer-events-none" />

                {/* Tag */}
                <div className="text-xs text-purple-300 bg-purple-500/10 border border-purple-500/20 px-2 py-1 rounded-full inline-block mb-3">
                  {college.tag}
                </div>

                <h2 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors mb-1">
                  {college.name}
                </h2>

                <p className="text-white/40 text-sm mb-1">📍 {college.location}</p>
                <p className="text-white/40 text-sm mb-1">💰 ₹{college.fees} / year</p>
                <p className="text-white/30 text-xs mb-4">👥 {college.students} students</p>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-400 font-semibold text-sm">⭐ {college.rating}</span>
                    <span className="text-white/20 text-xs">/5.0</span>
                  </div>
                  <Link
                    href={`/college/${college.id}`}
                    className="text-cyan-400 text-sm font-medium hover:text-white transition-colors"
                  >
                    Explore →
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer note */}
        <p className="text-center text-white/20 text-xs mt-16">
  Built with ❤️ for students navigating one of life's biggest decisions · <span className="text-cyan-500/50">Made by SACHIN A</span>
</p>
      </div>
    </main>
  );
}