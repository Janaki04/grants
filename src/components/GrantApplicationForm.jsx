import React, { useState, useRef, useEffect } from 'react';

const SELECTION_CRITERIA = [
  { id: 'rel', title: 'Relevance', content: 'We look for projects that align with the current strategic goals of the ecosystem and address immediate protocol needs.' },
  { id: 'ben', title: 'Benefit', content: 'The project should provide clear, measurable value to users, developers, or the broader community.' },
  { id: 'fea', title: 'Feasibility', content: 'A technical assessment of the proposed architecture and the likelihood of successful deployment.' },
  { id: 'exe', title: 'Execution', content: 'Evaluation of the development roadmap, milestones, and the team\'s ability to deliver high-quality code.' },
  { id: 'qua', title: 'Qualification', content: 'Review of the team\'s background, previous contributions to open source, and technical expertise.' },
  { id: 'ori', title: 'Originality', content: 'We prioritize unique solutions that haven\'t been implemented yet or offer significant improvements over existing tools.' },
  { id: 'cos', title: 'Cost', content: 'Ensuring the funding request is proportional to the scope of work and community benefit.' }
];

export default function GrantApplicationDashboard() {
  const [showCriteria, setShowCriteria] = useState(false); // Controls the whole section
  const [openAccordionId, setOpenAccordionId] = useState(null); // Controls individual items
  const [formData, setFormData] = useState({ name: '', email: '', about: '', links: '' });
  const [status, setStatus] = useState('idle'); // idle | submitting | success

  const criteriaSectionRef = useRef(null);

  const handleOpenCriteria = (e) => {
    e.preventDefault();
    setShowCriteria(true);
  };

  useEffect(() => {
    if (showCriteria && criteriaSectionRef.current) {
      criteriaSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [showCriteria]);

  const toggleAccordion = (id) => {
    setOpenAccordionId(openAccordionId === id ? null : id);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => setStatus('success'), 1500);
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
        backgroundSize: '24px 24px'
      }}
    >
      <div className="max-w-3xl mx-auto">
        
        <header className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5 tracking-tight">
            Apply for a grant
          </h1>
          <p className="text-sm sm:text-base text-gray-400 max-w-xl mx-auto leading-relaxed">
            Please complete the application below for Grant consideration!<br />
            Learn more about the{' '}
            <button 
              onClick={handleOpenCriteria}
              className="text-[#6966FF] hover:text-[#6966FF] underline transition-colors font-medium bg-transparent border-none p-0 cursor-pointer focus:outline-none"
            >
              criteria used for selecting grants.
            </button>
          </p>
        </header>

        <div 
          ref={criteriaSectionRef}
          className={`overflow-hidden transition-all duration-500 ease-in-out ${
            showCriteria ? 'max-h-[2000px] opacity-100 mb-20' : 'max-h-0 opacity-0 mb-0'
          }`}
        >
          <div className="relative border border-white/5 bg-white/[0.01] rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
            
            <button 
              onClick={() => setShowCriteria(false)}
              className="absolute top-6 right-6 flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-white transition-colors group"
            >
              CLOSE
              <div className="w-6 h-6 flex items-center justify-center rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
            </button>

            <h2 className="text-xl font-bold text-white mb-3 tracking-wide">
              How are grants selected?
            </h2>
            <p className="text-xs sm:text-sm text-gray-400/80 mb-8 max-w-2xl leading-relaxed">
              When assessing applications, the Grants team follows standard criteria using the questions below to guide our decision making.
            </p>

            <div className="border-t border-gray-800/60 divide-y divide-gray-800/60">
              {SELECTION_CRITERIA.map((item) => {
                const isOpen = openAccordionId === item.id;
                return (
                  <div key={item.id} className="group">
                    <button
                      onClick={() => toggleAccordion(item.id)}
                      className="w-full flex justify-between items-center py-5 text-left transition-colors focus:outline-none"
                    >
                      <span className={`text-sm sm:text-base font-medium tracking-wide transition-colors ${isOpen ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                        {item.title}
                      </span>
                      
                      <div className="relative flex items-center justify-center w-4 h-4 text-gray-500 group-hover:text-white shrink-0">
                        <span className="absolute w-4 h-[1.5px] bg-current rounded-full"></span>
                        <span className={`absolute w-[1.5px] h-4 bg-current rounded-full transition-all duration-300 ${isOpen ? 'rotate-90 scale-y-0 opacity-0' : ''}`}></span>
                      </div>
                    </button>

                    <div className={`grid transition-all duration-300 ease-in-out overflow-hidden text-xs sm:text-sm text-gray-400/70 leading-relaxed ${
                      isOpen ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0'
                    }`}>
                      <div className="overflow-hidden">
                        <div className="px-1">{item.content}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <h2 className="text-2xl font-bold text-white tracking-wide">
            Grant application
          </h2>

          <form 
            onSubmit={handleFormSubmit}
            className="bg-[#fcfcfc] text-gray-900 rounded-3xl p-6 sm:p-12 shadow-2xl space-y-10"
          >
            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-700">
                Name <span className="text-rose-500">*</span>
              </label>
              <input
                required
                type="text"
                placeholder="Your full name"
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:ring-4 focus:ring-[#6966FF]-500/10 focus:border-[#6966FF]-500/50 outline-none transition-all placeholder:text-gray-300"
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-700">
                Email <span className="text-rose-500">*</span>
              </label>
              <p className="text-[11px] text-gray-400 uppercase tracking-widest font-bold -mt-1">
                Primary contact if applying as a team/company
              </p>
              <input
                required
                type="email"
                placeholder="email@example.com"
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:ring-4 focus:ring-[#6966FF]-500/10 focus:border-[#6966FF]-500/50 outline-none transition-all placeholder:text-gray-300"
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-700">
                About You <span className="text-rose-500">*</span>
              </label>
              <p className="text-[11px] text-gray-400 uppercase tracking-widest font-bold -mt-1">
                Tell us about yourself and/or your team
              </p>
              <textarea
                required
                rows="5"
                placeholder="Share your background and project goals..."
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:ring-4 focus:ring-[#6966FF]-500/10 focus:border-[#6966FF]-500/50 outline-none transition-all resize-none placeholder:text-gray-300"
                onChange={(e) => setFormData({...formData, about: e.target.value})}
              ></textarea>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-700">
                Additional Links
              </label>
              <p className="text-[11px] text-gray-400 uppercase tracking-widest font-bold -mt-1">
                Website, GitHub, Twitter, etc.
              </p>
              <textarea
                rows="3"
                placeholder="https://..."
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:ring-4 focus:ring-[#6966FF]-500/10 focus:border-[#6966FF]-500/50 outline-none transition-all resize-none placeholder:text-gray-300"
                onChange={(e) => setFormData({...formData, links: e.target.value})}
              ></textarea>
            </div>

            {status === 'success' && (
              <div className="bg-emerald-50 text-emerald-700 p-4 rounded-xl text-sm font-medium border border-emerald-100">
                Application submitted successfully! We will be in touch soon.
              </div>
            )}

            <div className="pt-2">
              <button
                disabled={status === 'submitting'}
                type="submit"
                className="w-full sm:w-auto px-10 py-4 bg-[#6966FF] hover:bg-[#6966FF] disabled:bg-gray-400 text-white font-bold text-sm rounded-xl shadow-xl hover:shadow-[#6966FF]-500/10 transition-all active:scale-[0.98] tracking-widest uppercase"
              >
                {status === 'submitting' ? 'Submitting...' : 'Apply for Grant'}
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}