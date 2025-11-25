import React from 'react'
import './BackgroundDecorations.css'

const BackgroundDecorations: React.FC = () => {
  return (
    <div className="background-decorations">
      {/* Large background circles */}
      <div className="bg-circle bg-circle-1"></div>
      <div className="bg-circle bg-circle-2"></div>
      <div className="bg-circle bg-circle-3"></div>
      
      {/* Curved lines */}
      <svg className="bg-lines" viewBox="0 0 1920 1080" preserveAspectRatio="none">
        <defs>
          <linearGradient id="lineGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 20, 147, 0.15)" />
            <stop offset="100%" stopColor="rgba(255, 69, 0, 0.15)" />
          </linearGradient>
          <linearGradient id="lineGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(138, 43, 226, 0.15)" />
            <stop offset="100%" stopColor="rgba(255, 20, 147, 0.15)" />
          </linearGradient>
        </defs>
        
        {/* Curved line 1 */}
        <path
          d="M 0,200 Q 480,150 960,200 T 1920,200"
          stroke="url(#lineGradient1)"
          strokeWidth="2"
          fill="none"
          className="bg-line bg-line-1"
        />
        
        {/* Curved line 2 */}
        <path
          d="M 0,500 Q 480,450 960,500 T 1920,500"
          stroke="url(#lineGradient2)"
          strokeWidth="2"
          fill="none"
          className="bg-line bg-line-2"
        />
        
        {/* Curved line 3 */}
        <path
          d="M 0,800 Q 480,750 960,800 T 1920,800"
          stroke="url(#lineGradient1)"
          strokeWidth="1.5"
          fill="none"
          className="bg-line bg-line-3"
        />
        
        {/* Additional curved lines */}
        <path
          d="M 0,350 Q 600,300 1200,350 T 1920,350"
          stroke="url(#lineGradient2)"
          strokeWidth="1"
          fill="none"
          className="bg-line bg-line-4"
          opacity="0.5"
        />
      </svg>
      
      {/* Abstract shapes */}
      <div className="bg-shape bg-shape-1"></div>
      <div className="bg-shape bg-shape-2"></div>
      <div className="bg-shape bg-shape-3"></div>
    </div>
  )
}

export default BackgroundDecorations

