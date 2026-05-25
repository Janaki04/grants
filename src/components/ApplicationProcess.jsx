import React from 'react';

const steps = [
  {
    number: '1',
    title: 'Apply',
    description: 'Submit a complete application to the dYdX Grants Team including as many details as possible about the proposed idea and their background.'
  },
  {
    number: '2',
    title: 'Interview',
    description: "If your application is selected, the dYdX Grants Team will conduct 1-2 interviews to collect more information on the Applicant's background and the proposal."
  },
  {
    number: '3',
    title: 'Grant offer',
    description: 'The dYdX Grants team will determine if the proposal fits into the grant program. A vesting schedule and timeline for product development reports will also be determined in the offer;'
  }
];

export default function ApplicationProcess() {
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

      <div className="relative z-10 max-w-6xl mx-auto">
        
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-tight text-white mb-4">
            Application{' '}
            <span className="relative inline-block">
              process
              <svg 
                className="absolute -bottom-2 left-0 w-full h-2 text-[#6966FF]" 
                viewBox="0 0 120 10" 
                fill="none" 
                preserveAspectRatio="none"
              >
                <path 
                  d="M1 5 C 20 1, 40 9, 60 5 C 80 1, 100 9, 119 5" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
          
          <p className="text-slate-400 text-sm md:text-base leading-relaxed font-sans">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nulla risus, 
            consectetur ut bibendum non, gravida non libero.
          </p>
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 items-stretch pt-4">
          
          {steps.map((step, index) => (
            <div key={index} className="relative flex flex-col justify-between">
              
              <div 
                className={`h-full bg-[#232433] rounded-2xl border border-slate-800/60 p-8 md:p-10 shadow-xl transition-all duration-300 hover:border-[#6966FF]-500/30 flex flex-col transform ${
                  index === 0 ? '-rotate-1 hover:rotate-0' : 
                  index === 1 ? 'rotate-1 hover:rotate-0' : 
                  '-rotate-1 hover:rotate-0'
                }`}
              >
                <div className="font-mono text-3xl font-bold text-slate-100/90 mb-6 select-none">
                  {step.number}
                </div>

                <div>
                  <h3 className="text-xl font-bold font-sans text-white tracking-tight mb-4">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 text-sm font-sans leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              {index === 0 && (
                <div className="hidden lg:block absolute top-[-20px] right-[-40px] w-20 h-10 z-20 pointer-events-none text-[#6966FF]/70">
                  <svg className="w-full h-full" viewBox="0 0 80 40" fill="none">
                    <path d="M10 10 Q 45 -10, 70 25" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" fill="none" strokeLinecap="round"/>
                    <path d="M65 18 L70 25 L73 16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
                  </svg>
                </div>
              )}

              {index === 1 && (
                <div className="hidden lg:block absolute bottom-[-10px] right-[-40px] w-20 h-10 z-20 pointer-events-none text-[#6966FF]/70">
                  <svg className="w-full h-full" viewBox="0 0 80 40" fill="none">
                    <path d="M10 25 Q 40 45, 70 10" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
                    <path d="M61 12 L70 10 L66 21" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
                  </svg>
                </div>
              )}

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}