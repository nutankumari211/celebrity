import React from 'react'
import BackgroundDecorations from './components/BackgroundDecorations'
import HeroSection from './components/HeroSection'
import PhotosVideosSection from './components/PhotosVideosSection'
import EventCard from './components/EventCard'
import TeamSection from './components/TeamSection'
import HighlightsSection from './components/HighlightsSection'
import TalentSection from './components/TalentSection'
import './App.css'

function App() {
  return (
    <div className="app">
      <BackgroundDecorations />
      <div className="content">
        <HeroSection />
        <PhotosVideosSection />
        <EventCard />
        <TeamSection />
        <HighlightsSection />
        <TalentSection />
      </div>
    </div>
  )
}

export default App

