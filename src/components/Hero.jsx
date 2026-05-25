import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function HeroSection() {
  const navigate=useNavigate()
  return (
    <section className="relative w-full bg-[#11121b] text-white overflow-hidden py-24 px-6 md:py-32 md:px-12">
      <div 
        className="absolute inset-0 opacity-[0.08] pointer-events-none" 
        style={{
          backgroundImage: `
            linear-gradient(to right, #6966FF 1px, transparent 1px),
            linear-gradient(to bottom, #6966FF 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px'
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold font-sans tracking-tight text-white leading-[1.15] max-w-4xl">
          Powering the future of dYdX through{' '}
          <span className="relative inline-block">
            community grants
            <svg 
              className="absolute -bottom-2 left-0 w-full h-3 text-[#6966FF]" 
              viewBox="0 0 300 10" 
              fill="none" 
              preserveAspectRatio="none"
            >
              <path 
                d="M1 7C60 3 150 2 299 5" 
                stroke="currentColor" 
                strokeWidth="3" 
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button className="w-full sm:w-auto bg-[#2b2d42] hover:bg-[#353852] text-slate-200 font-sans font-semibold text-sm px-6 py-3.5 rounded-xl transition-all duration-200 active:scale-95">
            Discover RFPs
          </button>
          
          <button onClick={()=>{navigate("application")}} className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-[#6966FF] hover:bg-[#6966FF] text-white font-sans font-semibold text-sm px-6 py-3.5 rounded-xl shadow-lg shadow-[#6966FF]-600/20 transition-all duration-200 active:scale-95">
            <span>Apply for grant</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </button>
        </div>

        <div className="mt-24 w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-6 font-mono border-t border-slate-800/40 pt-12">
          
          <div className="flex flex-col items-center">
            <span className="text-2xl md:text-3xl font-light tracking-wide text-white">100+</span>
            <span className="text-xs text-slate-400 mt-1 uppercase tracking-wider">projects funded</span>
          </div>

          <div className="flex flex-col items-center">
            <span className="text-2xl md:text-3xl font-light tracking-wide text-white">$3+ million</span>
            <span className="text-xs text-slate-400 mt-1 uppercase tracking-wider">awarded</span>
          </div>

          <div className="flex flex-col items-center">
            <span className="text-2xl md:text-3xl font-light tracking-wide text-white">400+</span>
            <span className="text-xs text-slate-400 mt-1 uppercase tracking-wider">projects funded</span>
          </div>

        </div>

      </div>
    </section>
  );
}