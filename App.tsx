
import React, { useState } from 'react'
import IntroScreen from './components/IntroScreen'
import MainContent from './components/MainContent'
import HTMLSection from './components/HTMLSection'
import CSSSection from './components/CSSSection'
import JavaScriptSection from './components/JavaScriptSection'
import FrameworksSection from './components/FrameworksSection'
import BackendSection from './components/BackendSection'
import './index.css'

type CurrentView = 'intro' | 'main' | 'html' | 'css' | 'javascript' | 'frameworks' | 'backend'

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<CurrentView>('intro')

  const handleStartLearning = () => {
    setCurrentView('main')
  }

  const handleNavigateToSection = (section: CurrentView) => {
    setCurrentView(section)
  }

  const handleBackToMain = () => {
    setCurrentView('main')
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'intro':
        return <IntroScreen onStart={handleStartLearning} />
      case 'main':
        return <MainContent onNavigate={handleNavigateToSection} />
      case 'html':
        return <HTMLSection onBack={handleBackToMain} />
      case 'css':
        return <CSSSection onBack={handleBackToMain} />
      case 'javascript':
        return <JavaScriptSection onBack={handleBackToMain} />
      case 'frameworks':
        return <FrameworksSection onBack={handleBackToMain} />
      case 'backend':
        return <BackendSection onBack={handleBackToMain} />
      default:
        return <IntroScreen onStart={handleStartLearning} />
    }
  }

  return (
    <div className="min-h-screen">
      {renderCurrentView()}
    </div>
  )
}

export default App
