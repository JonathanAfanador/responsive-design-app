import React, { useState, useEffect } from 'react';

const CLASS_OPTIONS = [
  { id: 'w-full', label: 'w-full', type: 'width' },
  { id: 'w-max', label: 'w-max', type: 'width' },
  { id: 'flex-col', label: 'flex-col', type: 'layout' },
  { id: 'flex-row', label: 'flex-row', type: 'layout' },
  { id: 'md:flex-row', label: 'md:flex-row', type: 'responsive' },
  { id: 'gap-4', label: 'gap-4', type: 'spacing' },
  { id: 'gap-0', label: 'gap-0', type: 'spacing' },
  { id: 'justify-between', label: 'justify-between', type: 'alignment' },
  { id: 'items-center', label: 'items-center', type: 'alignment' }
];

const INITIAL_CLASSES = ['w-max', 'flex-row', 'gap-0'];
const REQUIRED_CLASSES = ['w-full', 'flex-col', 'md:flex-row', 'gap-4', 'justify-between', 'items-center'];
const FORBIDDEN_CLASSES = ['w-max', 'flex-row', 'gap-0'];

const PracticalExercise = () => {
  const [activeClasses, setActiveClasses] = useState(INITIAL_CLASSES);
  const [isSuccess, setIsSuccess] = useState(false);

  const toggleClass = (classId) => {
    setActiveClasses(prev => {
      if (prev.includes(classId)) {
        return prev.filter(c => c !== classId);
      } else {
        return [...prev, classId];
      }
    });
  };

  const resetExercise = () => {
    setActiveClasses(INITIAL_CLASSES);
    setIsSuccess(false);
  };

  useEffect(() => {
    const hasAllRequired = REQUIRED_CLASSES.every(c => activeClasses.includes(c));
    const hasNoForbidden = FORBIDDEN_CLASSES.every(c => !activeClasses.includes(c));
    
    if (hasAllRequired && hasNoForbidden) {
      setIsSuccess(true);
    } else {
      setIsSuccess(false);
    }
  }, [activeClasses]);

  return (
    <section className="py-16 md:py-24 relative z-10" aria-labelledby="exercise-title">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-12">
          <h2 id="exercise-title" className="font-display text-3xl md:text-4xl font-extrabold text-text-main mb-4 flex items-center gap-3">
            <span className="text-primary-500">02.</span> Reto: Arregla el Layout
          </h2>
          <p className="text-text-muted font-body text-lg">
            Pon a prueba lo aprendido. Elige las clases de Tailwind necesarias para que esta tarjeta de perfil sea responsive.
          </p>
        </div>

        <div className={`bg-white border transition-all duration-500 rounded-2xl overflow-hidden shadow-soft ${isSuccess ? 'border-teal-400 shadow-[0_4px_30px_rgba(13,148,136,0.15)]' : 'border-surface-border'}`}>
          
          {/* Header Info */}
          <div className="p-6 md:p-8 border-b border-surface-border bg-surface-bg relative overflow-hidden">
            {isSuccess && (
              <div className="absolute top-0 left-0 w-full h-1.5 bg-teal-500 shadow-[0_0_15px_#14b8a6]"></div>
            )}
            <h3 className={`text-xl font-bold mb-3 ${isSuccess ? 'text-teal-700' : 'text-text-main'}`}>
              {isSuccess ? '¡Reto Completado!' : 'Misión: Construye una Tarjeta Responsive'}
            </h3>
            <p className="text-sm text-text-muted mb-6 leading-relaxed">
              {isSuccess 
                ? '¡Excelente! Has logrado que el componente se adapte perfectamente tanto en móviles (en columna) como en escritorio (en fila).'
                : 'Este contenedor tiene clases erróneas que fuerzan el desbordamiento. Desmarca las clases problemáticas y selecciona las correctas para que sea una columna en móvil y una fila en escritorio. Cuando logres la combinación exacta que arregla el diseño tanto para móvil como para desktop, el contenedor se iluminará de color verde y mostrará un mensaje de "¡Reto Completado!".'}
            </p>

            {/* Class Selector Area */}
            <div className="bg-white rounded-xl border border-surface-border p-5 shadow-inner">
              <div className="flex flex-wrap gap-2.5">
                {CLASS_OPTIONS.map((cls) => {
                  const isActive = activeClasses.includes(cls.id);
                  return (
                    <button
                      key={cls.id}
                      onClick={() => toggleClass(cls.id)}
                      className={`px-4 py-2 rounded-lg font-mono text-sm transition-all duration-200 border font-medium focus-visible ${
                        isActive 
                          ? 'bg-primary-500 border-primary-600 text-white shadow-md transform scale-105' 
                          : 'bg-surface-bg border-surface-border text-text-muted hover:border-primary-300 hover:text-primary-700 hover:bg-primary-50'
                      }`}
                      aria-pressed={isActive}
                    >
                      {cls.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Demonstration Area */}
          <div className="p-6 md:p-10 relative bg-surface-bg dot-pattern min-h-[350px] flex items-center justify-center overflow-x-hidden rounded-b-2xl sm:rounded-none">
            {/* Context/Viewport Wrapper for Demo */}
            <div className="relative w-full max-w-[450px]">
              {/* Dashed bounds indicator */}
              <div className="absolute top-0 left-0 w-full h-full pointer-events-none border-[3px] border-dashed border-gray-300 z-0 rounded-xl"></div>
              
              {/* THE COMPONENT */}
              <div className={`relative z-10 bg-white p-5 transition-all duration-500 border-l-4 shadow-md flex ${activeClasses.join(' ')} ${
                isSuccess ? 'border-teal-500' : 'border-red-400'
              }`}>
                {/* Avatar */}
                <div className={`w-16 h-16 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-xl ${isSuccess ? 'bg-teal-100 text-teal-700' : 'bg-primary-100 text-primary-700'}`}>
                  UX
                </div>

                {/* Info */}
                <div className={`text-center md:text-left flex-1 ${isSuccess ? '' : 'ml-4'}`}>
                  <h4 className="font-bold text-text-main text-lg">Alex Developer</h4>
                  <p className="text-sm text-text-muted">Especialista en Frontend y UI</p>
                </div>

                {/* Actions */}
                <div className={`${isSuccess ? '' : 'ml-4'}`}>
                  <button className={`px-5 py-2 text-sm font-bold text-white rounded-lg transition-colors whitespace-nowrap shadow-sm ${isSuccess ? 'bg-teal-600 hover:bg-teal-700' : 'bg-primary-600 hover:bg-primary-700'}`}>
                    Conectar
                  </button>
                </div>
              </div>

              {/* Overflow warning overlay for broken state */}
              {!isSuccess && activeClasses.includes('w-max') && (
                <div className="absolute top-1/2 -right-4 md:-right-10 -translate-y-1/2 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg transform rotate-12 z-20 pointer-events-none flex items-center gap-1.5 animate-pulse">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                  ¡Desbordamiento!
                </div>
              )}
            </div>
          </div>

          {/* Action Bar / Status */}
          <div className="p-6 bg-white border-t border-surface-border flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="font-mono text-sm w-full sm:max-w-md md:max-w-lg min-w-0">
              <span className="text-text-light block mb-2 font-body text-xs uppercase tracking-wider font-semibold">Código CSS resultante:</span>
              <code className="text-primary-700 bg-primary-50 px-3 py-1.5 rounded-lg border border-primary-100 font-semibold shadow-sm block w-full overflow-x-auto whitespace-nowrap">
                className="flex {activeClasses.join(' ')}"
              </code>
            </div>

            <button 
              onClick={resetExercise}
              className="px-5 py-2.5 rounded-lg font-bold text-sm transition-all text-text-muted hover:text-text-main border-2 border-surface-border hover:bg-surface-bg hover:border-surface-border focus-visible flex items-center gap-2"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 2v6h6"></path><path d="M21 12A9 9 0 0 0 6 5.3L3 8"></path><path d="M21 22v-6h-6"></path><path d="M3 12a9 9 0 0 0 15 6.7l3-2.7"></path></svg>
              Reiniciar Reto
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PracticalExercise;
