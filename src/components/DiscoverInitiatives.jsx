import React, { useState } from 'react';

const rfpsData = [
  {
    id: 1,
    title: 'Funding Rate Page',
    status: 'Funded',
    description: 'Page that provides a live look at all funding rates with popular timeframes in annualized format',
    fundingAmount: '$45,000 - $85,000'
  },
  {
    id: 2,
    title: 'CLI Trading Tool',
    status: 'Funded',
    description: 'Self-hosted CLI tool leveraging the dYdX API to allow all functionalities from a terminal',
    fundingAmount: '$25,000 - $40,000'
  },
  {
    id: 3,
    title: 'New Language SDKs',
    status: 'Open',
    description: 'Replicate existing Python SDK to new programming languages with all the same features',
    fundingAmount: '$25,000 - $40,000'
  },
  {
    id: 4,
    title: 'Liquidation Alert Tool',
    status: 'Completed',
    description: 'Self-hosted tool that alerts the trader of upcoming liquidation prices across multiple messaging venues',
    fundingAmount: '$30,000 - $50,000'
  },
  {
    id: 5,
    title: 'Governance Dashboard',
    status: 'Funded',
    description: 'Governance page to promote discussions, proposals, delegation and voting',
    fundingAmount: '$15,000 - $30,000'
  },
  {
    id: 6,
    title: 'Delegation Tool',
    status: 'Funded',
    description: 'Webpage to allow active participants to market their voting and enable direct delegation from dYdX holders',
    fundingAmount: '$15,000 - $30,000'
  },
  {
    id: 7,
    title: 'Newsletter',
    status: 'Funded',
    description: 'Weekly or Monthly newsletters promoting and educating the dYdX platform',
    fundingAmount: '$10,000 - $20,000'
  },
  {
    id: 8,
    title: 'Academy Contributions',
    status: 'Funded',
    description: 'Webpages, Courses, Glossaries and Youtube libraries educating new users on dYdX',
    fundingAmount: '$10,000 - $25,000'
  },
  {
    id: 9,
    title: 'Discord bots',
    status: 'Open',
    description: 'Additional Discord bots that notify members of activity on dYdX and governance',
    fundingAmount: '$5,000 - $10,000'
  }
];

export default function DiscoverInitiatives() {
  const [activeTab, setActiveTab] = useState('All');
  const tabs = ['All', 'Open', 'Funded', 'Completed'];

  const filteredRFPs = rfpsData.filter(rfp => {
    if (activeTab === 'All') return true;
    return rfp.status === activeTab;
  });

  const getStatusStyles = (status) => {
    switch (status) {
      case 'Open':
        return 'bg-[#6966FF] text-[#6966FF]-200 border-[#6966FF]-400/20';
      case 'Funded':
        return 'bg-[#1e202c] text-slate-400 border-slate-700/50';
      case 'Completed':
        return 'bg-[#194a34] text-emerald-300 border-emerald-500/20';
      default:
        return 'bg-slate-800 text-slate-300';
    }
  };

  return (
    <section className="relative w-full bg-[#11121b] text-white overflow-hidden py-20 px-4 sm:px-6 md:px-12">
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
        
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-tight text-white mb-4">
            Discover initiatives (RFPs)
          </h2>
          <p className="text-slate-400 text-xs md:text-sm leading-relaxed font-sans max-w-2xl mx-auto">
            The list below includes initial ideas that we think could make excellent Grants. This is a living list that will continue to update as ideas pop up.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 font-sans text-xs sm:text-sm font-medium">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl border transition-all duration-200 select-none ${
                activeTab === tab
                  ? 'bg-[#3b3d54] text-white border-slate-600 shadow-md'
                  : 'bg-transparent text-slate-400 border-transparent hover:text-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex flex-col space-y-4">
          {filteredRFPs.map((rfp) => (
            <div
              key={rfp.id}
              className="w-full bg-[#232433] rounded-2xl border border-slate-800/60 p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:border-slate-700/60 hover:translate-y-[-1px] group"
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <h3 className="text-lg sm:text-xl font-bold font-sans text-white tracking-tight group-hover:text-[#6966FF]-100/90 transition-colors">
                  {rfp.title}
                </h3>
                
                <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-sans font-semibold tracking-wide border ${getStatusStyles(rfp.status)}`}>
                  <span>{rfp.status}</span>
                  {rfp.status === 'Completed' && (
                    <span className="text-[10px] text-emerald-400">✓</span>
                  )}
                </span>
              </div>

              <p className="text-slate-400 text-xs sm:text-sm font-sans leading-relaxed mb-6 max-w-2xl">
                {rfp.description}
              </p>

              <div className="font-mono text-xs text-slate-300 border-t border-slate-800/50 pt-4 flex flex-wrap gap-x-1">
                <span className="text-slate-500 font-medium">Funding amount:</span>
                <span className="font-semibold text-slate-300">{rfp.fundingAmount}</span>
              </div>

            </div>
          ))}

          {filteredRFPs.length === 0 && (
            <div className="text-center py-12 text-slate-500 font-sans text-sm">
              No matching initiatives found for this state filter.
            </div>
          )}
        </div>

      </div>
    </section>
  );
}