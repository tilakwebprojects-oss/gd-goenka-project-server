"use client";
import { useState, useRef } from "react";
import Image from "next/image";

const MediaGallery = ({ images, videos }) => {
  const [activeTab, setActiveTab] = useState("images");
  const videoRefs = useRef([]);

  const handlePlay = (idx) => {
    videoRefs.current.forEach((video, i) => {
      if (video && i !== idx) {
        video.pause();
        video.currentTime = 0;
      }
    });
  };

  return (
    <section className="media-section">
      <div className="container text-center">
        <h2 className="main-heading">
          Capturing The Heartbeat Of{" "}
          <span className="bold-orange">Knowledge & Care</span>
        </h2>
        <div className="media-tabs">
          <button
            className={`media-tab ${activeTab === "images" ? "active" : ""}`}
            onClick={() => setActiveTab("images")}
          >
            IMAGES
          </button>
          <button
            className={`media-tab ${activeTab === "videos" ? "active" : ""}`}
            onClick={() => setActiveTab("videos")}
          >
            VIDEOS
          </button>
        </div>
        <div className="media-grid">
          {activeTab === "images" && (
            <>
              {images.map((img, idx) => (
                <div className={`media-item${idx + 1}`} key={idx}>
                  <Image
                    src={img.src}
                    alt={`Media ${idx + 1}`}
                    width={img.width}
                    height={img.height}
                    className="media-img"
                    style={{ objectFit: "cover", width: "100%", height: "260px" }}
                  />
                </div>
              ))}
            </>
          )}
          {activeTab === "videos" && (
            <>
              {videos.map((videoSrc, idx) => (
                <div className="media-item" key={idx}>
                  <div className="video-wrapper" style={{ width: "100%", height: "260px" }}>
                    <video
                      controls
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      ref={el => (videoRefs.current[idx] = el)}
                      onPlay={() => handlePlay(idx)}
                    >
                      <source src={videoSrc} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default MediaGallery;