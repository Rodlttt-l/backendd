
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

interface IntroScreenProps {
  onStart: () => void
}

const IntroScreen: React.FC<IntroScreenProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-32 h-32 bg-blue-500 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-purple-500 rounded-full opacity-30 animate-bounce"></div>
        <div className="absolute bottom-32 left-40 w-40 h-40 bg-indigo-500 rounded-full opacity-25 animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-28 h-28 bg-pink-500 rounded-full opacity-20 animate-bounce"></div>
      </div>

      {/* Contenido principal */}
      <div className="text-center z-10 max-w-4xl mx-auto px-6">
        <div className="animate-fade-in-up">
          {/* Título principal */}
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 leading-tight">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Electrónica
            </span>
            <br />
            <span className="text-white">Web</span>
          </h1>

          {/* Subtítulo */}
          <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
            Descubre el fascinante mundo del desarrollo web y la electrónica digital.
            <br />
            Una guía completa para entender las tecnologías que mueven el internet.
          </p>

          {/* Descripción adicional */}
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-8 mb-10 border border-white border-opacity-20">
            <p className="text-lg text-gray-200 mb-4">
              🚀 Aprende sobre HTML, CSS, JavaScript y más
            </p>
            <p className="text-lg text-gray-200 mb-4">
              💡 Comprende cómo funcionan las tecnologías web
            </p>
            <p className="text-lg text-gray-200">
              🌐 Explora el uso responsable de la información electrónica
            </p>
          </div>

          {/* Botón de inicio */}
          <button
            onClick={onStart}
            className="group relative px-12 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xl font-semibold rounded-full shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 hover:from-blue-500 hover:to-purple-500"
          >
            <span className="relative z-10">Comenzar Exploración</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          </button>

          {/* Indicador de scroll */}
          <div className="mt-16">
            <div className="animate-bounce">
              <svg className="w-6 h-6 text-white mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
            <p className="text-gray-400 text-sm mt-2">Desliza para continuar</p>
          </div>
        </div>
      </div>

      {/* Efectos de partículas */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animation: 'pulse 3s infinite'
            }}
          ></div>
        ))}
      </div>
    </div>
  )
}

export default IntroScreen
