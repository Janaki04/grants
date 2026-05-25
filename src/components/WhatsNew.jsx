import React from 'react';

const articles = [
  {
    id: 1,
    roundNumber: '9',
    tag: 'Funding round',
    title: 'Round 9 of approvals',
    date: 'January 1, 2022'
  },
  {
    id: 2,
    roundNumber: '8',
    tag: 'Funding round',
    title: 'Round 8 of approvals',
    date: 'January 1, 2022'
  }
];

export default function WhatsNew() {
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

      <div className="relative z-10 max-w-5xl mx-auto">
        
        <div className="text-center max-w-2xl mx-auto mb-16 relative">
          <div className="absolute top-[-24px] left-1/2 -translate-x-1/2 flex space-x-1 opacity-80 select-none pointer-events-none">
            <span className="text-[#6966FF] font-bold text-lg rotate-[-25deg] translate-y-1">/</span>
            <span className="text-[#6966FF] font-bold text-lg rotate-[0deg] -translate-y-1">|</span>
            <span className="text-[#6966FF] font-bold text-lg rotate-[25deg] translate-y-1">\</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-tight text-white mb-4">
            What's new?
          </h2>
          
          <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-5 font-sans">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nulla risus, 
            consectetur ut bibendum non, gravida non libero.
          </p>

          <a 
            href="/blog" 
            className="group inline-flex items-center space-x-2 text-sm font-semibold font-sans text-[#6966FF] hover:text-[#6966FF] transition-colors"
          >
            <span>Read more on our blog</span>
            <span className="transform group-hover:translate-x-1 transition-transform duration-200">➔</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {articles.map((article) => (
            <div 
              key={article.id}
              className="group bg-[#232433] rounded-2xl border border-slate-800/60 overflow-hidden flex flex-col justify-between p-4 min-h-[420px] transition-all duration-300 hover:border-[#6966FF]-500/30 hover:translate-y-[-4px]"
            >
              <div className="relative w-full h-52 bg-[#1b1c29] rounded-xl overflow-hidden border border-slate-800/80 flex items-center justify-center select-none">
                
                <div 
                  className="absolute inset-0 opacity-[0.12] pointer-events-none" 
                  style={{
                    backgroundImage: `
                      linear-gradient(to right, #ffffff 1px, transparent 1px),
                      linear-gradient(to bottom, #ffffff 1px, transparent 1px)
                    `,
                    backgroundSize: '16px 16px'
                  }}
                />

                <span className="absolute top-6 left-8 font-mono text-[9px] uppercase tracking-widest text-slate-500">
                  {article.tag}
                </span>

                <div className="relative z-10 text-center px-4">
                  <span className="block text-2xl font-bold font-sans tracking-tight text-white leading-tight">
                    Round {article.roundNumber} <br /> of approvals
                  </span>

                  <svg 
                    className="absolute inset-x-0 -top-4 mx-auto w-56 h-20 text-[#6966FF]/60 pointer-events-none"
                    viewBox="0 0 200 80" 
                    fill="none"
                  >
                    <ellipse 
                      cx="100" 
                      cy="40" 
                      rx="85" 
                      ry="30" 
                      stroke="currentColor" 
                      strokeWidth="1.5" 
                      strokeDasharray="4 2" 
                    />
                    <ellipse 
                      cx="101" 
                      cy="41" 
                      rx="87" 
                      ry="31" 
                      stroke="currentColor" 
                      strokeWidth="1" 
                      className="opacity-40"
                    />
                  </svg>
                </div>

                <div className="absolute bottom-0 right-0 w-0 h-0 border-t-[16px] border-t-transparent border-r-[16px] border-r-[#11121b] border-b-0 border-l-[16px] border-l-[#3a3b52] group-hover:border-l-[#635bff] transition-colors duration-300" />
              </div>

              <div className="flex flex-col justify-between flex-1 pt-6 px-3 pb-2">
                <div>
                  <span className="block font-mono text-xs tracking-wider text-slate-500 mb-2">
                    {article.tag}
                  </span>
                  <h3 className="text-xl font-bold font-sans text-white tracking-tight group-hover:text-[#6966FF]-200 transition-colors">
                    {article.title}
                  </h3>
                </div>

                <span className="block font-mono text-xs text-slate-500 mt-8">
                  {article.date}
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}