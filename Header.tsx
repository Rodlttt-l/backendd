
import React, { useState } from 'react'
import IntroScreen from './components/IntroScreen'
import MainContent from './components/MainContent'
import HTMLSection from './components/HTMLSection'
import CSSSection from './components/CSSSection'
import JavaScriptSection from './components/JavaScriptSection'
import FrameworksSection from './components/FrameworksSection'
import BackendSection from './components/BackendSection'
import './index.css'

import React from 'react'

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
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-6 border border-white border-opacity-20 hover:bg-opacity-15 transition-all duration-300">
              <div className="text-4xl mb-4">🌐</div>
              <h3 className="text-xl font-semibold text-white mb-2">Tecnologías Web</h3>
              <p className="text-gray-300">HTML, CSS, JavaScript y frameworks modernos</p>
            </div>

            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-6 border border-white border-opacity-20 hover:bg-opacity-15 transition-all duration-300">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold text-white mb-2">Desarrollo Moderno</h3>
              <p className="text-gray-300">Herramientas y metodologías actuales</p>
            </div>

            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-6 border border-white border-opacity-20 hover:bg-opacity-15 transition-all duration-300">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-semibold text-white mb-2">Uso Responsable</h3>
              <p className="text-gray-300">Mejores prácticas y ética digital</p>
            </div>
          </div>

          {/* Botón de acción */}
          <div className="animate-bounce">
            <svg className="w-8 h-8 text-white mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>

      {/* Efectos de partículas */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animation: 'pulse 4s infinite'
            }}
          ></div>
        ))}
      </div>
    </header>
  )
}

export default Header
