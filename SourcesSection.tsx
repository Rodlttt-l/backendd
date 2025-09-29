
import React from 'react'

const SourcesSection: React.FC = () => {
  return (
    <section id="sources" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 text-gray-800">
            Fuentes y Recursos Adicionales
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Continúa tu aprendizaje con estos recursos confiables y actualizados sobre desarrollo web y tecnologías digitales.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Recursos de Aprendizaje */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-8 rounded-3xl shadow-lg">
            <h3 className="text-2xl font-bold mb-8 text-indigo-800 text-center">
              📚 Recursos de Aprendizaje
            </h3>
            
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <h4 className="text-lg font-bold text-gray-800 mb-2">MDN Web Docs</h4>
                <p className="text-gray-600 mb-3">
                  Documentación completa y confiable sobre tecnologías web estándar.
                </p>
                <a 
                  href="https://developer.mozilla.org" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  developer.mozilla.org →
                </a>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <h4 className="text-lg font-bold text-gray-800 mb-2">W3Schools</h4>
                <p className="text-gray-600 mb-3">
                  Tutoriales interactivos y ejemplos prácticos de programación web.
                </p>
                <a 
                  href="https://www.w3schools.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  w3schools.com →
                </a>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <h4 className="text-lg font-bold text-gray-800 mb-2">FreeCodeCamp</h4>
                <p className="text-gray-600 mb-3">
                  Cursos gratuitos completos de desarrollo web con certificaciones.
                </p>
                <a 
                  href="https://www.freecodecamp.org" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  freecodecamp.org →
                </a>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <h4 className="text-lg font-bold text-gray-800 mb-2">Codecademy</h4>
                <p className="text-gray-600 mb-3">
                  Plataforma interactiva para aprender programación paso a paso.
                </p>
                <a 
                  href="https://www.codecademy.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  codecademy.com →
                </a>
              </div>
            </div>
          </div>

          {/* Herramientas y Comunidades */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-8 rounded-3xl shadow-lg">
            <h3 className="text-2xl font-bold mb-8 text-emerald-800 text-center">
              🛠️ Herramientas y Comunidades
            </h3>
            
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <h4 className="text-lg font-bold text-gray-800 mb-2">GitHub</h4>
                <p className="text-gray-600 mb-3">
                  Plataforma para control de versiones y colaboración en proyectos.
                </p>
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-green-600 hover:text-green-800 font-medium"
                >
                  github.com →
                </a>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <h4 className="text-lg font-bold text-gray-800 mb-2">Stack Overflow</h4>
                <p className="text-gray-600 mb-3">
                  Comunidad de desarrolladores para resolver dudas y problemas.
                </p>
                <a 
                  href="https://stackoverflow.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-green-600 hover:text-green-800 font-medium"
                >
                  stackoverflow.com →
                </a>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <h4 className="text-lg font-bold text-gray-800 mb-2">CodePen</h4>
                <p className="text-gray-600 mb-3">
                  Editor en línea para experimentar con HTML, CSS y JavaScript.
                </p>
                <a 
                  href="https://codepen.io" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-green-600 hover:text-green-800 font-medium"
                >
                  codepen.io →
                </a>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <h4 className="text-lg font-bold text-gray-800 mb-2">Can I Use</h4>
                <p className="text-gray-600 mb-3">
                  Compatibilidad de características web en diferentes navegadores.
                </p>
                <a 
                  href="https://caniuse.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-green-600 hover:text-green-800 font-medium"
                >
                  caniuse.com →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Sección de estándares y mejores prácticas */}
        <div className="mt-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-8 text-center">Estándares y Mejores Prácticas</h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🌐</div>
              <h4 className="text-xl font-bold mb-3">W3C Standards</h4>
              <p className="text-purple-100 mb-4">
                Estándares web oficiales del World Wide Web Consortium.
              </p>
              <a 
                href="https://www.w3.org" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-purple-200 font-medium underline"
              >
                w3.org
              </a>
            </div>

            <div className="text-center">
              <div className="text-4xl mb-4">♿</div>
              <h4 className="text-xl font-bold mb-3">Web Accessibility</h4>
              <p className="text-purple-100 mb-4">
                Guías para hacer la web accesible para todos los usuarios.
              </p>
              <a 
                href="https://www.w3.org/WAI/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-purple-200 font-medium underline"
              >
                Web Accessibility Initiative
              </a>
            </div>

            <div className="text-center">
              <div className="text-4xl mb-4">🔒</div>
              <h4 className="text-xl font-bold mb-3">Security Guidelines</h4>
              <p className="text-purple-100 mb-4">
                Mejores prácticas de seguridad para aplicaciones web.
              </p>
              <a 
                href="https://owasp.org" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-purple-200 font-medium underline"
              >
                OWASP Foundation
              </a>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 bg-gray-100 p-8 rounded-2xl">
          <p className="text-gray-600 text-center text-sm leading-relaxed">
            <strong>Nota:</strong> Los enlaces externos proporcionados son para fines educativos. 
            Siempre verifica la información y mantente actualizado con las últimas versiones y mejores prácticas. 
            El contenido de sitios externos puede cambiar sin previo aviso.
          </p>
        </div>
      </div>
    </section>
  )
}

export default SourcesSection
