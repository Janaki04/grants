import React from 'react';
import logo from "../assets/Group.png"
import { useNavigate } from 'react-router-dom';

export default function Footer() {
  const navigate=useNavigate()
  return (
    <div className="relative w-full bg-[#11121b] text-white font-mono overflow-hidden py-16 px-6 md:px-12">
      <div 
        className="absolute inset-0 opacity-[0.07] pointer-events-none" 
        style={{
          backgroundImage: `
            linear-gradient(to right, #6966FF 1px, transparent 1px),
            linear-gradient(to bottom, #6966FF 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px'
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col space-y-16">
        
        <div className="w-full rounded-2xl bg-gradient-to-br from-[#6966FF] via-[#6966FF] to-[#6966FF] p-8 md:p-14 text-center shadow-2xl shadow-[#6966FF]-950/50 flex flex-col items-center justify-center space-y-6">
          <div>
            <p className="text-xs md:text-sm text-[#6966FF] font-sans tracking-wide mb-2 opacity-90">
              Have a project in mind?
            </p>
            <h2 className="text-2xl md:text-4xl font-bold font-sans tracking-tight text-white max-w-xl">
              Let’s create something awesome.
            </h2>
          </div>

          <button onClick={()=>{navigate("application")}} className="flex items-center space-x-2 bg-white hover:bg-slate-50 text-[#6966FF] font-sans font-semibold text-sm px-6 py-3 rounded-xl shadow-md transition-all duration-200 hover:translate-x-0.5 active:scale-95">
            <span>Apply for grant</span>
            <svg 
              className="w-4 h-4" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </button>
        </div>

        <footer className="w-full flex flex-col space-y-6 md:space-y-0 md:flex-row md:items-center md:justify-between pt-4">
          
          <div className="flex flex-col space-y-4 md:space-y-0 md:flex-row md:items-center space-x-0 md:space-x-8">
           <img src={logo}/>

            <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs md:text-sm text-slate-400 font-medium">
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
              <a href="#brand" className="hover:text-white transition-colors">Brand assets</a>
              
              <a href="https://dydx.foundation" target="_blank" rel="noreferrer" className="hover:text-white inline-flex items-center space-x-1 transition-colors">
                <span>dYdX Foundation</span>
                <span className="text-[10px] opacity-70">↗</span>
              </a>
              <a href="https://dydx.exchange" target="_blank" rel="noreferrer" className="hover:text-white inline-flex items-center space-x-1 transition-colors">
                <span>dYdX trading</span>
                <span className="text-[10px] opacity-70">↗</span>
              </a>
            </div>
          </div>

          <div className="flex items-center space-x-5 text-slate-400 pt-2 md:pt-0">
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="Twitter">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            
            <a href="https://discord.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="Discord">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.094 13.094 0 0 1-1.873-.894.077.077 0 0 1-.008-.128c.126-.093.252-.19.372-.287a.075.075 0 0 1 .077-.011c3.92 1.793 8.18 1.793 12.061 0a.073.073 0 0 1 .078.009c.12.099.246.195.373.289a.077.077 0 0 1-.006.127 12.298 12.298 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
              </svg>
            </a>
          </div>

        </footer>

      </div>
    </div>
  );
}