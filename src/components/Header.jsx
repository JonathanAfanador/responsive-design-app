import React from 'react';

const Header = () => {
  return (
    <header className="relative overflow-hidden pt-20 pb-16 lg:pt-28 lg:pb-24 border-b border-surface-border bg-white dot-pattern">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center md:text-left">
          {/* Badge */}
       
          <h1 className="animate-fade-in-up stagger-2 font-display text-5xl md:text-7xl font-extrabold leading-[1.15] mb-6 text-text-main tracking-tight">
            Dominando el <br />
            <span className="text-gradient">Diseño Responsive</span>
          </h1>

          <p className="animate-fade-in-up stagger-3 text-lg md:text-xl text-text-muted max-w-2xl font-body leading-relaxed md:border-l-4 border-primary-500 md:pl-5 mx-auto md:mx-0">
            Desde los orígenes fluidos de Ethan Marcotte hasta las técnicas modernas con CSS Grid y Flexbox. 
            Aprende a construir interfaces que se adaptan a cualquier pantalla de forma fluida y accesible.
          </p>

          <div className="animate-fade-in-up stagger-4 mt-10 flex flex-wrap justify-center md:justify-start gap-3 font-mono text-xs sm:text-sm">
            <div className="px-4 py-2 bg-surface-bg rounded-lg border border-surface-border text-text-muted shadow-sm">
              <span className="text-primary-500 font-semibold mr-2">tech:</span> React + Tailwind
            </div>
            <div className="px-4 py-2 bg-surface-bg rounded-lg border border-surface-border text-text-muted shadow-sm">
              <span className="text-primary-500 font-semibold mr-2">level:</span> Intermedio / Avanzado
            </div>
            <div className="px-4 py-2 bg-surface-bg rounded-lg border border-surface-border text-text-muted shadow-sm">
              <span className="text-primary-500 font-semibold mr-2">focus:</span> Layout, Accesibilidad
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
