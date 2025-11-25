import React, { useState } from "react";
import "./PhotosVideosSection.css";

const PhotosVideosSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"photos" | "videos">("photos");

  return (
    <section className="pv-section">

      {/* Filled semicircle - using CSS background */}
      <div className="pv-semicircle" aria-hidden></div>

      {/* Tabs */}
      <div className="pv-tabs" role="tablist" aria-label="Photos and Videos">
        <button
          role="tab"
          aria-selected={activeTab === "photos"}
          className={`pv-tab ${activeTab === "photos" ? "active" : ""}`}
          onClick={() => setActiveTab("photos")}
        >
          Photos
        </button>
        <button
          role="tab"
          aria-selected={activeTab === "videos"}
          className={`pv-tab ${activeTab === "videos" ? "active" : ""}`}
          onClick={() => setActiveTab("videos")}
        >
          Videos
        </button>
      </div>

      {/* Media cards - two rows to mimic the screenshot: top row has circular portraits mixed with squares */}
      <div className="pv-media-row" role="region" aria-label={activeTab === "photos" ? "Photos" : "Videos"}>
        <div className="pv-card circular">
          <img src="/akash.jpg" alt="Portrait 1" className="pv-card-img" />
        </div>

        <div className="pv-card">
          <img src="/akash.jpg" alt="Portrait 2" className="pv-card-img" />
        </div>

        <div className="pv-card circular">
          <img src="/akash.jpg" alt="Portrait 3" className="pv-card-img" />
        </div>

        <div className="pv-card">
          <img src="/akash.jpg" alt="Portrait 4" className="pv-card-img" />
        </div>
      </div>

      <div className="pv-media-row" style={{ marginTop: 24 }}>
        <div className="pv-card">
          <img src="/akash.jpg" alt="Portrait 5" className="pv-card-img" />
        </div>

        <div className="pv-card">
          <img src="/akash.jpg" alt="Portrait 6" className="pv-card-img" />
        </div>

        <div className="pv-card">
          <img src="/akash.jpg" alt="Portrait 7" className="pv-card-img" />
        </div>

        <div className="pv-card">
          <img src="/akash.jpg" alt="Portrait 8" className="pv-card-img" />
        </div>
      </div>
    </section>

  );
};

export default PhotosVideosSection;
