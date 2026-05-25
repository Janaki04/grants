import React, { useState } from 'react';

const FAQ_DATA = [
  {
    category: "Grant application process",
    items: [
      { id: "gap-1", q: "How do I apply?", a: "You can submit your application directly through our portal using the Airtable submission link found at the top of the Grants page. Ensure your proposal contains your roadmap, budgeting milestones, and team history." },
      { id: "gap-2", q: "Can I apply as a U.S. based person/company?", a: "Yes, applications are accepted globally from individuals, open-source teams, and registered corporate entities, subject to standard international compliance checks." },
      { id: "gap-3", q: "How will I be compensated?", a: "Approved grants are typically disbursed in USDC or native network tokens mapped to precise roadmap milestones agreed upon during your legal onboarding phase." },
      { id: "gap-4", q: "What type of project will qualify for a Grant?", a: "We prioritize open-source software, analytical dashboards, infrastructure optimizations, governance tooling, and educational content that directly grows our ecosystem." },
      { id: "gap-5", q: "What is the application timeline? When can I expect to hear back?", a: "Review cycles take between 2 to 4 weeks. Initial feedback is provided after our internal technical committee completes their first phase assessment." },
      { id: "gap-6", q: "How can I increase my chances of getting funded?", a: "Focus on clear implementation parameters, realistic open-source milestone distributions, and demonstrable prototypes or past engineering contributions." },
      { id: "gap-7", q: "How often do you approve new Rounds of funding?", a: "Funding rounds are approved on a rolling quarterly cadence, synchronized with foundational network milestone upgrades and review windows." }
    ]
  },
  {
    category: "Selection criteria",
    items: [
      { id: "sc-1", q: "What is the dYdX Grants Trust?", a: "The Grants Trust is a legal framework established to efficiently oversee and distribute capital allocations to builders, ensuring accountability and adherence to decentralization objectives." },
      { id: "sc-2", q: "Where are funds held?", a: "Funds are securely managed via a community-audited multi-signature smart contract treasury framework deployed on-chain." },
      { id: "sc-3", q: "When was the program launched?", a: "The ecosystem grants framework initiated operations following a community governance vote ratified at the start of 2022." },
      { id: "sc-4", q: "Who are the Trustees?", a: "Trustees are recognized independent ecosystem community leads appointed to evaluate, verify, and greenlight operational decisions." },
      { id: "sc-5", q: "What and who is the Enforcer?", a: "The Enforcer is a distinct structural entity tasked with reviewing operational execution compliance to ensure legal and technical transparency frameworks are met." }
    ]
  },
  {
    category: "The Grants Trust",
    items: [
      { id: "tgt-1", q: "What is the dYdX Grants Trust?", a: "The operational ecosystem fund structure dedicated toward non-custodial decentralized platform expansions and core developer tooling grants." },
      { id: "tgt-2", q: "Where are funds held?", a: "Allocated balances remain inside programmatic smart contract vaults, verified auditably via public block explorers." },
      { id: "tgt-3", q: "When was the program launched?", a: "The program debuted officially in early 2022 following extensive structural alignment with core network protocol entities." },
      { id: "tgt-4", q: "Who are the Trustees?", a: "A diversified panel of developers, legal analysts, and crypto-native operators voted into active oversight terms by token holders." },
      { id: "tgt-5", q: "What and who is the Enforcer?", a: "A specialized third-party auditor serving to legally keep operations accountable to the scope defined inside the framework charter documents." }
    ]
  }
];

export default function FAQSection() {
  const [openItems, setOpenItems] = useState({});

  const toggleAccordion = (id) => {
    setOpenItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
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
      <div className="max-w-3xl mx-auto">
        
        <h1 className="text-4xl sm:text-5xl font-bold text-center text-white mb-16 tracking-tight">
          Frequently asked questions
        </h1>

        <div className="space-y-14">
          {FAQ_DATA.map((section) => (
            <div key={section.category} className="space-y-4">
              
              <h2 className="text-lg font-bold text-white tracking-wide mb-6">
                {section.category}
              </h2>

              <div className="border-t border-gray-800/40 divide-y divide-gray-800/40">
                {section.items.map((item) => {
                  const isOpen = !!openItems[item.id];
                  
                  return (
                    <div key={item.id} className="group transition-colors duration-200">
                      
                      <button
                        onClick={() => toggleAccordion(item.id)}
                        className="w-full flex justify-between items-center py-5 text-left font-medium text-gray-300 hover:text-white text-sm sm:text-base tracking-wide transition-colors duration-150 focus:outline-none"
                        aria-expanded={isOpen}
                      >
                        <span className="pr-4">{item.q}</span>
                        
                        <span className="relative flex items-center justify-center w-4 h-4 text-gray-400 group-hover:text-white transition-colors duration-150 shrink-0">
                          <span className="absolute w-4 h-[1.5px] bg-current rounded-full"></span>
                          <span className={`absolute w-[1.5px] h-4 bg-current rounded-full transition-all duration-250 ease-in-out ${
                            isOpen ? 'transform rotate-90 scale-y-0 opacity-0' : 'scale-y-100 opacity-100'
                          }`}></span>
                        </span>
                      </button>

                      <div 
                        className={`grid transition-all duration-300 ease-in-out overflow-hidden text-xs sm:text-sm text-gray-400/80 leading-relaxed ${
                          isOpen ? 'grid-rows-[1fr] opacity-100 pb-5' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="max-w-2xl bg-white/5 p-4 rounded-xl border border-white/5 shadow-inner">
                            {item.a}
                          </p>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}