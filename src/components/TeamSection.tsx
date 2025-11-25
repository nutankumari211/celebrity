import React, { useState } from "react";
import "./TeamSection.css";

const teams = [
  {
    id: 1,
    name: "Design Dynamos",
    members: 5,
    description: "Creative visual superheroes.",
    image: "/akash.jpg",
  },
  {
    id: 2,
    name: "Tech Titans",
    members: 8,
    description: "The tech wizards building the magic.",
    image: "/akash.jpg",
  },
  {
    id: 3,
    name: "Content Rockstars",
    members: 4,
    description: "Word artists crafting stories.",
    image: "/akash.jpg",
  },
];

const TeamSection = () => {
  const [index, setIndex] = useState(0);
  const [animating, setAnimating] = useState(false);

  const main = teams[index];
  const leftPreview = teams[(index - 1 + teams.length) % teams.length];
  const rightPreview = teams[(index + 1) % teams.length];

  const semicircleTop = 260;
  const radius = 420;
  const previewRadius = 110;

  const leftAngle = Math.PI * 0.95;
  const rightAngle = Math.PI * 0.05;

  const previews = [
    {
      image: leftPreview.image,
      x: radius * Math.cos(leftAngle),
      y: -radius * Math.sin(leftAngle),
    },
    {
      image: rightPreview.image,
      x: radius * Math.cos(rightAngle),
      y: -radius * Math.sin(rightAngle),
    },
  ];

  const nextTeam = () => {
    if (animating) return;
    setAnimating(true);

    setTimeout(() => {
      setIndex((prev) => (prev + 1) % teams.length);
      setAnimating(false);
    }, 450);
  };

  const prevTeam = () => {
    if (animating) return;
    setAnimating(true);

    setTimeout(() => {
      setIndex((prev) => (prev - 1 + teams.length) % teams.length);
      setAnimating(false);
    }, 450);
  };

  return (
    <section className="team-section">
      <div className="team-semicircle"></div>

      {/* Arc preview images */}
      <div
        className="preview-container"
        style={{ top: semicircleTop + radius - previewRadius }}
      >
        {previews.map((p, i) => (
          <div
            key={i}
            className={`preview-circle ${animating ? "preview-move" : ""}`}
            style={{
              left: `${p.x}px`,
              top: `${p.y}px`,
            }}
          >
            <img src={p.image} alt="preview" />
          </div>
        ))}
      </div>

      {/* Main image + arrows */}
      <div className="team-carousel">
        <button className="carousel-arrow" onClick={prevTeam}>
          ←
        </button>

        <div className={`team-main-image ${animating ? "morphing" : ""}`}>
          <img src={main.image} alt="team main" />
        </div>

        <button className="carousel-arrow" onClick={nextTeam}>
          →
        </button>
      </div>

      <div className="team-info">
        <div className="badge">{main.members} Members</div>
        <h2 className="team-name">{main.name}</h2>
        <p className="team-description">{main.description}</p>
      </div>
    </section>
  );
};

export default TeamSection;
