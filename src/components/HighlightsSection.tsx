import { useState } from "react";
import "./HighlightsSection.css";

const data = [
  {
    id: 1,
    name: "Zakir Khan",
    event: "for an event hosted at",
    location: "Pune for Meesho",
    date: "14 March 2023",
    image: "/akash.jpg",  // adjust path if needed
  },
  {
    id: 2,
    name: "Nora Fatehi",
    event: "for an event hosted by",
    location: "Delhi Fashion Week",
    date: "10 April 2023",
    image: "/akash.jpg",
  },
];

const HighlightsSection = () => {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + data.length) % data.length);
  const next = () => setIndex((i) => (i + 1) % data.length);

  const item = data[index];

  return (
    <section className="high-section">

      {/* TOP DIAGONAL BANNER */}
      <div className="diagonal-marquee top">
        <div className="marquee-track">
          <span>★ HEADLIGHTS OF TODAY ★ HEADLIGHTS OF TODAY ★</span>
          <span>★ HEADLIGHTS OF TODAY ★ HEADLIGHTS OF TODAY ★</span>
        </div>
      </div>

      {/* SECTION TITLE */}
      <div className="high-section-title">
        <h2>
          Recent shows made star-studded
          <br />
          via StarClinch
        </h2>
      </div>

      {/* CONTENT */}
      <div className="high-wrapper">
        <button className="high-arrow left" onClick={prev}>←</button>

        <div className="arch-image">
          <img src={item.image} alt={item.name} />
        </div>

        <div className="high-text">
          <h3 className="high-title">{item.name}</h3>
          <p className="high-event">
            <span className="fade">{item.event}</span><br />
            <strong>{item.location}</strong>
          </p>
          <p className="high-date">📅 {item.date}</p>
        </div>

        <button className="high-arrow right" onClick={next}>→</button>
      </div>

      {/* OPTIONAL BOTTOM BANNER */}
      <div className="diagonal-marquee bottom">
        <div className="marquee-track">
          <span>★ HEADLIGHTS OF TODAY ★ HEADLIGHTS OF TODAY ★</span>
          <span>★ HEADLIGHTS OF TODAY ★ HEADLIGHTS OF TODAY ★</span>
        </div>
      </div>

    </section>
  );
};

export default HighlightsSection;
