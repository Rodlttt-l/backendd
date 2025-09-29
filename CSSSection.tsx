
import React from 'react'

interface CSSSectionProps {
  onBack: () => void
}

const CSSSection: React.FC<CSSSectionProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-300"
            >
              ← Volver al inicio
            </button>
            <h1 className="text-3xl font-bold text-gray-800">CSS y Estilos</h1>
            <div></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">
            <h2 className="text-5xl font-bold mb-6 text-green-600">
              CSS: El Arte del Diseño Web
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              CSS (Cascading Style Sheets) es el lenguaje que da vida visual a las páginas web. 
              Controla el diseño, los colores, las fuentes y la presentación de todos los elementos HTML.
            </p>
          </div>
        </section>

        {/* Conceptos Básicos */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Fundamentos de CSS
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-green-50 p-6 rounded-2xl">
                <h4 className="text-2xl font-bold mb-4 text-green-600">
                  🎨 Selectores
                </h4>
                <p className="text-gray-700 mb-4">
                  Los selectores definen qué elementos HTML serán estilizados.
                </p>
                <div className="bg-gray-800 text-green-400 p-4 rounded-lg font-mono text-sm">
                  {`/* Selector de elemento */
h1 { color: blue; }

/* Selector de clase */
.mi-clase { font-size: 18px; }

/* Selector de ID */
#mi-id { background: red; }

/* Selector descendiente */
.contenedor p { margin: 10px; }`}
                </div>
              </div>

              <div className="bg-blue-50 p-6 rounded-2xl">
                <h4 className="text-2xl font-bold mb-4 text-blue-600">
                  📐 Propiedades
                </h4>
                <p className="text-gray-700 mb-4">
                  Las propiedades controlan la apariencia visual de los elementos.
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li><code className="bg-gray-200 px-2 py-1 rounded">color</code> - Color del texto</li>
                  <li><code className="bg-gray-200 px-2 py-1 rounded">background</code> - Fondo</li>
                  <li><code className="bg-gray-200 px-2 py-1 rounded">font-size</code> - Tamaño de fuente</li>
                  <li><code className="bg-gray-200 px-2 py-1 rounded">margin</code> - Margen exterior</li>
                  <li><code className="bg-gray-200 px-2 py-1 rounded">padding</code> - Relleno interior</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Box Model */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Modelo de Caja (Box Model)
            </h3>
            
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <p className="text-gray-700 mb-6 text-lg">
                  Cada elemento HTML es una "caja" rectangular compuesta por cuatro áreas:
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg">
                    <div className="w-4 h-4 bg-blue-500 rounded"></div>
                    <div>
                      <h4 className="font-bold text-blue-700">Content (Contenido)</h4>
                      <p className="text-gray-600">El área donde aparece el texto e imágenes</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg">
                    <div className="w-4 h-4 bg-green-500 rounded"></div>
                    <div>
                      <h4 className="font-bold text-green-700">Padding (Relleno)</h4>
                      <p className="text-gray-600">Espacio entre el contenido y el borde</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 p-4 bg-yellow-50 rounded-lg">
                    <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                    <div>
                      <h4 className="font-bold text-yellow-700">Border (Borde)</h4>
                      <p className="text-gray-600">Línea que rodea el padding y contenido</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 p-4 bg-red-50 rounded-lg">
                    <div className="w-4 h-4 bg-red-500 rounded"></div>
                    <div>
                      <h4 className="font-bold text-red-700">Margin (Margen)</h4>
                      <p className="text-gray-600">Espacio exterior que separa de otros elementos</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-center">
                <div className="relative">
                  {/* Margin */}
                  <div className="w-80 h-60 bg-red-200 rounded-lg flex items-center justify-center relative">
                    <span className="absolute top-2 left-2 text-red-700 font-bold text-sm">Margin</span>
                    
                    {/* Border */}
                    <div className="w-64 h-44 bg-yellow-200 rounded-lg flex items-center justify-center relative border-4 border-yellow-500">
                      <span className="absolute top-1 left-1 text-yellow-700 font-bold text-sm">Border</span>
                      
                      {/* Padding */}
                      <div className="w-48 h-28 bg-green-200 rounded-lg flex items-center justify-center relative">
                        <span className="absolute top-1 left-1 text-green-700 font-bold text-sm">Padding</span>
                        
                        {/* Content */}
                        <div className="w-32 h-16 bg-blue-200 rounded-lg flex items-center justify-center">
                          <span className="text-blue-700 font-bold text-sm">Content</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Flexbox y Grid */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Sistemas de Layout Modernos
            </h3>
            
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl">
                <h4 className="text-2xl font-bold mb-4 text-purple-600">
                  🔄 Flexbox
                </h4>
                <p className="text-gray-700 mb-4">
                  Sistema unidimensional para organizar elementos en filas o columnas.
                </p>
                <div className="bg-gray-800 text-green-400 p-4 rounded-lg font-mono text-sm mb-4">
                  {`.contenedor {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
}`}
                </div>
                <ul className="space-y-2 text-gray-700">
                  <li>• Ideal para componentes y layouts pequeños</li>
                  <li>• Excelente para centrar contenido</li>
                  <li>• Distribución automática del espacio</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-6 rounded-2xl">
                <h4 className="text-2xl font-bold mb-4 text-indigo-600">
                  🎯 CSS Grid
                </h4>
                <p className="text-gray-700 mb-4">
                  Sistema bidimensional para crear layouts complejos con filas y columnas.
                </p>
                <div className="bg-gray-800 text-green-400 p-4 rounded-lg font-mono text-sm mb-4">
                  {`.grid-contenedor {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  grid-gap: 20px;
}`}
                </div>
                <ul className="space-y-2 text-gray-700">
                  <li>• Perfecto para layouts de página completa</li>
                  <li>• Control preciso de posicionamiento</li>
                  <li>• Layouts responsivos avanzados</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Diseño Responsivo */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Diseño Responsivo
            </h3>
            
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-6 rounded-2xl">
                <h4 className="text-xl font-bold mb-4 text-pink-600">
                  📱 Mobile First
                </h4>
                <p className="text-gray-700 mb-4">
                  Diseña primero para dispositivos móviles, luego escala hacia arriba.
                </p>
                <div className="bg-gray-800 text-green-400 p-3 rounded-lg font-mono text-xs">
                  {`/* Móvil primero */
.elemento {
  width: 100%;
}

/* Tablet y arriba */
@media (min-width: 768px) {
  .elemento {
    width: 50%;
  }
}`}
                </div>
              </div>

              <div className="bg-gradient-to-br from-teal-50 to-teal-100 p-6 rounded-2xl">
                <h4 className="text-xl font-bold mb-4 text-teal-600">
                  📐 Media Queries
                </h4>
                <p className="text-gray-700 mb-4">
                  Aplica estilos específicos según el tamaño de pantalla.
                </p>
                <div className="space-y-2 text-sm text-gray-700">
                  <div><code className="bg-gray-200 px-2 py-1 rounded">max-width: 767px</code> - Móvil</div>
                  <div><code className="bg-gray-200 px-2 py-1 rounded">768px - 1023px</code> - Tablet</div>
                  <div><code className="bg-gray-200 px-2 py-1 rounded">min-width: 1024px</code> - Desktop</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-2xl">
                <h4 className="text-xl font-bold mb-4 text-orange-600">
                  🔧 Unidades Flexibles
                </h4>
                <p className="text-gray-700 mb-4">
                  Usa unidades que se adapten al contexto.
                </p>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li><code className="bg-gray-200 px-2 py-1 rounded">%</code> - Relativo al padre</li>
                  <li><code className="bg-gray-200 px-2 py-1 rounded">em</code> - Relativo a la fuente</li>
                  <li><code className="bg-gray-200 px-2 py-1 rounded">rem</code> - Relativo a la raíz</li>
                  <li><code className="bg-gray-200 px-2 py-1 rounded">vw/vh</code> - Relativo al viewport</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Buenas Prácticas */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Mejores Prácticas en CSS
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-green-50 rounded-lg">
                  <span className="text-2xl">✅</span>
                  <div>
                    <h4 className="font-bold text-green-700">Organización del código</h4>
                    <p className="text-gray-700">Usa comentarios, agrupa estilos relacionados y mantén consistencia</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-green-50 rounded-lg">
                  <span className="text-2xl">✅</span>
                  <div>
                    <h4 className="font-bold text-green-700">Nomenclatura clara</h4>
                    <p className="text-gray-700">Usa nombres descriptivos para clases e IDs (BEM, OOCSS)</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-green-50 rounded-lg">
                  <span className="text-2xl">✅</span>
                  <div>
                    <h4 className="font-bold text-green-700">Optimización de rendimiento</h4>
                    <p className="text-gray-700">Minimiza CSS, usa selectores eficientes y evita redundancia</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-red-50 rounded-lg">
                  <span className="text-2xl">❌</span>
                  <div>
                    <h4 className="font-bold text-red-700">Estilos inline excesivos</h4>
                    <p className="text-gray-700">Evita style="" en HTML, usa clases CSS externas</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-red-50 rounded-lg">
                  <span className="text-2xl">❌</span>
                  <div>
                    <h4 className="font-bold text-red-700">Selectores muy específicos</h4>
                    <p className="text-gray-700">Evita selectores demasiado largos o complejos</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-red-50 rounded-lg">
                  <span className="text-2xl">❌</span>
                  <div>
                    <h4 className="font-bold text-red-700">Uso excesivo de !important</h4>
                    <p className="text-gray-700">Úsalo solo cuando sea absolutamente necesario</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default CSSSection

