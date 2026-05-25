import React, { useState } from 'react';
import logo from "../assets/Frame.png"
import { useNavigate } from 'react-router-dom';


export default function Navbar() {
  const navigate=useNavigate()
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="relative w-full border-b border-slate-800 bg-[#10111a] text-white font-mono selection:bg-[#6966FF]-500/30">
  
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{
          backgroundImage: `
            linear-gradient(to right, #6966FF 1px, transparent 1px),
            linear-gradient(to bottom, #6966FF 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        <div className="flex flex-col justify-center select-none cursor-pointer">
          <img  onClick={()=>{navigate("/")}} src={logo}/>
        </div>

        <div className="hidden md:flex items-center space-x-8 text-sm text-slate-300 font-medium">
          <a href="/discover" className="hover:text-white transition-colors duration-200">Discover initiatives</a>
          <a href="/funded" className="hover:text-white transition-colors duration-200">Funded grants</a>
          <a href="/expenses" className="hover:text-white transition-colors duration-200">Program expenses</a>
          <a href="/blog" className="hover:text-white transition-colors duration-200">Blog</a>
          <a href="/faq" className="hover:text-white transition-colors duration-200">FAQ</a>
        </div>

        <div className="hidden md:block">
          <button onClick={()=>{navigate("application")}} className="bg-[#6966FF] hover:bg-[#6966FF] text-white px-5 py-2.5 rounded-lg text-sm font-semibold tracking-wide shadow-lg shadow-[#6966FF]-600/20 transition-all duration-200 active:scale-95">
            Apply for grant
          </button>
        </div>

        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-slate-400 hover:text-white focus:outline-none p-2"
            aria-label="Toggle Menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden relative z-10 border-t border-slate-800 bg-[#10111a] px-6 py-4 space-y-4 animate-fadeIn">
          <div className="flex flex-col space-y-3 text-sm text-slate-300">
            <a href="/discover" className="hover:text-[#6966FF] py-1">Discover initiatives</a>
            <a href="/funded" className="hover:text-[#6966FF] py-1">Funded grants</a>
            <a href="/expenses" className="hover:text-[#6966FF] py-1">Program expenses</a>
            <a href="/blog" className="hover:text-[#6966FF] py-1">Blog</a>
            <a href="/faq" className="hover:text-[#6966FF] py-1">FAQ</a>
          </div>
          <div className="pt-2 border-t border-slate-800">
            <button  onClick={()=>{navigate("application")}} className="w-full bg-[#6966FF] hover:bg-[#6966FF] text-white py-3 rounded-lg text-sm font-semibold tracking-wide">
              Apply for grant
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}