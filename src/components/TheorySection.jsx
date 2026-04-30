import React, { useState } from 'react';
import AccordionItem from './AccordionItem';
import CodeBlock from './CodeBlock';

const mediaQueryCode = `/* Enfoque Mobile First: Empezamos con estilos base */
.container {
  display: flex;
  flex-direction: column;
  padding: 1rem;
}

/* Tablet y superiores */
@media (min-width: 768px) {
  .container {
    flex-direction: row;
    flex-wrap: wrap;
  }
  
  .item {
    width: 50%; /* Layout Shifter pattern */
  }
}

/* Desktop y superiores */
@media (min-width: 1024px) {
  .item {
    width: 33.333%; /* Column Drop pattern */
  }
}`;

const TheorySection = () => {
  const [openId, setOpenId] = useState('history');

  const handleToggle = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-16 md:py-24 relative z-10" aria-labelledby="theory-title">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-12">
          <h2 id="theory-title" className="font-display text-3xl md:text-4xl font-extrabold text-text-main mb-4 flex items-center gap-3">
            <span className="text-primary-500">01.</span> Fundamentos Teóricos
          </h2>
          <p className="text-text-muted font-body text-lg">Explora los conceptos clave que definen la web adaptable moderna.</p>
        </div>

        <div className="flex flex-col gap-4">
          <AccordionItem
            id="history"
            title="Historia y Contexto: El fin de los 960px"
            isOpen={openId === 'history'}
            onClick={() => handleToggle('history')}
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
            }
          >
            <div className="space-y-4">
              <p>
                Antes de 2010, la web se diseñaba para pantallas de escritorio, con contenedores rígidos (típicamente <code>960px</code> de ancho). La llegada de los smartphones cambió las reglas del juego.
              </p>
              <p>
                En su artículo fundacional en <em>A List Apart</em> (2010), <strong>Ethan Marcotte</strong> acuñó el término <em>Responsive Web Design</em>, proponiendo que en lugar de crear sitios web separados para móviles, deberíamos crear un único diseño flexible que se adapte al contexto del usuario.
              </p>
              <div className="p-5 bg-primary-50 text-primary-900 border-l-4 border-primary-500 rounded-r-xl mt-6 text-sm font-medium">
                "El control es una ilusión. Debemos aceptar la fluidez inherente de la web." <br/><span className="text-primary-600 mt-1 block">— Ethan Marcotte</span>
              </div>
            </div>
          </AccordionItem>

          <AccordionItem
            id="pillars"
            title="Los 3 Pilares Originales"
            isOpen={openId === 'pillars'}
            onClick={() => handleToggle('pillars')}
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                <path d="M2 17l10 5 10-5M2 12l10 5 10-5"></path>
              </svg>
            }
          >
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold text-sm">1</div>
                <div>
                  <h4 className="text-text-main font-bold mb-1">Grillas Fluidas (Fluid Grids)</h4>
                  <p className="text-sm text-text-muted">Abandono de los píxeles fijos en favor de porcentajes relativos para los contenedores estructurales. La fórmula: <code>target / context = result</code>.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold text-sm">2</div>
                <div>
                  <h4 className="text-text-main font-bold mb-1">Imágenes Flexibles</h4>
                  <p className="text-sm text-text-muted">Uso de <code>max-width: 100%</code> para asegurar que los medios nunca desborden sus contenedores padre.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold text-sm">3</div>
                <div>
                  <h4 className="text-text-main font-bold mb-1">Media Queries</h4>
                  <p className="text-sm text-text-muted">La capacidad de CSS para aplicar diferentes reglas de estilo basándose en las características del dispositivo (principalmente el ancho de la ventana).</p>
                </div>
              </li>
            </ul>
          </AccordionItem>

          <AccordionItem
            id="fundamentals"
            title="Fundamentos Técnicos y Mobile-First"
            isOpen={openId === 'fundamentals'}
            onClick={() => handleToggle('fundamentals')}
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"></path>
              </svg>
            }
          >
            <div className="space-y-4">
              <p>
                Para que un diseño responsive funcione, es <strong>vital</strong> incluir la etiqueta meta viewport en el HTML:
              </p>
              <div className="bg-surface-bg border border-surface-border rounded-xl p-4 font-mono text-xs text-text-muted overflow-x-auto shadow-inner">
                &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
              </div>
              
              <h4 className="text-text-main font-bold mt-8 mb-3">Unidades: Relativas vs Absolutas</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="bg-white p-5 rounded-xl border border-red-100 shadow-sm">
                  <span className="text-red-500 flex items-center gap-2 font-bold block mb-2">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    Evitar Absolutas (px)
                  </span>
                  <p className="text-text-muted">No escalan con las preferencias del usuario. Útiles sólo para bordes finos o sombras.</p>
                </div>
                <div className="bg-white p-5 rounded-xl border border-teal-100 shadow-sm">
                  <span className="text-teal-600 flex items-center gap-2 font-bold block mb-2">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    Usar Relativas (rem, %, vh)
                  </span>
                  <p className="text-text-muted">Se adaptan al tamaño base y al contenedor. <code>rem</code> es el estándar actual para tipografía y espaciado.</p>
                </div>
              </div>

              <h4 className="text-text-main font-bold mt-8 mb-2">El enfoque Mobile-First</h4>
              <p className="text-sm">
                Escribir primero los estilos para pantallas pequeñas (fuera de cualquier media query) y usar <code>min-width</code> para ir añadiendo complejidad a medida que hay más espacio. Esto mejora el rendimiento móvil.
              </p>
            </div>
          </AccordionItem>

          <AccordionItem
            id="modern"
            title="Herramientas Modernas y Patrones"
            isOpen={openId === 'modern'}
            onClick={() => handleToggle('modern')}
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="3" y1="9" x2="21" y2="9"></line>
                <line x1="9" y1="21" x2="9" y2="9"></line>
              </svg>
            }
          >
            <div className="space-y-4 text-sm">
              <p>
                Hoy en día, las Media Queries se combinan con potentes sistemas de layout como <strong>CSS Flexbox</strong> (unidimensional) y <strong>CSS Grid</strong> (bidimensional), manejando el 80% del trabajo responsivo de forma nativa e intrínseca.
              </p>
              <p>
                Patrones comunes como el <em>"Layout Shifter"</em> o el <em>"Column Drop"</em> se implementan elegantemente con estas herramientas, reduciendo enormemente la cantidad de CSS necesario.
              </p>
              
              <CodeBlock code={mediaQueryCode} />
              
              <div className="flex items-start gap-3 mt-6 p-5 bg-teal-50 border border-teal-100 rounded-xl">
                <svg className="flex-shrink-0 text-teal-600 mt-0.5" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="16" x2="12" y2="12"></line>
                  <line x1="12" y1="8" x2="12.01" y2="8"></line>
                </svg>
                <p className="text-sm text-teal-900 leading-relaxed">
                  <strong>Tip con Tailwind CSS:</strong> Tailwind implementa Mobile-First por defecto. Las clases sin prefijo aplican a móvil, mientras que prefijos como <code>md:flex-row</code> aplican a partir de 768px.
                </p>
              </div>
            </div>
          </AccordionItem>
        </div>
      </div>
    </section>
  );
};

export default TheorySection;
