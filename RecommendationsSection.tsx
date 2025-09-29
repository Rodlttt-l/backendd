
import React from 'react'

const RecommendationsSection: React.FC = () => {
  return (
    <section id="recommendations" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 text-gray-800">
            Recomendaciones para el Uso Responsable
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Mejores prácticas para un desarrollo web ético, sostenible y centrado en el usuario.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Columna izquierda - Buenas prácticas */}
          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-green-600 mb-8 text-center">✅ Buenas Prácticas</h3>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start gap-4">
                <div className="text-3xl">🔒</div>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Seguridad y Privacidad</h4>
                  <p className="text-gray-600">
                    Implementa HTTPS, valida datos de entrada, protege información personal 
                    y cumple con regulaciones como GDPR.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start gap-4">
                <div className="text-3xl">♿</div>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Accesibilidad Web</h4>
                  <p className="text-gray-600">
                    Diseña para todos los usuarios, incluyendo personas con discapacidades. 
                    Usa etiquetas semánticas y contraste adecuado.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start gap-4">
                <div className="text-3xl">⚡</div>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Optimización de Rendimiento</h4>
                  <p className="text-gray-600">
                    Minimiza el tiempo de carga, optimiza imágenes, usa CDN 
                    y implementa técnicas de caching.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start gap-4">
                <div className="text-3xl">📱</div>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Diseño Responsivo</h4>
                  <p className="text-gray-600">
                    Asegura que tu sitio funcione correctamente en todos los dispositivos 
                    y tamaños de pantalla.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Columna derecha - Malas prácticas */}
          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-red-600 mb-8 text-center">❌ Evitar</h3>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-red-500">
              <div className="flex items-start gap-4">
                <div className="text-3xl">🚫</div>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Contenido Engañoso</h4>
                  <p className="text-gray-600">
                    No publiques información falsa, clickbait excesivo 
                    o contenido que pueda confundir a los usuarios.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-red-500">
              <div className="flex items-start gap-4">
                <div className="text-3xl">📊</div>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Abuso de Datos</h4>
                  <p className="text-gray-600">
                    Evita recopilar datos innecesarios, vender información personal 
                    sin consentimiento o usar tracking excesivo.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-red-500">
              <div className="flex items-start gap-4">
                <div className="text-3xl">🐌</div>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Sitios Lentos</h4>
                  <p className="text-gray-600">
                    No sobrecargues con elementos innecesarios, animaciones excesivas 
                    o recursos no optimizados.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-red-500">
              <div className="flex items-start gap-4">
                <div className="text-3xl">🔓</div>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Seguridad Débil</h4>
                  <p className="text-gray-600">
                    No ignores las actualizaciones de seguridad, uses contraseñas débiles 
                    o expongas datos sensibles.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Llamada a la acción */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-6">Comprométete con el Desarrollo Ético</h3>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Como desarrollador web, tienes la responsabilidad de crear experiencias digitales 
            que beneficien a la sociedad y respeten los derechos de los usuarios.
          </p>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="bg-white bg-opacity-20 rounded-xl p-6">
              <div className="text-3xl mb-3">🤝</div>
              <h4 className="font-bold mb-2">Transparencia</h4>
              <p className="text-sm text-blue-100">Sé claro sobre cómo usas los datos</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-xl p-6">
              <div className="text-3xl mb-3">🌍</div>
              <h4 className="font-bold mb-2">Inclusión</h4>
              <p className="text-sm text-blue-100">Diseña para toda la diversidad humana</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-xl p-6">
              <div className="text-3xl mb-3">🔮</div>
              <h4 className="font-bold mb-2">Innovación</h4>
              <p className="text-sm text-blue-100">Usa la tecnología para el bien común</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default RecommendationsSection
