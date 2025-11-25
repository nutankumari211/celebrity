import React from "react";
import "./EventCard.css";

const events = [
  { src: "/akash.jpg", text: "Late Night Maggie • Party Boost" },
  { src: "/akash.jpg", text: "Standup Session • Team Laughs" },
  { src: "/akash.jpg", text: "Weekend Hackathon • Ideas Flow" },
  { src: "/akash.jpg", text: "Office Dinner • Celebrate Wins" },
];

const EventCard: React.FC = () => {
  return (
    <section className="event-section">

      {/* Bigger + Thicker + More Curved Line */}
      <svg className="event-curve" viewBox="0 0 300 2000">
        <path
          d="
            M150 0
            Q 60 300 150 600
            T 150 1200
            T 150 1800
          "
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
        />
      </svg>

      <div className="event-wrapper">
        {events.map((item, i) => (
          <div
            className={`event-block ${i % 2 === 0 ? "left" : "right"}`}
            key={i}
            style={{ top: `${260 * i}px` }}
          >
            {/* TEXT */}
            <div className="event-text">
              <p>{item.text}</p>
            </div>

            {/* IMAGE */}
            <div className="event-image-frame">
              <img src={item.src} alt="event" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EventCard;
