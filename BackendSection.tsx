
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

import React from 'react'

interface BackendSectionProps {
  onBack: () => void
}

const BackendSection: React.FC<BackendSectionProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-300"
            >
              ← Volver al inicio
            </button>
            <h1 className="text-3xl font-bold text-gray-800">Backend y Servidores</h1>
            <div></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">
            <h2 className="text-5xl font-bold mb-6 text-gray-700">
              Backend: El Motor Invisible
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              El backend es la parte del servidor que maneja la lógica de negocio, 
              bases de datos, autenticación y APIs. Es el cerebro que procesa y gestiona toda la información.
            </p>
          </div>
        </section>

        {/* Componentes del Backend */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Componentes del Backend
            </h3>
            
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-2xl">
                  <h4 className="text-2xl font-bold mb-4 text-blue-600">
                    🖥️ Servidor Web
                  </h4>
                  <p className="text-gray-700 mb-4">
                    Software que maneja las peticiones HTTP y sirve contenido a los clientes.
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li>• <strong>Apache:</strong> Servidor web tradicional y confiable</li>
                    <li>• <strong>Nginx:</strong> Alto rendimiento y proxy reverso</li>
                    <li>• <strong>Node.js:</strong> Servidor JavaScript asíncrono</li>
                    <li>• <strong>Express.js:</strong> Framework web para Node.js</li>
                  </ul>
                </div>

                <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl">
                  <h4 className="text-2xl font-bold mb-4 text-green-600">
                    🗃️ Base de Datos
                  </h4>
                  <p className="text-gray-700 mb-4">
                    Sistema para almacenar, organizar y recuperar información de manera eficiente.
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h5 className="font-bold text-green-700 mb-2">SQL (Relacionales)</h5>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• MySQL</li>
                        <li>• PostgreSQL</li>
                        <li>• SQLite</li>
                        <li>• SQL Server</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-bold text-green-700 mb-2">NoSQL (No relacionales)</h5>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• MongoDB</li>
                        <li>• Redis</li>
                        <li>• Cassandra</li>
                        <li>• DynamoDB</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-6 rounded-2xl">
                  <h4 className="text-2xl font-bold mb-4 text-purple-600">
                    🔌 APIs (Interfaces)
                  </h4>
                  <p className="text-gray-700 mb-4">
                    Permiten la comunicación entre diferentes sistemas y aplicaciones.
                  </p>
                  <div className="space-y-3">
                    <div>
                      <h5 className="font-bold text-purple-700">REST API</h5>
                      <p className="text-sm text-gray-700">Arquitectura basada en HTTP con verbos estándar</p>
                    </div>
                    <div>
                      <h5 className="font-bold text-purple-700">GraphQL</h5>
                      <p className="text-sm text-gray-700">Lenguaje de consulta flexible para APIs</p>
                    </div>
                    <div>
                      <h5 className="font-bold text-purple-700">WebSockets</h5>
                      <p className="text-sm text-gray-700">Comunicación bidireccional en tiempo real</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-6 rounded-2xl">
                  <h4 className="text-2xl font-bold mb-4 text-orange-600">
                    🔐 Seguridad
                  </h4>
                  <p className="text-gray-700 mb-4">
                    Protección de datos y control de acceso a los recursos del servidor.
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li>• <strong>Autenticación:</strong> Verificar identidad de usuarios</li>
                    <li>• <strong>Autorización:</strong> Control de permisos y accesos</li>
                    <li>• <strong>Encriptación:</strong> Protección de datos sensibles</li>
                    <li>• <strong>HTTPS:</strong> Comunicación segura</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Lenguajes de Backend */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Lenguajes de Programación Backend
            </h3>
            
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 rounded-2xl">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white text-xl font-bold">JS</span>
                  </div>
                  <h4 className="text-xl font-bold text-yellow-600">JavaScript (Node.js)</h4>
                </div>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>• Mismo lenguaje frontend y backend</li>
                  <li>• Ecosistema NPM extenso</li>
                  <li>• Ideal para aplicaciones en tiempo real</li>
                  <li>• Express.js, Nest.js, Koa.js</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white text-xl font-bold">PY</span>
                  </div>
                  <h4 className="text-xl font-bold text-blue-600">Python</h4>
                </div>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>• Sintaxis clara y legible</li>
                  <li>• Excelente para AI/ML</li>
                  <li>• Django, Flask, FastAPI</li>
                  <li>• Gran comunidad científica</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-2xl">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white text-xl font-bold">PH</span>
                  </div>
                  <h4 className="text-xl font-bold text-red-600">PHP</h4>
                </div>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>• Diseñado específicamente para web</li>
                  <li>• Fácil despliegue y hosting</li>
                  <li>• Laravel, Symfony, CodeIgniter</li>
                  <li>• WordPress, Drupal</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white text-xl font-bold">JA</span>
                  </div>
                  <h4 className="text-xl font-bold text-green-600">Java</h4>
                </div>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>• Robusto y escalable</li>
                  <li>• Ideal para empresas grandes</li>
                  <li>• Spring Framework, Spring Boot</li>
                  <li>• JVM y multiplataforma</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white text-xl font-bold">C#</span>
                  </div>
                  <h4 className="text-xl font-bold text-purple-600">C# (.NET)</h4>
                </div>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>• Ecosistema Microsoft</li>
                  <li>• Fuertemente tipado</li>
                  <li>• ASP.NET Core</li>
                  <li>• Integración con Azure</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-6 rounded-2xl">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white text-xl font-bold">GO</span>
                  </div>
                  <h4 className="text-xl font-bold text-cyan-600">Go (Golang)</h4>
                </div>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>• Alto rendimiento</li>
                  <li>• Concurrencia nativa</li>
                  <li>• Gin, Echo, Fiber</li>
                  <li>• Ideal para microservicios</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Arquitecturas Backend */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Arquitecturas de Backend
            </h3>
            
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-6 rounded-2xl">
                <h4 className="text-2xl font-bold mb-4 text-indigo-600">
                  🏗️ Arquitectura Monolítica
                </h4>
                <p className="text-gray-700 mb-4">
                  Una aplicación única que contiene toda la funcionalidad del backend.
                </p>
                
                <div className="space-y-4">
                  <div>
                    <h5 className="font-bold text-green-700 mb-2">✅ Ventajas:</h5>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Desarrollo y despliegue simple</li>
                      <li>• Fácil debugging y testing</li>
                      <li>• Menos complejidad de red</li>
                      <li>• Ideal para equipos pequeños</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h5 className="font-bold text-red-700 mb-2">❌ Desventajas:</h5>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Escalabilidad limitada</li>
                      <li>• Tecnología única</li>
                      <li>• Despliegues de toda la app</li>
                      <li>• Punto único de fallo</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-teal-50 to-teal-100 p-6 rounded-2xl">
                <h4 className="text-2xl font-bold mb-4 text-teal-600">
                  🔧 Arquitectura de Microservicios
                </h4>
                <p className="text-gray-700 mb-4">
                  Aplicación dividida en servicios pequeños e independientes.
                </p>
                
                <div className="space-y-4">
                  <div>
                    <h5 className="font-bold text-green-700 mb-2">✅ Ventajas:</h5>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Escalabilidad independiente</li>
                      <li>• Tecnologías diversas</li>
                      <li>• Despliegues independientes</li>
                      <li>• Resistencia a fallos</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h5 className="font-bold text-red-700 mb-2">❌ Desventajas:</h5>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Mayor complejidad</li>
                      <li>• Comunicación entre servicios</li>
                      <li>• Debugging distribuido</li>
                      <li>• Requiere DevOps maduro</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ejemplo de API REST */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Ejemplo: API REST con Node.js
            </h3>
            
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <h4 className="text-xl font-bold mb-4 text-gray-800">Código del Servidor:</h4>
                <div className="bg-gray-900 text-green-400 p-6 rounded-lg font-mono text-sm overflow-x-auto">
                  {`// server.js
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Base de datos simulada
let users = [
  { id: 1, name: 'Juan', email: 'juan@email.com' },
  { id: 2, name: 'Ana', email: 'ana@email.com' }
];
let nextId = 3;

// Rutas CRUD

// GET - Obtener todos los usuarios
app.get('/api/users', (req, res) => {
  res.json({
    success: true,
    data: users
  });
});

// GET - Obtener usuario por ID
app.get('/api/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);
  
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'Usuario no encontrado'
    });
  }
  
  res.json({
    success: true,
    data: user
  });
});

// POST - Crear nuevo usuario
app.post('/api/users', (req, res) => {
  const { name, email } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: 'Nombre y email son requeridos'
    });
  }
  
  const newUser = {
    id: nextId++,
    name,
    email
  };
  
  users.push(newUser);
  
  res.status(201).json({
    success: true,
    data: newUser
  });
});

// PUT - Actualizar usuario
app.put('/api/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, email } = req.body;
  
  const userIndex = users.findIndex(u => u.id === id);
  
  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Usuario no encontrado'
    });
  }
  
  users[userIndex] = { id, name, email };
  
  res.json({
    success: true,
    data: users[userIndex]
  });
});

// DELETE - Eliminar usuario
app.delete('/api/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === id);
  
  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Usuario no encontrado'
    });
  }
  
  users.splice(userIndex, 1);
  
  res.json({
    success: true,
    message: 'Usuario eliminado'
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(\`Servidor ejecutándose en puerto \${PORT}\`);
});`}
                </div>
              </div>

              <div>
                <h4 className="text-xl font-bold mb-4 text-gray-800">Explicación del Código:</h4>
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h5 className="font-bold text-blue-700 mb-2">Configuración Inicial</h5>
                    <ul className="text-gray-700 text-sm space-y-1">
                      <li>• Express.js como framework web</li>
                      <li>• CORS para peticiones cross-origin</li>
                      <li>• Middleware para parsear JSON</li>
                      <li>• Base de datos simulada en memoria</li>
                    </ul>
                  </div>
                  
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h5 className="font-bold text-green-700 mb-2">Operaciones CRUD</h5>
                    <ul className="text-gray-700 text-sm space-y-1">
                      <li>• <strong>GET /api/users</strong> - Listar usuarios</li>
                      <li>• <strong>GET /api/users/:id</strong> - Usuario específico</li>
                      <li>• <strong>POST /api/users</strong> - Crear usuario</li>
                      <li>• <strong>PUT /api/users/:id</strong> - Actualizar usuario</li>
                      <li>• <strong>DELETE /api/users/:id</strong> - Eliminar usuario</li>
                    </ul>
                  </div>
                  
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h5 className="font-bold text-yellow-700 mb-2">Validaciones</h5>
                    <ul className="text-gray-700 text-sm space-y-1">
                      <li>• Verificación de campos requeridos</li>
                      <li>• Manejo de errores 404 y 400</li>
                      <li>• Respuestas JSON estructuradas</li>
                      <li>• Códigos de estado HTTP apropiados</li>
                    </ul>
                  </div>
                  
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h5 className="font-bold text-purple-700 mb-2">Uso con Frontend</h5>
                    <div className="bg-gray-800 text-green-400 p-3 rounded font-mono text-xs">
                      {`// Desde el frontend
fetch('/api/users')
  .then(res => res.json())
  .then(data => console.log(data));

// Crear usuario
fetch('/api/users', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'Carlos',
    email: 'carlos@email.com'
  })
});`}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mejores Prácticas */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Mejores Prácticas de Backend
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-green-50 rounded-lg">
                  <span className="text-2xl">✅</span>
                  <div>
                    <h4 className="font-bold text-green-700">Seguridad por capas</h4>
                    <p className="text-gray-700">Implementa múltiples niveles de seguridad: autenticación, autorización, validación</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-green-50 rounded-lg">
                  <span className="text-2xl">✅</span>
                  <div>
                    <h4 className="font-bold text-green-700">Documentación de APIs</h4>
                    <p className="text-gray-700">Usa herramientas como Swagger/OpenAPI para documentar endpoints</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-green-50 rounded-lg">
                  <span className="text-2xl">✅</span>
                  <div>
                    <h4 className="font-bold text-green-700">Monitoreo y logs</h4>
                    <p className="text-gray-700">Implementa logging detallado y monitoreo de rendimiento</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-red-50 rounded-lg">
                  <span className="text-2xl">❌</span>
                  <div>
                    <h4 className="font-bold text-red-700">Exponer datos sensibles</h4>
                    <p className="text-gray-700">Nunca expongas passwords, tokens o información privada en APIs</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-red-50 rounded-lg">
                  <span className="text-2xl">❌</span>
                  <div>
                    <h4 className="font-bold text-red-700">Ignorar rate limiting</h4>
                    <p className="text-gray-700">Implementa límites de velocidad para prevenir abuso de APIs</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-red-50 rounded-lg">
                  <span className="text-2xl">❌</span>
                  <div>
                    <h4 className="font-bold text-red-700">Consultas SQL directas</h4>
                    <p className="text-gray-700">Usa ORMs o prepared statements para prevenir inyección SQL</p>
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

export default BackendSection
