import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const faqData = [
  {
    id: 1,
    question: 'How do I apply?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nulla risus, consectetur ut bibendum non, gravida non libero. Progressively build out your milestones and submit through our portal.'
  },
  {
    id: 2,
    question: 'Can I apply as a U.S. based person/company?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nulla risus, consectetur ut bibendum non, gravida non libero.'
  },
  {
    id: 3,
    question: 'How will I be compensated?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nulla risus, consectetur ut bibendum non, gravida non libero.'
  },
  {
    id: 4,
    question: 'What type of project will qualify for a Grant?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nulla risus, consectetur ut bibendum non, gravida non libero.'
  },
  {
    id: 5,
    question: 'What is the application timeline? When can I expect to hear back?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nulla risus, consectetur ut bibendum non, gravida non libero.'
  },
  {
    id: 6,
    question: 'How can I increase my chances of getting funded?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nulla risus, consectetur ut bibendum non, gravida non libero.'
  },
  {
    id: 7,
    question: 'How often do you approve new Rounds of funding?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nulla risus, consectetur ut bibendum non, gravida non libero.'
  }
];

export default function FAQSection() {
  const navigate=useNavigate()
  const [openId, setOpenId] = useState(null);
  const [visibleCount, setVisibleCount] = useState(3);

  const toggleFAQ = (id) => {
    setOpenId(openId === id ? null : id);
  };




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

      <div className="relative z-10 max-w-4xl mx-auto">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-sans tracking-tight text-white mb-6 leading-tight">
            Frequently asked{' '}
            <span className="relative inline-block px-2">
              questions
              <svg 
                className="absolute inset-x-0 -top-1 -bottom-2 mx-auto w-[110%] h-[130%] text-[#6966FF] opacity-90 pointer-events-none"
                viewBox="0 0 210 60" 
                fill="none"
                preserveAspectRatio="none"
              >
                <path 
                  d="M5 30C5 12 60 4 145 6C195 7 203 18 201 32C198 47 165 54 100 53C40 52 4 44 6 28" 
                  stroke="currentColor" 
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </h2>
          
          <p className="text-slate-400 text-sm md:text-base leading-relaxed font-sans">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nulla risus, 
            consectetur ut bibendum non, gravida non libero.
          </p>
        </div>

        <div className="w-full border-t border-slate-800/60">
          {faqData.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div 
                key={item.id} 
                className="w-full border-b border-slate-800/60 transition-colors duration-200"
              >
                {/* Accordion Toggle Header Trigger */}
                <button
                  onClick={() => toggleFAQ(item.id)}
                  className="w-full py-6 flex items-center justify-between text-left group focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm md:text-base font-sans font-medium text-slate-200 group-hover:text-white transition-colors pr-4">
                    {item.question}
                  </span>
                  
                  <div className="relative flex items-center justify-center w-4 h-4 text-slate-400 group-hover:text-white transition-colors duration-150 shrink-0">
                    {/* Horizontal Bar */}
                    <span className="absolute w-4 h-[1.5px] bg-current rounded-full"></span>
                    <span className={`absolute w-[1.5px] h-4 bg-current rounded-full transition-all duration-250 ease-in-out ${
                      isOpen ? 'transform rotate-90 scale-y-0 opacity-0' : 'scale-y-100 opacity-100'
                    }`}></span>
                  </div>
                </button>

                <div 
                  className={`grid transition-all duration-300 ease-in-out font-sans text-xs md:text-sm text-slate-400 leading-relaxed ${
                    isOpen ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pr-8 bg-slate-900/10 p-4 rounded-xl border border-slate-800/20 text-slate-300/90">
                      {item.answer}
                    </p>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
          <div className="flex justify-center mt-12">
            <button 
              className="px-6 py-2.5 bg-[#6966FF] hover:bg-[#6966FF] text-xs font-semibold text-slate-300 hover:text-white rounded-lg border border-slate-800 shadow-md transition-all duration-200 tracking-wider uppercase focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
            >
              <a href='/faq'>See more questions</a>
            </button>
          </div>
  
      </div>
    </section>
  );
}