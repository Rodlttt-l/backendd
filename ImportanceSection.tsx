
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

import React from 'react'

const Header: React.FC = () => {
  return (
    <header className="relative min-h-screen bg-gradient-to-br from-indigo-900 via-blue-900 to-purple-900 flex items-center justify-center overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full opacity-10 animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-48 h-48 bg-purple-500 rounded-full opacity-15 animate-bounce"></div>
        <div className="absolute bottom-1/4 left-1/3 w-32 h-32 bg-indigo-500 rounded-full opacity-20 animate-pulse"></div>
      </div>

      {/* Contenido principal */}
      <div className="relative z-10 text-center max-w-6xl mx-auto px-6">
        <div className="animate-fade-in-up">
          {/* Título principal */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Uso Responsable
            </span>
            <br />
            <span className="text-white">de la Información Electrónica</span>
          </h1>

          {/* Subtítulo */}
          <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed max-w-4xl mx-auto">
            Explora el fascinante mundo del desarrollo web frontend y backend. 
            Aprende las tecnologías fundamentales que impulsan la web moderna.
          </p>

          {/* Tarjetas de características */}

import React from 'react'

interface CarouselProps {
  onNavigate: (section: 'html' | 'css' | 'javascript' | 'frameworks' | 'backend') => void
}

const Carousel: React.FC<CarouselProps> = ({ onNavigate }) => {
  const carouselItems = [
    {
      title: "HTML Básico",
      image: "https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=600",
      description: "Estructura y semántica web",
      section: 'html' as const,
      buttonText: "Explorar"
    },
    {
      title: "CSS y Estilos",
      image: "https://images.pexels.com/photos/6424586/pexels-photo-6424586.jpeg?auto=compress&cs=tinysrgb&w=600",
      description: "Diseño y presentación visual",
      section: 'css' as const,
      buttonText: "Explorar"
    },
    {
      title: "JavaScript",
      image: "https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=600",
      description: "Interactividad y lógica",
      section: 'javascript' as const,
      buttonText: "Explorar"
    },
    {
      title: "Frameworks",
      image: "https://images.pexels.com/photos/11035540/pexels-photo-11035540.jpeg?auto=compress&cs=tinysrgb&w=600",
      description: "React, Vue, Angular",
      section: 'frameworks' as const,
      buttonText: "Explorar"
    },
    {
      title: "Backend",
      image: "https://images.pexels.com/photos/11035364/pexels-photo-11035364.jpeg?auto=compress&cs=tinysrgb&w=600",
      description: "Servidores y bases de datos",
      section: 'backend' as const,
      buttonText: "Explorar"
    }
  ]

  const duplicatedItems = [...carouselItems, ...carouselItems]

  const handleItemClick = (section: 'html' | 'css' | 'javascript' | 'frameworks' | 'backend') => {
    onNavigate(section)

import React from 'react'

const ImportanceSection: React.FC = () => {
  return (
    <section id="importance" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 text-gray-800">
            ¿Por qué es importante el desarrollo web?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            El desarrollo web es fundamental en la era digital actual, transformando la manera en que interactuamos con la información y los servicios.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="text-5xl mb-6 text-center">🌐</div>
            <h3 className="text-2xl font-bold mb-4 text-blue-800 text-center">Conectividad Global</h3>
            <p className="text-gray-700 leading-relaxed">
              Permite la comunicación instantánea y el acceso a información desde cualquier lugar del mundo, 
              conectando personas, empresas y culturas.
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="text-5xl mb-6 text-center">💼</div>
            <h3 className="text-2xl font-bold mb-4 text-green-800 text-center">Oportunidades Laborales</h3>
            <p className="text-gray-700 leading-relaxed">
              El desarrollo web ofrece múltiples carreras profesionales en constante crecimiento, 
              desde desarrollador frontend hasta arquitecto de software.
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="text-5xl mb-6 text-center">🚀</div>
            <h3 className="text-2xl font-bold mb-4 text-purple-800 text-center">Innovación Tecnológica</h3>
            <p className="text-gray-700 leading-relaxed">
              Impulsa la innovación en áreas como inteligencia artificial, realidad virtual 
              y el Internet de las Cosas (IoT).
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-6">Impacto en la Sociedad</h3>
          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div>
              <h4 className="text-xl font-semibold mb-4">🎓 Educación Digital</h4>
              <p className="text-indigo-100 mb-6">
                Facilita el acceso a la educación a través de plataformas de aprendizaje en línea, 
                cursos masivos abiertos (MOOCs) y recursos educativos digitales.
              </p>
              
              <h4 className="text-xl font-semibold mb-4">🏥 Salud y Medicina</h4>
              <p className="text-indigo-100">
                Mejora la atención médica mediante telemedicina, registros electrónicos 
                y sistemas de gestión hospitalaria.
              </p>
            </div>
            
            <div>
              <h4 className="text-xl font-semibold mb-4">💰 Comercio Electrónico</h4>
              <p className="text-indigo-100 mb-6">
                Revoluciona las transacciones comerciales, permitiendo compras en línea, 
                pagos digitales y nuevos modelos de negocio.
              </p>
              
              <h4 className="text-xl font-semibold mb-4">🌱 Sostenibilidad</h4>
              <p className="text-indigo-100">
                Contribuye a la sostenibilidad reduciendo el uso de papel, 
                optimizando recursos y facilitando el trabajo remoto.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ImportanceSection
