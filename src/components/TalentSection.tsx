import React from 'react'
import './TalentSection.css'

const TalentSection: React.FC = () => {
  const topTags = ['Fun', 'Inclusive']
  const bottomTags = ['Focused', 'Collaborative', 'United', 'Vibrant', 'Dynamic', 'Motivated', 'Creative', 'Innovative', 'Passionate']

  return (
    <section className="talent-section">
      <div className="talent-container">
        <div className="talent-card">
          <div className="talent-content">
            <p className="talent-intro">
              we are the team of
              <span className="intro-arrow">→</span>
            </p>
            
            <div className="talent-title-wrapper">
              <span className="tag tag-fun">{topTags[0]}</span>
              <h2 className="talent-title">20+Talented Folks</h2>
              <span className="tag tag-inclusive">{topTags[1]}</span>
            </div>
            
            <p className="talent-description">
              From passion-driven dedication to impactful contribution, we do it all here. 
              We are growing and will be excited to hear from you !
            </p>
            
            <button className="talent-cta">
              Join our team →
            </button>
            
            <div className="talent-tags-bottom">
              {bottomTags.map((tag, index) => (
                <span key={index} className="tag tag-bottom">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TalentSection

