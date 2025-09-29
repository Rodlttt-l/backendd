
import React from 'react'

interface HTMLSectionProps {
  onBack: () => void
}

const HTMLSection: React.FC<HTMLSectionProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-100">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors duration-300"
            >
              ← Volver al inicio
            </button>
            <h1 className="text-3xl font-bold text-gray-800">HTML Básico</h1>
            <div></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">
            <h2 className="text-5xl font-bold mb-6 text-orange-600">
              HTML: El Lenguaje de la Web
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              HTML (HyperText Markup Language) es el lenguaje de marcado estándar para crear páginas web. 
              Define la estructura y el contenido de las páginas mediante elementos y etiquetas.
            </p>
          </div>
        </section>

        {/* Conceptos Básicos */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Conceptos Fundamentales
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-orange-50 p-6 rounded-2xl">
                <h4 className="text-2xl font-bold mb-4 text-orange-600">
                  🏗️ Estructura
                </h4>
                <p className="text-gray-700 mb-4">
                  HTML organiza el contenido en una estructura jerárquica usando elementos anidados.
                </p>
                <div className="bg-gray-800 text-green-400 p-4 rounded-lg font-mono text-sm">
                  {`<!DOCTYPE html>
<html>
  <head>
    <title>Mi Página</title>
  </head>
  <body>
    <h1>Título Principal</h1>
    <p>Párrafo de texto</p>
  </body>
</html>`}
                </div>
              </div>

              <div className="bg-red-50 p-6 rounded-2xl">
                <h4 className="text-2xl font-bold mb-4 text-red-600">
                  🏷️ Etiquetas
                </h4>
                <p className="text-gray-700 mb-4">
                  Las etiquetas definen diferentes tipos de contenido y su propósito.
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li><code className="bg-gray-200 px-2 py-1 rounded">&lt;h1&gt;</code> - Encabezados</li>
                  <li><code className="bg-gray-200 px-2 py-1 rounded">&lt;p&gt;</code> - Párrafos</li>
                  <li><code className="bg-gray-200 px-2 py-1 rounded">&lt;a&gt;</code> - Enlaces</li>
                  <li><code className="bg-gray-200 px-2 py-1 rounded">&lt;img&gt;</code> - Imágenes</li>
                  <li><code className="bg-gray-200 px-2 py-1 rounded">&lt;div&gt;</code> - Contenedores</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Semántica Web */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Semántica Web
            </h3>
            
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl">
                <h4 className="text-xl font-bold mb-4 text-blue-600">
                  📄 Elementos Estructurales
                </h4>
                <ul className="space-y-2 text-gray-700">
                  <li><code>&lt;header&gt;</code> - Encabezado</li>
                  <li><code>&lt;nav&gt;</code> - Navegación</li>
                  <li><code>&lt;main&gt;</code> - Contenido principal</li>
                  <li><code>&lt;section&gt;</code> - Secciones</li>
                  <li><code>&lt;article&gt;</code> - Artículos</li>
                  <li><code>&lt;footer&gt;</code> - Pie de página</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
                <h4 className="text-xl font-bold mb-4 text-green-600">
                  📝 Elementos de Contenido
                </h4>
                <ul className="space-y-2 text-gray-700">
                  <li><code>&lt;h1-h6&gt;</code> - Títulos</li>
                  <li><code>&lt;p&gt;</code> - Párrafos</li>
                  <li><code>&lt;ul&gt;, &lt;ol&gt;</code> - Listas</li>
                  <li><code>&lt;blockquote&gt;</code> - Citas</li>
                  <li><code>&lt;figure&gt;</code> - Figuras</li>
                  <li><code>&lt;table&gt;</code> - Tablas</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl">
                <h4 className="text-xl font-bold mb-4 text-purple-600">
                  🎯 Elementos Interactivos
                </h4>
                <ul className="space-y-2 text-gray-700">
                  <li><code>&lt;a&gt;</code> - Enlaces</li>
                  <li><code>&lt;button&gt;</code> - Botones</li>
                  <li><code>&lt;form&gt;</code> - Formularios</li>
                  <li><code>&lt;input&gt;</code> - Campos de entrada</li>
                  <li><code>&lt;select&gt;</code> - Listas desplegables</li>
                  <li><code>&lt;textarea&gt;</code> - Áreas de texto</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Ejemplo Práctico */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Ejemplo Práctico
            </h3>
            
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <h4 className="text-xl font-bold mb-4 text-gray-800">Código HTML:</h4>
                <div className="bg-gray-900 text-green-400 p-6 rounded-lg font-mono text-sm overflow-x-auto">
                  {`<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mi Primera Página</title>
</head>
<body>
    <header>
        <h1>Bienvenido a mi sitio</h1>
        <nav>
            <ul>
                <li><a href="#inicio">Inicio</a></li>
                <li><a href="#sobre-mi">Sobre mí</a></li>
                <li><a href="#contacto">Contacto</a></li>
            </ul>
        </nav>
    </header>
    
    <main>
        <section id="inicio">
            <h2>Página de Inicio</h2>
            <p>Este es mi primer sitio web.</p>
            <img src="imagen.jpg" alt="Mi foto">
        </section>
        
        <section id="sobre-mi">
            <h2>Sobre Mí</h2>
            <p>Soy un desarrollador web principiante.</p>
        </section>
    </main>
    
    <footer>
        <p>&copy; 2024 Mi Sitio Web</p>
    </footer>
</body>
</html>`}
                </div>
              </div>

              <div>
                <h4 className="text-xl font-bold mb-4 text-gray-800">Resultado Visual:</h4>
                <div className="bg-gray-50 border-2 border-gray-200 p-6 rounded-lg">
                  <div className="bg-blue-100 p-4 mb-4 rounded">
                    <h1 className="text-2xl font-bold mb-2">Bienvenido a mi sitio</h1>
                    <nav className="flex gap-4">
                      <a href="#" className="text-blue-600 hover:underline">Inicio</a>
                      <a href="#" className="text-blue-600 hover:underline">Sobre mí</a>
                      <a href="#" className="text-blue-600 hover:underline">Contacto</a>
                    </nav>
                  </div>
                  
                  <div className="mb-4">
                    <h2 className="text-xl font-bold mb-2">Página de Inicio</h2>
                    <p className="mb-2">Este es mi primer sitio web.</p>
                    <div className="w-32 h-24 bg-gray-300 rounded flex items-center justify-center text-gray-600">
                      [Imagen]
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h2 className="text-xl font-bold mb-2">Sobre Mí</h2>
                    <p>Soy un desarrollador web principiante.</p>
                  </div>
                  
                  <div className="bg-gray-200 p-2 rounded text-center text-sm">
                    © 2024 Mi Sitio Web
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Buenas Prácticas */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Buenas Prácticas
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-green-50 rounded-lg">
                  <span className="text-2xl">✅</span>
                  <div>
                    <h4 className="font-bold text-green-700">Usar elementos semánticos</h4>
                    <p className="text-gray-700">Utiliza etiquetas que describan el propósito del contenido</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-green-50 rounded-lg">
                  <span className="text-2xl">✅</span>
                  <div>
                    <h4 className="font-bold text-green-700">Estructura jerárquica</h4>
                    <p className="text-gray-700">Organiza los títulos de H1 a H6 en orden lógico</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-green-50 rounded-lg">
                  <span className="text-2xl">✅</span>
                  <div>
                    <h4 className="font-bold text-green-700">Atributos alt en imágenes</h4>
                    <p className="text-gray-700">Siempre incluye texto alternativo descriptivo</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-red-50 rounded-lg">
                  <span className="text-2xl">❌</span>
                  <div>
                    <h4 className="font-bold text-red-700">Evitar div para todo</h4>
                    <p className="text-gray-700">No uses div cuando existe un elemento semántico apropiado</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-red-50 rounded-lg">
                  <span className="text-2xl">❌</span>
                  <div>
                    <h4 className="font-bold text-red-700">Saltar niveles de títulos</h4>
                    <p className="text-gray-700">No pases de H1 a H3 sin usar H2</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-red-50 rounded-lg">
                  <span className="text-2xl">❌</span>
                  <div>
                    <h4 className="font-bold text-red-700">HTML inline desorganizado</h4>
                    <p className="text-gray-700">Mantén el código limpio y bien indentado</p>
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

export default HTMLSection
