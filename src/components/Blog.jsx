import React, { useState, useMemo } from 'react';

const ALL_POSTS = [
  {
    id: 9,
    roundNumber: "Round 9",
    category: "Funding round",
    title: "Round 9 of approvals",
    date: "January 1, 2022"
  },
  {
    id: 8,
    roundNumber: "Round 8",
    category: "Funding round",
    title: "Round 8 of approvals",
    date: "January 1, 2022"
  },
  {
    id: 7,
    roundNumber: "Round 7",
    category: "Funding round",
    title: "Round 7 of approved grants",
    date: "January 1, 2022"
  },
  {
    id: 6,
    roundNumber: "Round 6",
    category: "Funding round",
    title: "Round 6 of approved grants",
    date: "January 1, 2022"
  },
  {
    id: 5,
    roundNumber: "Round 5",
    category: "Funding round",
    title: "Fifth round of approvals",
    date: "January 1, 2022"
  },
  {
    id: 4,
    roundNumber: "Round 4",
    category: "Funding round",
    title: "Third round of approvals",
    date: "January 1, 2022"
  },
  {
    id: 3,
    roundNumber: "Round 3",
    category: "Spotlight",
    title: "Ecosystem Builder Spotlight: Round 3",
    date: "December 15, 2021"
  },
  {
    id: 2,
    roundNumber: "Round 2",
    category: "News & updates",
    title: "Mainnet operational upgrades and updates",
    date: "November 20, 2021"
  }
];

const CATEGORIES = ["Latest", "Funding round", "Spotlight", "News & updates"];

export default function Blog() {
  const [activeTab, setActiveTab] = useState("Latest");
  const [visibleCount, setVisibleCount] = useState(6);

  const filteredPosts = useMemo(() => {
    if (activeTab === "Latest") {
      return ALL_POSTS; 
    }
    return ALL_POSTS.filter(post => post.category === activeTab);
  }, [activeTab]);

  const displayedPosts = filteredPosts.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 2);
  };

  return (
    <div 
      className="min-h-screen text-gray-300 font-sans px-4 py-16 selection:bg-[#6966FF]-500 selection:text-white"
      style={{
        backgroundColor: '#12131a',
        backgroundImage: `
          linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
        `,
        backgroundSize: '20px 20px'
      }}
    >
      <div className="max-w-4xl mx-auto">
        
        <h1 className="text-5xl font-bold text-center text-white mb-10 tracking-tight">
          Blog
        </h1>

        <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 mb-14">
          {CATEGORIES.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setVisibleCount(6); 
                }}
                className={`px-4 py-2 text-xs font-medium rounded-md transition-all duration-200 tracking-wide ${
                  isActive
                    ? 'bg-[#222533] text-white ring-1 ring-white/10 shadow-lg'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {displayedPosts.map((post) => (
            <div 
              key={post.id}
              className="bg-[#292a3d]/40 border border-[#373952]/40 rounded-2xl overflow-hidden hover:border-[#6966FF]-500/30 transition-all duration-300 flex flex-col group cursor-pointer"
            >
              
              <div 
                className="h-48 border-b border-[#6966FF]-500/30 relative flex items-center justify-center m-3 rounded-xl overflow-hidden"
                style={{
                  backgroundColor: '#161722',
                  backgroundImage: `
                    linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)
                  `,
                  backgroundSize: '12px 12px'
                }}
              >
                <div className="absolute inset-0 border border-[#6966FF]-500/40 rounded-xl pointer-events-none"></div>
                
                <svg className="absolute w-4/5 h-4/5 text-[#6966FF]-500/20" viewBox="0 0 200 100">
                  <ellipse cx="100" cy="50" rx="90" ry="40" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3"/>
                </svg>

                <span className="absolute top-8 text-[9px] font-mono tracking-widest text-gray-600 uppercase">
                  {post.category}
                </span>

                <div className="text-center z-10 px-4">
                  <div className="text-2xl font-bold text-white tracking-wide leading-tight">
                    {post.roundNumber}
                  </div>
                  <div className="text-2xl font-bold text-white tracking-wide leading-tight">
                    of approvals
                  </div>
                </div>

                <div className="absolute bottom-0 right-0 w-4 h-4 bg-[#6966FF]-500/80 rounded-tl-lg"></div>
              </div>

              <div className="p-6 pt-3 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono text-gray-500 tracking-wider block mb-1">
                    {post.category}
                  </span>
                  <h3 className="text-lg font-bold text-white tracking-wide group-hover:text-[#6966FF]-400 transition-colors duration-200 mb-6">
                    {post.title}
                  </h3>
                </div>
                
                <div className="text-xs font-mono text-gray-500 tracking-widest">
                  {post.date}
                </div>
              </div>

            </div>
          ))}
        </div>

        {filteredPosts.length > displayedPosts.length && (
          <div className="flex justify-center mt-12">
            <button 
              onClick={handleLoadMore}
              className="px-6 py-2.5 bg-[#222533] hover:bg-[#2b2f42] text-xs font-medium text-gray-300 hover:text-white rounded-md border border-white/5 shadow-md transition-all duration-200 tracking-wide"
            >
              Load more posts
            </button>
          </div>
        )}

      </div>
    </div>
  );
}