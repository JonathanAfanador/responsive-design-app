import React from 'react';
import Header from './components/Header';
import TheorySection from './components/TheorySection';
import LiveSandbox from './components/LiveSandbox';
import PracticalExercise from './components/PracticalExercise';

function App() {
  return (
    <div className="min-h-screen bg-surface-bg selection:bg-primary-100 selection:text-primary-900 font-body relative text-text-main overflow-x-hidden">
      {/* Skip to main content link for accessibility */}
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>

      {/* Decorative background blurs - Soft and friendly */}
      <div className="fixed top-0 left-0 w-[600px] h-[600px] bg-primary-50 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 -translate-y-1/2"></div>
      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-teal-50 rounded-full blur-[80px] pointer-events-none translate-x-1/3 translate-y-1/3"></div>

      <Header />
      
      <main id="main-content">
        <TheorySection />
        <LiveSandbox />
        <PracticalExercise />
      </main>

      <footer className="py-12 border-t border-surface-border bg-white relative z-10 text-center">
        <p className="text-text-muted text-sm font-mono flex items-center justify-center gap-2">
          <span className="text-primary-500 font-semibold">const</span> responsive = true; 
          <span className="hidden sm:inline text-surface-border">|</span>
          <br className="sm:hidden" />
          <span className="text-text-light">Creado con React & Tailwind</span>
        </p>
      </footer>
    </div>
  );
}

export default App;
