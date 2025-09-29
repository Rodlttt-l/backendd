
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

interface FrameworksSectionProps {
  onBack: () => void
}

const FrameworksSection: React.FC<FrameworksSectionProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-300"
            >
              ← Volver al inicio
            </button>
            <h1 className="text-3xl font-bold text-gray-800">Frameworks de JavaScript</h1>
            <div></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">
            <h2 className="text-5xl font-bold mb-6 text-purple-600">
              Frameworks: Acelerando el Desarrollo
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Los frameworks de JavaScript proporcionan estructura, herramientas y patrones 
              para construir aplicaciones web modernas de manera más eficiente y mantenible.
            </p>
          </div>
        </section>

        {/* Principales Frameworks */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Los Tres Grandes Frameworks
            </h3>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {/* React */}
              <div className="bg-gradient-to-br from-blue-50 to-cyan-100 p-6 rounded-2xl">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl font-bold">R</span>
                  </div>
                  <h4 className="text-2xl font-bold text-blue-600">React</h4>
                  <p className="text-gray-600">Desarrollado por Facebook</p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h5 className="font-bold text-gray-800 mb-2">Características:</h5>
                    <ul className="space-y-1 text-gray-700 text-sm">
                      <li>• Virtual DOM para rendimiento</li>
                      <li>• Componentes reutilizables</li>
                      <li>• Unidireccional data flow</li>
                      <li>• Ecosistema robusto</li>
                      <li>• JSX para templates</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h5 className="font-bold text-gray-800 mb-2">Ideal para:</h5>
                    <p className="text-gray-700 text-sm">
                      SPAs complejas, aplicaciones con mucha interactividad, 
                      equipos grandes, integración con otras librerías.
                    </p>
                  </div>
                </div>
              </div>

              {/* Vue */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-2xl">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl font-bold">V</span>
                  </div>
                  <h4 className="text-2xl font-bold text-green-600">Vue.js</h4>
                  <p className="text-gray-600">Creado por Evan You</p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h5 className="font-bold text-gray-800 mb-2">Características:</h5>
                    <ul className="space-y-1 text-gray-700 text-sm">
                      <li>• Curva de aprendizaje suave</li>
                      <li>• Templates declarativos</li>
                      <li>• Reactividad automática</li>
                      <li>• Excelente documentación</li>
                      <li>• Flexibilidad en arquitectura</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h5 className="font-bold text-gray-800 mb-2">Ideal para:</h5>
                    <p className="text-gray-700 text-sm">
                      Proyectos pequeños a medianos, desarrolladores principiantes, 
                      migración gradual de proyectos existentes.
                    </p>
                  </div>
                </div>
              </div>

              {/* Angular */}
              <div className="bg-gradient-to-br from-red-50 to-pink-100 p-6 rounded-2xl">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl font-bold">A</span>
                  </div>
                  <h4 className="text-2xl font-bold text-red-600">Angular</h4>
                  <p className="text-gray-600">Desarrollado por Google</p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h5 className="font-bold text-gray-800 mb-2">Características:</h5>
                    <ul className="space-y-1 text-gray-700 text-sm">
                      <li>• Framework completo (full-stack)</li>
                      <li>• TypeScript por defecto</li>
                      <li>• Inyección de dependencias</li>
                      <li>• CLI poderoso</li>
                      <li>• Arquitectura opinionada</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h5 className="font-bold text-gray-800 mb-2">Ideal para:</h5>
                    <p className="text-gray-700 text-sm">
                      Aplicaciones empresariales grandes, equipos experimentados, 
                      proyectos que requieren estructura estricta.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Comparación */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Comparación de Frameworks
            </h3>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 p-4 text-left font-bold">Aspecto</th>
                    <th className="border border-gray-300 p-4 text-center font-bold text-blue-600">React</th>
                    <th className="border border-gray-300 p-4 text-center font-bold text-green-600">Vue.js</th>
                    <th className="border border-gray-300 p-4 text-center font-bold text-red-600">Angular</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 p-4 font-medium">Curva de Aprendizaje</td>
                    <td className="border border-gray-300 p-4 text-center">Media</td>
                    <td className="border border-gray-300 p-4 text-center">Fácil</td>
                    <td className="border border-gray-300 p-4 text-center">Difícil</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 p-4 font-medium">Tamaño del Bundle</td>
                    <td className="border border-gray-300 p-4 text-center">Medio</td>
                    <td className="border border-gray-300 p-4 text-center">Pequeño</td>
                    <td className="border border-gray-300 p-4 text-center">Grande</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-4 font-medium">Rendimiento</td>
                    <td className="border border-gray-300 p-4 text-center">Excelente</td>
                    <td className="border border-gray-300 p-4 text-center">Excelente</td>
                    <td className="border border-gray-300 p-4 text-center">Muy Bueno</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 p-4 font-medium">Comunidad</td>
                    <td className="border border-gray-300 p-4 text-center">Muy Grande</td>
                    <td className="border border-gray-300 p-4 text-center">Grande</td>
                    <td className="border border-gray-300 p-4 text-center">Grande</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-4 font-medium">Flexibilidad</td>
                    <td className="border border-gray-300 p-4 text-center">Alta</td>
                    <td className="border border-gray-300 p-4 text-center">Muy Alta</td>
                    <td className="border border-gray-300 p-4 text-center">Media</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 p-4 font-medium">TypeScript</td>
                    <td className="border border-gray-300 p-4 text-center">Opcional</td>
                    <td className="border border-gray-300 p-4 text-center">Opcional</td>
                    <td className="border border-gray-300 p-4 text-center">Por Defecto</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Herramientas del Ecosistema */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Herramientas del Ecosistema Moderno
            </h3>
            
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-orange-50 to-yellow-100 p-6 rounded-2xl">
                  <h4 className="text-xl font-bold mb-4 text-orange-600">
                    🛠️ Build Tools
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <h5 className="font-bold text-gray-800">Vite</h5>
                      <p className="text-gray-600 text-sm">Build tool ultrarrápido con HMR instantáneo</p>
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-800">Webpack</h5>
                      <p className="text-gray-600 text-sm">Bundler modular y configurable</p>
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-800">Parcel</h5>
                      <p className="text-gray-600 text-sm">Bundler con configuración cero</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-indigo-100 p-6 rounded-2xl">
                  <h4 className="text-xl font-bold mb-4 text-blue-600">
                    🧪 Testing
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <h5 className="font-bold text-gray-800">Jest</h5>
                      <p className="text-gray-600 text-sm">Framework de testing con zero-config</p>
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-800">Cypress</h5>
                      <p className="text-gray-600 text-sm">Testing end-to-end moderno</p>
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-800">Testing Library</h5>
                      <p className="text-gray-600 text-sm">Testing centrado en el usuario</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-gradient-to-r from-green-50 to-teal-100 p-6 rounded-2xl">
                  <h4 className="text-xl font-bold mb-4 text-green-600">
                    📦 State Management
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <h5 className="font-bold text-gray-800">Redux</h5>
                      <p className="text-gray-600 text-sm">Estado predecible para aplicaciones JS</p>
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-800">Zustand</h5>
                      <p className="text-gray-600 text-sm">State management simple y ligero</p>
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-800">Vuex / Pinia</h5>
                      <p className="text-gray-600 text-sm">Gestión de estado para Vue.js</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-pink-100 p-6 rounded-2xl">
                  <h4 className="text-xl font-bold mb-4 text-purple-600">
                    🎨 Styling
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <h5 className="font-bold text-gray-800">Tailwind CSS</h5>
                      <p className="text-gray-600 text-sm">Framework CSS utility-first</p>
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-800">Styled Components</h5>
                      <p className="text-gray-600 text-sm">CSS-in-JS para React</p>
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-800">Sass/SCSS</h5>
                      <p className="text-gray-600 text-sm">Preprocesador CSS con superpoderes</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ejemplo de Componente */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Ejemplo: Componente en React
            </h3>
            
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <h4 className="text-xl font-bold mb-4 text-gray-800">Código del Componente:</h4>
                <div className="bg-gray-900 text-green-400 p-6 rounded-lg font-mono text-sm overflow-x-auto">
                  {`import React, { useState, useEffect } from 'react';

// Componente funcional con hooks
const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  // Effect hook para cargar datos
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  // Guardar en localStorage cuando cambian los todos
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (inputValue.trim()) {
      setTodos([...todos, {
        id: Date.now(),
        text: inputValue,
        completed: false
      }]);
      setInputValue('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id 
        ? { ...todo, completed: !todo.completed }
        : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="todo-container">
      <h2>Lista de Tareas</h2>
      
      <div className="input-section">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          placeholder="Agregar nueva tarea..."
        />
        <button onClick={addTodo}>Agregar</button>
      </div>

      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className="todo-item">
            <span 
              className={todo.completed ? 'completed' : ''}
              onClick={() => toggleTodo(todo.id)}
            >
              {todo.text}
            </span>
            <button 
              onClick={() => deleteTodo(todo.id)}
              className="delete-btn"
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;`}
                </div>
              </div>

              <div>
                <h4 className="text-xl font-bold mb-4 text-gray-800">Conceptos Utilizados:</h4>
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h5 className="font-bold text-blue-700 mb-2">Hooks de React</h5>
                    <ul className="text-gray-700 text-sm space-y-1">
                      <li>• <code>useState</code> - Manejo de estado local</li>
                      <li>• <code>useEffect</code> - Efectos secundarios</li>
                    </ul>
                  </div>
                  
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h5 className="font-bold text-green-700 mb-2">Funcionalidades</h5>
                    <ul className="text-gray-700 text-sm space-y-1">
                      <li>• Agregar tareas nuevas</li>
                      <li>• Marcar como completadas</li>
                      <li>• Eliminar tareas</li>
                      <li>• Persistencia en localStorage</li>
                    </ul>
                  </div>
                  
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h5 className="font-bold text-purple-700 mb-2">Patrones de React</h5>
                    <ul className="text-gray-700 text-sm space-y-1">
                      <li>• Componente funcional</li>
                      <li>• Inmutabilidad del estado</li>
                      <li>• Event handlers</li>
                      <li>• Renderizado condicional</li>
                    </ul>
                  </div>
                  
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h5 className="font-bold text-yellow-700 mb-2">Ventajas del Framework</h5>
                    <ul className="text-gray-700 text-sm space-y-1">
                      <li>• Código declarativo y legible</li>
                      <li>• Reutilización de componentes</li>
                      <li>• Gestión automática del DOM</li>
                      <li>• Ecosistema de herramientas</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recomendaciones */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              ¿Cuál Framework Elegir?
            </h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl text-center">
                <div className="text-4xl mb-4">🚀</div>
                <h4 className="text-xl font-bold mb-4 text-blue-600">Para Principiantes</h4>
                <p className="text-gray-700 mb-4">
                  Comienza con <strong>Vue.js</strong> por su curva de aprendizaje suave 
                  y excelente documentación.
                </p>
                <div className="bg-blue-100 p-3 rounded-lg">
                  <p className="text-blue-800 text-sm font-medium">
                    Fácil de aprender • Documentación clara • Comunidad amigable
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl text-center">
                <div className="text-4xl mb-4">💼</div>
                <h4 className="text-xl font-bold mb-4 text-green-600">Para Empresas</h4>
                <p className="text-gray-700 mb-4">
                  <strong>Angular</strong> ofrece estructura robusta y herramientas 
                  empresariales integradas.
                </p>
                <div className="bg-green-100 p-3 rounded-lg">
                  <p className="text-green-800 text-sm font-medium">
                    TypeScript • Arquitectura sólida • Escalabilidad
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl text-center">
                <div className="text-4xl mb-4">⚡</div>
                <h4 className="text-xl font-bold mb-4 text-purple-600">Para Flexibilidad</h4>
                <p className="text-gray-700 mb-4">
                  <strong>React</strong> proporciona máxima flexibilidad y 
                  el ecosistema más grande.
                </p>
                <div className="bg-purple-100 p-3 rounded-lg">
                  <p className="text-purple-800 text-sm font-medium">
                    Ecosistema amplio • Flexibilidad • Comunidad activa
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default FrameworksSection
