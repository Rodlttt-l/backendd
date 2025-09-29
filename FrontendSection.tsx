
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

import React from 'react'
import Carousel from './Carousel'

interface FrontendSectionProps {
  onNavigate: (section: 'html' | 'css' | 'javascript' | 'frameworks' | 'backend') => void
}

const FrontendSection: React.FC<FrontendSectionProps> = ({ onNavigate }) => {
  return (
    <section id="frontend" className="py-16 bg-gray-50 text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-8 text-gray-800">
          ¿Qué es el Front-End?
        </h2>
        
        <p className="max-w-4xl mx-auto mb-12 text-xl text-gray-600 leading-relaxed">
          El Front-End es la parte de un sitio web o aplicación con la que los usuarios interactúan directamente.
          Incluye el diseño, la estructura, los estilos y la lógica que se ejecuta en el navegador.
          Se construye principalmente con <strong className="text-blue-600">HTML</strong> (estructura), 
          <strong className="text-green-600"> CSS</strong> (estilos) y 
          <strong className="text-yellow-600"> JavaScript</strong> (interactividad).
        </p>

        <Carousel onNavigate={onNavigate} />
      </div>
    </section>
  )
}

export default FrontendSection
