import React from 'react';

const projects = [
  {
    id: 1,
    category: 'Crowdfund',
    title: 'Funding rates page',
    amount: '$5,000 - $6,000',
    description: 'Grant will be used to build a dedicated web app to give traders a view of all dYdX asset funding rates across multiple timeframes. The page will be interactive to include deep diving across different assets and historical analysis of changing rates. It will also include API functionalities to allow developer access.',
    avatars: ['👨‍💻', '👩‍💻'],
    hasImage: false,
  },
  {
    id: 2,
    category: 'Edition',
    title: 'Tradingview integration',
    amount: '$5,000 - $6,000',
    description: 'The grant will be used to build a web application that integrates Tradingview strategies into a dYdX Trading account to execute trades directly through a strategy. Users will be able to tap into Tradingview resources and test out different ...',
    avatars: ['👩‍🎨', '👨‍🎨', '🧕'],
    hasImage: true,
  },
  {
    id: 3,
    category: 'Entry',
    title: 'Rewards optimization research and paper',
    amount: '$5,000 - $6,000',
    description: 'The Grant will be used to write a full research report and code samples that will determine optimal trading strategies for rewards maximization. The paper will be marketed across several platforms and shared among trading circles to help readership.',
    avatars: ['🧔', '🤠', '👩‍🎤'],
    hasImage: false,
  },
  {
    id: 4,
    category: 'Crowdfund',
    title: 'DAO Research',
    amount: '$5,000 - $6,000',
    description: 'The grant will be used to fund structural research regarding DAO governance practices and best frameworks for community contribution mapping pipelines.',
    avatars: ['🧓'],
    hasImage: false,
  }
];

export default function ProjectsBuilt() {
  return (
    <section className="relative w-full bg-[#11121b] text-white overflow-hidden py-20 px-6 md:px-12">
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

      <div className="relative z-10 max-w-7xl mx-auto">
        
        <div className="text-center max-w-2xl mx-auto mb-14 flex flex-col items-center">
          <div className="text-[#6966FF]-500 text-xl mb-4 animate-bounce">↓</div>
          
          <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-tight text-white mb-4">
            Projects built with grants
          </h2>
          
          <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-5 font-sans">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nulla risus, 
            consectetur ut bibendum non, gravida non libero.
          </p>

          <a 
            href="/funded" 
            className="group flex items-center space-x-2 text-sm font-semibold font-sans text-[#6966FF] hover:text-[#6966FF] transition-colors"
          >
            <span>View all funded projects</span>
            <span className="transform group-hover:translate-x-1 transition-transform duration-200">➔</span>
          </a>
        </div>

        <div className="relative w-full">
          
          <div className="w-full flex overflow-x-auto pb-8 gap-6 scrollbar-hide snap-x snap-mandatory px-2">
            {projects.map((project) => (
              <div 
                key={project.id}
                className="w-[290px] sm:w-[350px] shrink-0 bg-[#232433] rounded-2xl border border-slate-800/60 overflow-hidden flex flex-col justify-between p-6 transition-all duration-300 hover:border-[#6966FF]-500/30 hover:translate-y-[-4px] snap-start"
              >
                <div>
                  {project.hasImage && (
                    <div className="w-full h-32 bg-[#171825] rounded-xl mb-5 border border-slate-800/40" />
                  )}

                  <span className="block font-mono text-xs tracking-wider text-slate-500 mb-2">
                    {project.category}
                  </span>

                  <h3 className="text-lg md:text-xl font-bold font-sans text-white tracking-tight leading-snug mb-3">
                    {project.title}
                  </h3>

                  <div className="font-mono text-xs text-slate-400 mb-5">
                    <span className="text-slate-500">Funding amount:</span> {project.amount}
                  </div>

                  <p className="text-slate-400 text-xs md:text-sm font-sans leading-relaxed line-clamp-6">
                    {project.description}
                  </p>
                </div>

                <div className="flex items-center mt-8">
                  <div className="flex -space-x-2 overflow-hidden">
                    {project.avatars.map((avatar, idx) => (
                      <div 
                        key={idx} 
                        className="inline-flex items-center justify-center h-7 w-7 rounded-full bg-[#1b1c29] border-2 border-[#232433] text-sm shadow-sm select-none"
                      >
                        {avatar}
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>

          <div className="hidden lg:flex absolute right-4 top-1/2 -translate-y-1/2 z-20">
            <button 
              onClick={() => {
                document.querySelector('.overflow-x-auto').scrollBy({ left: 300, behavior: 'smooth' });
              }}
              className="w-12 h-12 rounded-full bg-white text-slate-900 shadow-xl flex items-center justify-center hover:bg-slate-100 transition-all duration-200 active:scale-90"
              aria-label="Next Item"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}