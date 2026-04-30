import React, { useState } from 'react';
import ProductCard from './ProductCard';

const VIEWPORTS = {
  mobile: { name: 'Móvil', width: '320px', icon: <MobileIcon /> },
  tablet: { name: 'Tablet', width: '768px', icon: <TabletIcon /> },
  desktop: { name: 'Desktop', width: '1024px', icon: <DesktopIcon /> },
  full: { name: 'Fluido', width: '100%', icon: <FullIcon /> }
};

const PRODUCTS = [
  { id: 1, title: 'Cyberdeck Portable', category: 'Sistemas', price: '$499.00', image: '/images/Cyberdeck Portable.jpeg' },
  { id: 2, title: 'Hub USB-C 10-en-1', category: 'Accesorios', price: '$59.99', image: '/images/Hub USB-C 10-in-1.jpeg' },
  { id: 3, title: 'Auriculares Inalámbricos', category: 'Audio', price: '$129.99', image: '/images/Void Noise Cancelling.jpeg' },
  { id: 4, title: 'Ratón Ergonómico', category: 'Periféricos', price: '$89.50', image: '/images/Nebula Ergonomic Mouse.jpeg' },
  { id: 5, title: 'Teclado Mecánico', category: 'Periféricos', price: '$119.00', image: '/images/Quantum Keyboard Q1.jpeg' },
  { id: 6, title: 'Mousepad Cyberpunk', category: 'Accesorios', price: '$35.00', image: '/images/Neon Desk Mat.jpeg' },
];

const LiveSandbox = () => {
  const [viewport, setViewport] = useState('full');

  const getGridClasses = () => {
    switch (viewport) {
      case 'mobile': return 'grid-cols-1';
      case 'tablet': return 'grid-cols-2';
      case 'desktop': return 'grid-cols-3';
      case 'full':
      default: return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
    }
  };

  return (
    <section className="py-16 md:py-24 bg-white border-y border-surface-border relative" aria-labelledby="sandbox-title">
      {/* Background decoration */}
      <div className="absolute inset-0 dot-pattern opacity-50 pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto mb-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold uppercase tracking-widest mb-4">
            Demo en Vivo
          </div>
          <h2 id="sandbox-title" className="font-display text-3xl md:text-4xl font-extrabold text-text-main mb-4">
            Sandbox <span className="text-teal-600">Interactivo</span>
          </h2>
          <p className="text-text-muted font-body text-lg max-w-2xl mx-auto">
            Observa cómo el layout se adapta automáticamente usando CSS Grid. 
            Prueba diferentes tamaños de pantalla.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 bg-surface-bg p-1.5 rounded-xl border border-surface-border max-w-fit mx-auto shadow-inner">
          {Object.entries(VIEWPORTS).map(([key, { name, width, icon }]) => (
            <button
              key={key}
              onClick={() => setViewport(key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg transition-all font-semibold text-sm focus-visible ${
                viewport === key 
                  ? 'bg-white text-teal-700 shadow-sm border border-surface-border' 
                  : 'text-text-muted hover:text-text-main hover:bg-surface-hover border border-transparent'
              }`}
              aria-pressed={viewport === key}
              aria-label={`Cambiar vista a ${name}`}
            >
              <span className={viewport === key ? 'text-teal-600' : ''}>{icon}</span>
              <span className="hidden sm:inline">{name}</span>
              <span className="text-xs opacity-60 font-mono block sm:inline sm:ml-1">({width})</span>
            </button>
          ))}
        </div>

        {/* Sandbox Container */}
        <div className="w-full overflow-x-auto px-4 pb-8">
          <div 
            className="sandbox-frame bg-surface-bg border border-surface-border rounded-2xl shadow-soft-lg relative overflow-hidden ring-1 ring-black/5 flex-shrink-0 mx-auto"
            style={{ 
              width: VIEWPORTS[viewport].width, 
              maxWidth: viewport === 'full' ? '100%' : 'none' 
            }}
          >
            {/* Browser Header Bar */}
            <div className="h-12 bg-white border-b border-surface-border flex items-center px-4 gap-3">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <div className="mx-auto flex-1 max-w-[250px] h-7 bg-surface-bg rounded-md border border-surface-border flex items-center justify-center font-mono text-xs text-text-muted">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 opacity-50"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                {VIEWPORTS[viewport].width} viewport
              </div>
            </div>

            {/* Simulated Content Area */}
            <div className="p-4 sm:p-6 h-[550px] overflow-y-auto">
              {/* This is the actual responsive code being demonstrated */}
              <div className="mb-6 p-4 border border-dashed border-teal-200 rounded-xl bg-teal-50">
                <p className="font-mono text-xs text-center text-teal-800 break-all">
                  &lt;div className="<strong className="text-teal-600 bg-white px-1 py-0.5 rounded shadow-sm">grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6</strong>"&gt;
                </p>
              </div>

              <div className={`grid ${getGridClasses()} gap-6 pb-4`}>
                {PRODUCTS.map((product, idx) => (
                  <ProductCard key={product.id} {...product} index={idx} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Icons components
function MobileIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
  );
}

function TabletIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
  );
}

function DesktopIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
  );
}

function FullIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path></svg>
  );
}

export default LiveSandbox;
