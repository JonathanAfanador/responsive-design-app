import React from 'react';

const AccordionItem = ({ title, icon, children, isOpen, onClick, id }) => {
  return (
    <div className={`border rounded-2xl overflow-hidden transition-all duration-300 bg-white ${isOpen ? 'border-primary-200 shadow-soft' : 'border-surface-border hover:border-primary-300'}`}>
      <button
        id={`accordion-button-${id}`}
        aria-expanded={isOpen}
        aria-controls={`accordion-content-${id}`}
        className="w-full px-6 py-5 flex items-center justify-between text-left focus-visible group"
        onClick={onClick}
      >
        <div className="flex items-center gap-4">
          <div className={`p-2.5 rounded-xl transition-colors duration-300 ${isOpen ? 'bg-primary-50 text-primary-600' : 'bg-surface-bg text-text-muted group-hover:text-primary-500 group-hover:bg-primary-50'}`}>
            {icon}
          </div>
          <h3 className={`font-display font-bold text-lg md:text-xl transition-colors ${isOpen ? 'text-primary-900' : 'text-text-main'}`}>
            {title}
          </h3>
        </div>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-primary-100 text-primary-600 rotate-180' : 'bg-surface-bg text-text-light group-hover:bg-primary-50 group-hover:text-primary-500'}`}>
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </button>
      
      <div 
        id={`accordion-content-${id}`}
        role="region" 
        aria-labelledby={`accordion-button-${id}`}
        className={`accordion-content ${isOpen ? 'open' : ''}`}
      >
        <div className="px-6 pb-6 pt-2 text-text-muted font-body leading-relaxed md:ml-[4.5rem]">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AccordionItem;
