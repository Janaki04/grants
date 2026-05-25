import React, { useState, useMemo } from 'react';

const INITIAL_EXPENSES = [
  {
    id: 1,
    title: "Airtable Yearly Subscription",
    category: "Software",
    type: "Vendor",
    amount: "$500.00",
    description: "Airtable is used to build the application form and store all application data.",
    link: "https://airtable.com"
  },
  {
    id: 2,
    title: "Development Servers",
    category: "Infrastructure",
    type: "AWS Cloud",
    amount: "-5,198.37 USDC",
    description: "Monthly hosting charges for decentralized node infrastructure and testing environments.",
    link: "#"
  },
  {
    id: 3,
    title: "Marketing Campaign",
    category: "Marketing",
    type: "Agency Pay",
    amount: "-5,198.37 USDC",
    description: "Q2 awareness push across web3 networks and global developer communities.",
    link: "#"
  },
  {
    id: 4,
    title: "Smart Contract Audit",
    category: "Security",
    type: "Consulting",
    amount: "-5,198.37 USDC",
    description: "Third-party security review for the Core Protocol deployment upgrade.",
    link: "#"
  },
  {
    id: 5,
    title: "Expense title",
    category: "Infrastructure",
    type: "Type",
    amount: "-5,198.37 USDC",
    description: "Description placeholder text representing itemized data sets.",
    link: "#"
  },
  {
    id: 6,
    title: "Expense title",
    category: "Software",
    type: "Type",
    amount: "-5,198.37 USDC",
    description: "Description placeholder text representing itemized data sets.",
    link: "#"
  }
];

export default function ProgramExpenses() {
  const [expenses] = useState(INITIAL_EXPENSES);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = new Set(expenses.map(item => item.category));
    return ['All', ...Array.from(unique)];
  }, [expenses]);

  const filteredExpenses = useMemo(() => {
    if (activeCategory === 'All') return expenses;
    return expenses.filter(item => item.category === activeCategory);
  }, [activeCategory, expenses]);

  return (
<div className="min-h-screen text-gray-300 font-sans px-4 py-16 selection:bg-[#6966FF]-500 selection:text-white relative overflow-hidden"
         style={{
           backgroundColor: '#12131a',
           backgroundImage: `
             linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
             linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
           `,
           backgroundSize: '20px 20px'
         }}>
      
      <div className="max-w-3xl mx-auto">
        
        <h1 className="text-4xl font-bold text-center text-white mb-8 tracking-tight">
          Program expenses
        </h1>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-1.5 text-xs font-medium rounded-md transition-all duration-200 tracking-wide ${
                  isActive
                    ? 'bg-[#222533] text-white ring-1 ring-white/10 shadow-lg'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="space-y-4">
          {filteredExpenses.length > 0 ? (
            filteredExpenses.map((expense) => {
              const isNegative = expense.amount.includes('-');
              
              return (
                <div 
                  key={expense.id} 
                  className="bg-[#292a3d]/80 border border-[#373952]/40 rounded-xl p-5 hover:border-[#6966FF]-500/40 transition-all duration-200 group shadow-xl backdrop-blur-sm"
                >
                  <div className="flex justify-between items-start gap-4 mb-1">
                    <h3 className="text-base font-semibold text-white tracking-wide group-hover:text-[#6966FF]-400 transition-colors">
                      {expense.title}
                    </h3>
                    
                    <div className="flex items-center gap-2 shrink-0">
                      <span className={`text-sm font-medium tracking-tight ${
                        isNegative ? 'text-gray-300' : 'text-emerald-400'
                      }`}>
                        {expense.amount}
                      </span>
                      
                      <a 
                        href={expense.link} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-gray-400 hover:text-white p-0.5 transition-colors"
                        title="View Receipt"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                        </svg>
                      </a>
                    </div>
                  </div>

                  <div className="text-xs text-gray-400 font-medium mb-3 tracking-wide">
                    {expense.type}
                  </div>
                  
                  <p className="text-xs text-gray-400/80 leading-relaxed max-w-xl">
                    {expense.description}
                  </p>
                </div>
              );
            })
          ) : (
            <div className="text-center text-gray-500 py-12">
              No expenses listed for this category.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}