import React, { useState } from 'react';

const highlightCSS = (code) => {
  let highlighted = code
    .replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="token-comment">$1</span>')
    .replace(/(@media|@supports|@keyframes)/g, '<span class="token-at">$1</span>')
    .replace(/(^|}|{|\s)([a-zA-Z0-9_\-\.#:]+)(?=\s*\{)/g, '$1<span class="token-selector">$2</span>')
    .replace(/([a-zA-Z\-]+)(?=\s*:)/g, '<span class="token-prop">$1</span>')
    .replace(/:\s*([^;]+);/g, ': <span class="token-value">$1</span><span class="token-punc">;</span>')
    .replace(/(\d+)(px|rem|em|vh|vw|%)/g, '<span class="token-number">$1</span><span class="token-unit">$2</span>')
    .replace(/([{}])/g, '<span class="token-punc">$1</span>');
    
  return { __html: highlighted };
};

const CodeBlock = ({ code, language = 'css' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group rounded-2xl overflow-hidden border border-surface-border my-6 bg-white shadow-sm">
      <div className="flex items-center justify-between px-5 py-3 bg-surface-bg border-b border-surface-border text-xs font-mono">
        <div className="flex items-center gap-2 text-text-muted">
          <span className="w-3 h-3 rounded-full bg-[#ef4444] border border-[#dc2626]"></span>
          <span className="w-3 h-3 rounded-full bg-[#f59e0b] border border-[#d97706]"></span>
          <span className="w-3 h-3 rounded-full bg-[#10b981] border border-[#059669]"></span>
          <span className="ml-3 font-semibold uppercase tracking-wider text-text-light">{language}</span>
        </div>
        <button 
          onClick={handleCopy}
          aria-label="Copiar código"
          className="text-text-light hover:text-primary-600 bg-white border border-surface-border hover:border-primary-300 transition-all focus-visible flex items-center gap-1 px-3 py-1.5 rounded-lg shadow-sm"
        >
          {copied ? (
            <span className="text-primary-600 font-semibold text-xs flex items-center gap-1">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              Copiado
            </span>
          ) : (
            <span className="flex items-center gap-1.5 font-medium">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
              Copiar
            </span>
          )}
        </button>
      </div>
      <pre className="code-block m-0">
        <code dangerouslySetInnerHTML={highlightCSS(code)} />
      </pre>
    </div>
  );
};

export default CodeBlock;
