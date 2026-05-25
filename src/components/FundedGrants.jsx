import React, { useState } from 'react';

const grantsData = [
  {
    id: 1,
    category: 'Technical / Tool Development',
    title: 'Hedgie banner',
    amount: '$5,000 - $6,000',
    description: 'They can be used to deliver spacecraft to the ends of the solar system with hyper-pinpoint accuracy.',
    avatars: ['🐸'],
    isCompleted: true
  },
  {
    id: 2,
    category: 'Governance',
    title: 'Hedgie educational content',
    amount: '$5,000 - $6,000',
    description: 'They are mathematically consistent in the sense that no one rule would ever violate another.',
    avatars: ['🧔', '🦊'],
    isCompleted: false
  },
  {
    id: 3,
    category: 'Technical / Tool Development',
    title: 'Hedgie educational content',
    amount: '$5,000 - $6,000',
    description: 'This proved to be impossible using the traditional concepts of space and time. Einstein developed a new view of time first and then ...',
    avatars: ['🐼', '🦁', '🐱', '🐶', '🐯'],
    isCompleted: true,
    hasHeaderImage: true
  },
  {
    id: 4,
    category: 'Growth / Marketing',
    title: 'Japanese content website',
    amount: '$5,000 - $6,000',
    description: 'Historically, the electron, for example, was thought to behave like a particle, and then it was found that in many respects it behaved like a ...',
    avatars: ['🐨', '🐙', '🦖', '🦄'],
    isCompleted: true,
    hasHeaderImage: true
  },
  {
    id: 5,
    category: 'Analytics',
    title: 'DGP referral program',
    amount: '$5,000 - $6,000',
    description: 'They finally obtained a consistent description of the behavior of matter on a small scale.',
    avatars: ['🦉', '🦇', '🦅'],
    isCompleted: false
  },
  {
    id: 6,
    category: 'Third Party Provider',
    title: 'ETHGlobal event sponsorship',
    amount: '$5,000 - $6,000',
    description: 'Because atomic behavior is so unlike ordinary experience, it is very difficult to get used to, and it appears peculiar and mysterious to everyone ...',
    avatars: ['🦥'],
    isCompleted: true,
    hasHeaderImage: true
  },
  {
    id: 7,
    category: 'Technical / Tool Development',
    title: 'Rust SDK',
    amount: '$5,000 - $6,000',
    description: 'At the end of the 19th century, physics appeared to be at an apex. Several people are reported to have said something like this',
    avatars: ['🐷', '🐮', '🐰'],
    isCompleted: false
  },
  {
    id: 8,
    category: 'Growth / Marketing',
    title: 'Hack for Inclusion Sponsorship',
    amount: '$5,000 - $6,000',
    description: 'Later, however (in the beginning of the twentieth century), it was found that light did indeed sometimes behave like a particle.',
    avatars: ['🦁', '🐵'],
    isCompleted: true
  },
  {
    id: 9,
    category: 'Analytics',
    title: 'Gitcoin Grants Round 13 sponsorship',
    amount: '$5,000 - $6,000',
    description: 'So we have to learn about them in a sort of abstract or imaginative fashion and not by connection with our direct experience.',
    avatars: ['🧙‍♂️'],
    isCompleted: false
  }
];

export default function FundedGrants() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [showOnlyCompleted, setShowOnlyCompleted] = useState(false);

  const categories = [
    'All', 
    'Technical / Tool Development', 
    'Governance', 
    'Growth / Marketing', 
    'Analytics', 
    'Third Party Provider'
  ];

  const filteredGrants = grantsData.filter(grant => {
    const matchesCategory = activeCategory === 'All' || grant.category === activeCategory;
    const matchesCompleted = !showOnlyCompleted || grant.isCompleted;
    return matchesCategory && matchesCompleted;
  });

  return (
    <section className="relative w-full bg-[#11121b] text-white overflow-hidden py-20 px-4 sm:px-6 md:px-12">
      {/* Blueprint Grid Background Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.06] pointer-events-none" 
        style={{
          backgroundImage: `
            linear-gradient(to right, #6966FF 1px, transparent 1px),
            linear-gradient(to bottom, #6966FF 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px'
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-bold font-sans tracking-tight text-white mb-8">
            Funded grants
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-start sm:justify-center gap-x-6 gap-y-3 mb-8 font-sans text-xs md:text-sm text-slate-400 font-medium overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`whitespace-nowrap transition-colors duration-200 select-none py-1.5 px-3 rounded-lg ${
                activeCategory === category
                  ? 'bg-[#2b2d42] text-white font-semibold'
                  : 'hover:text-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-start sm:justify-center space-x-3 mb-14 font-sans text-xs text-slate-400">
          <button
            role="switch"
            aria-checked={showOnlyCompleted}
            onClick={() => setShowOnlyCompleted(!showOnlyCompleted)}
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              showOnlyCompleted ? 'bg-[#6966FF]' : 'bg-[#2b2d42]'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                showOnlyCompleted ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </button>
          <span className="select-none tracking-wide">Show only completed</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGrants.map((grant) => {
            const displayAvatars = grant.avatars.slice(0, 3);
            const hiddenCount = grant.avatars.length - 3;

            return (
              <div
                key={grant.id}
                className="group bg-[#232433] rounded-2xl border border-slate-800/60 overflow-hidden flex flex-col justify-between p-6 min-h-[340px] transition-all duration-300 hover:border-slate-700/60 hover:translate-y-[-3px]"
              >
                <div>
                  {grant.hasHeaderImage && (
                    <div className="w-full h-28 bg-[#181926] rounded-xl mb-5 border border-slate-800/50" />
                  )}

                  <span className="block font-mono text-[11px] tracking-wider text-slate-500 mb-2">
                    Category
                  </span>

                  <h3 className="text-lg font-bold font-sans text-white tracking-tight leading-snug mb-2 group-hover:text-[#6966FF] transition-colors">
                    {grant.title}
                  </h3>

                  <div className="font-mono text-[11px] text-slate-400 mb-4 flex items-center space-x-1">
                    <span className="text-slate-500">Funding amount:</span>
                    <span>{grant.amount}</span>
                  </div>

                  <p className="text-slate-400 text-xs sm:text-sm font-sans leading-relaxed line-clamp-4">
                    {grant.description}
                  </p>
                </div>

                <div className="flex items-center mt-6">
                  <div className="flex -space-x-1.5 overflow-hidden">
                    {displayAvatars.map((avatar, idx) => (
                      <div
                        key={idx}
                        className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-[#1b1c29] border border-[#232433] text-xs shadow-sm select-none"
                      >
                        {avatar}
                      </div>
                    ))}
                    
                    {hiddenCount > 0 && (
                      <div className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-[#6966FF] border border-[#232433] text-[9px] font-bold font-sans text-white select-none">
                        +{hiddenCount}
                      </div>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {filteredGrants.length === 0 && (
          <div className="text-center py-20 border border-dashed border-slate-800 rounded-2xl bg-[#171825]/40">
            <span className="block text-slate-500 font-sans text-sm">
              No grants matched the selected filter configuration.
            </span>
          </div>
        )}

      </div>
    </section>
  );
}