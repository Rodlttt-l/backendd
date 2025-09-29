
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

interface JavaScriptSectionProps {
  onBack: () => void
}

const JavaScriptSection: React.FC<JavaScriptSectionProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors duration-300"
            >
              ← Volver al inicio
            </button>
            <h1 className="text-3xl font-bold text-gray-800">JavaScript</h1>
            <div></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">
            <h2 className="text-5xl font-bold mb-6 text-yellow-600">
              JavaScript: El Poder de la Interactividad
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              JavaScript es el lenguaje de programación que da vida a las páginas web. 
              Permite crear experiencias interactivas, dinámicas y responsivas para los usuarios.
            </p>
          </div>
        </section>

        {/* Conceptos Básicos */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Fundamentos de JavaScript
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-yellow-50 p-6 rounded-2xl">
                <h4 className="text-2xl font-bold mb-4 text-yellow-600">
                  📝 Variables y Tipos de Datos
                </h4>
                <p className="text-gray-700 mb-4">
                  JavaScript maneja diferentes tipos de datos de forma dinámica.
                </p>
                <div className="bg-gray-800 text-green-400 p-4 rounded-lg font-mono text-sm">
                  {`// Variables
let nombre = "Juan";
const edad = 25;
var activo = true;

// Tipos de datos
let numero = 42;
let texto = "Hola mundo";
let booleano = false;
let arreglo = [1, 2, 3];
let objeto = { clave: "valor" };`}
                </div>
              </div>

              <div className="bg-orange-50 p-6 rounded-2xl">
                <h4 className="text-2xl font-bold mb-4 text-orange-600">
                  🔧 Funciones
                </h4>
                <p className="text-gray-700 mb-4">
                  Las funciones son bloques de código reutilizables.
                </p>
                <div className="bg-gray-800 text-green-400 p-4 rounded-lg font-mono text-sm">
                  {`// Función tradicional
function saludar(nombre) {
  return "Hola, " + nombre;
}

// Función flecha
const sumar = (a, b) => a + b;

// Llamada a función
console.log(saludar("Ana"));
console.log(sumar(5, 3));`}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DOM Manipulation */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Manipulación del DOM
            </h3>
            
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <h4 className="text-2xl font-bold mb-4 text-gray-800">¿Qué es el DOM?</h4>
                <p className="text-gray-700 mb-6 text-lg">
                  El DOM (Document Object Model) es la representación en memoria de la estructura HTML. 
                  JavaScript puede modificar dinámicamente el contenido, estructura y estilos de la página.
                </p>
                
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h5 className="font-bold text-blue-700 mb-2">Seleccionar Elementos</h5>
                    <div className="bg-gray-800 text-green-400 p-3 rounded font-mono text-sm">
                      {`// Por ID
const elemento = document.getElementById('mi-id');

// Por clase
const elementos = document.getElementsByClassName('mi-clase');

// Por selector CSS
const boton = document.querySelector('.boton');
const botones = document.querySelectorAll('button');`}
                    </div>
                  </div>
                  
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h5 className="font-bold text-green-700 mb-2">Modificar Contenido</h5>
                    <div className="bg-gray-800 text-green-400 p-3 rounded font-mono text-sm">
                      {`// Cambiar texto
elemento.textContent = "Nuevo texto";

// Cambiar HTML
elemento.innerHTML = "<strong>Texto en negrita</strong>";

// Modificar atributos
elemento.setAttribute('class', 'nueva-clase');`}
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="text-2xl font-bold mb-4 text-gray-800">Eventos</h4>
                <p className="text-gray-700 mb-6">
                  Los eventos permiten que JavaScript responda a las acciones del usuario.
                </p>
                
                <div className="space-y-4">
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h5 className="font-bold text-purple-700 mb-2">Eventos Comunes</h5>
                    <ul className="space-y-2 text-gray-700">
                      <li><code className="bg-gray-200 px-2 py-1 rounded">click</code> - Clic del mouse</li>
                      <li><code className="bg-gray-200 px-2 py-1 rounded">submit</code> - Envío de formulario</li>
                      <li><code className="bg-gray-200 px-2 py-1 rounded">load</code> - Carga de página</li>
                      <li><code className="bg-gray-200 px-2 py-1 rounded">keydown</code> - Tecla presionada</li>
                    </ul>
                  </div>
                  
                  <div className="bg-pink-50 p-4 rounded-lg">
                    <h5 className="font-bold text-pink-700 mb-2">Agregar Eventos</h5>
                    <div className="bg-gray-800 text-green-400 p-3 rounded font-mono text-sm">
                      {`// Event listener
boton.addEventListener('click', function() {
  alert('¡Botón clickeado!');
});

// Función flecha
boton.addEventListener('click', () => {
  console.log('Click detectado');
});`}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ES6+ Features */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Características Modernas (ES6+)
            </h3>
            
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-6 rounded-2xl">
                <h4 className="text-xl font-bold mb-4 text-indigo-600">
                  🔄 Destructuring
                </h4>
                <p className="text-gray-700 mb-4">
                  Extrae valores de arrays y objetos de forma elegante.
                </p>
                <div className="bg-gray-800 text-green-400 p-3 rounded-lg font-mono text-xs">
                  {`// Array destructuring
const [a, b, c] = [1, 2, 3];

// Object destructuring
const {nombre, edad} = persona;

// Con valores por defecto
const {color = 'azul'} = objeto;`}
                </div>
              </div>

              <div className="bg-gradient-to-br from-teal-50 to-teal-100 p-6 rounded-2xl">
                <h4 className="text-xl font-bold mb-4 text-teal-600">
                  📦 Template Literals
                </h4>
                <p className="text-gray-700 mb-4">
                  Strings con interpolación de variables y múltiples líneas.
                </p>
                <div className="bg-gray-800 text-green-400 p-3 rounded-lg font-mono text-xs">
                  {`// Interpolación
const mensaje = \`Hola, \${nombre}\`;

// Múltiples líneas
const html = \`
  <div>
    <h1>\${titulo}</h1>
    <p>\${contenido}</p>
  </div>
\`;\`}
                </div>
              </div>

              <div className="bg-gradient-to-br from-rose-50 to-rose-100 p-6 rounded-2xl">
                <h4 className="text-xl font-bold mb-4 text-rose-600">
                  ⚡ Async/Await
                </h4>
                <p className="text-gray-700 mb-4">
                  Manejo moderno de operaciones asíncronas.
                </p>
                <div className="bg-gray-800 text-green-400 p-3 rounded-lg font-mono text-xs">
                  {`// Función asíncrona
async function obtenerDatos() {
  try {
    const response = await fetch('/api/datos');
    const datos = await response.json();
    return datos;
  } catch (error) {
    console.error(error);
  }
}`}
                </div>
              </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ejemplo Práctico */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Ejemplo Práctico: Lista de Tareas
            </h3>
            
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <h4 className="text-xl font-bold mb-4 text-gray-800">Código JavaScript:</h4>
                <div className="bg-gray-900 text-green-400 p-6 rounded-lg font-mono text-sm overflow-x-auto">
                  {`// Variables globales
let tareas = [];
let contadorId = 1;

// Elementos del DOM
const formulario = document.getElementById('formulario-tarea');
const inputTarea = document.getElementById('input-tarea');
const listaTareas = document.getElementById('lista-tareas');

// Función para agregar tarea
function agregarTarea(texto) {
  const nuevaTarea = {
    id: contadorId++,
    texto: texto,
    completada: false
  };
  
  tareas.push(nuevaTarea);
  renderizarTareas();
}

// Función para renderizar tareas
function renderizarTareas() {
  listaTareas.innerHTML = '';
  
  tareas.forEach(tarea => {
    const li = document.createElement('li');
    li.innerHTML = \`
      <span class="\${tarea.completada ? 'completada' : ''}">
        \${tarea.texto}
      </span>
      <button onclick="toggleTarea(\${tarea.id})">
        \${tarea.completada ? 'Desmarcar' : 'Completar'}
      </button>
      <button onclick="eliminarTarea(\${tarea.id})">
        Eliminar
      </button>
    \`;
    listaTareas.appendChild(li);
  });
}

// Event listener para el formulario
formulario.addEventListener('submit', (e) => {
  e.preventDefault();
  const texto = inputTarea.value.trim();
  
  if (texto) {
    agregarTarea(texto);
    inputTarea.value = '';
  }
});

// Función para toggle completada
function toggleTarea(id) {
  const tarea = tareas.find(t => t.id === id);
  if (tarea) {
    tarea.completada = !tarea.completada;
    renderizarTareas();
  }
}

// Función para eliminar tarea
function eliminarTarea(id) {
  tareas = tareas.filter(t => t.id !== id);
  renderizarTareas();
}`}
                </div>
              </div>

              <div>
                <h4 className="text-xl font-bold mb-4 text-gray-800">HTML Correspondiente:</h4>
                <div className="bg-gray-900 text-blue-400 p-6 rounded-lg font-mono text-sm overflow-x-auto mb-6">
                  {`<div class="todo-app">
  <h2>Lista de Tareas</h2>
  
  <form id="formulario-tarea">
    <input 
      type="text" 
      id="input-tarea" 
      placeholder="Agregar nueva tarea..."
      required
    >
    <button type="submit">Agregar</button>
  </form>
  
  <ul id="lista-tareas">
    <!-- Las tareas se generan dinámicamente -->
  </ul>
</div>`}
                </div>
                
                <h4 className="text-xl font-bold mb-4 text-gray-800">Funcionalidades:</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>✅ Agregar nuevas tareas</li>
                  <li>✅ Marcar tareas como completadas</li>
                  <li>✅ Eliminar tareas</li>
                  <li>✅ Persistencia en memoria durante la sesión</li>
                  <li>✅ Interfaz dinámica sin recargar página</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Buenas Prácticas */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Mejores Prácticas en JavaScript
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-green-50 rounded-lg">
                  <span className="text-2xl">✅</span>
                  <div>
                    <h4 className="font-bold text-green-700">Usar const y let</h4>
                    <p className="text-gray-700">Evita var, usa const para valores inmutables y let para variables</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-green-50 rounded-lg">
                  <span className="text-2xl">✅</span>
                  <div>
                    <h4 className="font-bold text-green-700">Funciones puras</h4>
                    <p className="text-gray-700">Crea funciones que no tengan efectos secundarios</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-green-50 rounded-lg">
                  <span className="text-2xl">✅</span>
                  <div>
                    <h4 className="font-bold text-green-700">Manejo de errores</h4>
                    <p className="text-gray-700">Usa try-catch para operaciones que pueden fallar</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-red-50 rounded-lg">
                  <span className="text-2xl">❌</span>
                  <div>
                    <h4 className="font-bold text-red-700">Variables globales excesivas</h4>
                    <p className="text-gray-700">Evita contaminar el scope global con muchas variables</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-red-50 rounded-lg">
                  <span className="text-2xl">❌</span>
                  <div>
                    <h4 className="font-bold text-red-700">Callback hell</h4>
                    <p className="text-gray-700">Usa async/await en lugar de callbacks anidados</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-red-50 rounded-lg">
                  <span className="text-2xl">❌</span>
                  <div>
                    <h4 className="font-bold text-red-700">Comparaciones débiles</h4>
                    <p className="text-gray-700">Usa === y !== en lugar de == y !=</p>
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

export default JavaScriptSection

    
    
    
    