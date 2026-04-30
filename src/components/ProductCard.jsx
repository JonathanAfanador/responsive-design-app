import React from 'react';

const ProductCard = ({ title, category, price, index, image }) => {
  return (
    <div className={`bg-white border border-surface-border rounded-2xl overflow-hidden flex flex-col h-full transition-all duration-300 hover:border-primary-300 hover:-translate-y-1 hover:shadow-soft-lg stagger-${(index % 5) + 1} animate-fade-in-up`}>
      {/* Image Area */}
      <div className="w-full aspect-video bg-surface-bg relative overflow-hidden group">
        {image ? (
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="opacity-30 group-hover:opacity-60 group-hover:text-primary-500 transition-all duration-300 group-hover:scale-110">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>
            </div>
          </div>
        )}
      </div>
      
      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="text-xs font-semibold text-primary-600 mb-2 uppercase tracking-wider">{category}</div>
        <h3 className="font-display font-bold text-lg text-text-main mb-2 leading-tight">{title}</h3>
        
        <div className="mt-auto pt-4 flex items-center justify-between">
          <span className="font-mono text-text-main font-bold text-lg">{price}</span>
          <button 
            className="w-9 h-9 rounded-full bg-surface-bg border border-surface-border flex items-center justify-center text-text-muted hover:text-white hover:bg-primary-500 hover:border-primary-500 transition-all focus-visible shadow-sm hover:shadow"
            aria-label={`Añadir ${title} al carrito`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
