"use client";
import Image from "next/image";

import { useEffect, useState } from "react";
import QuoteIcon from "@/components/icons/QuoteIcon";
import YouTube, { YouTubeProps } from "react-youtube";

const dummyVideosData = [
  {
    id: 1,
    name: "Sarah Johnson",
    title: "Amazing Learning Experience",
    designation: "Class 10 Student",
    videoId: "XaGsPHMWuUI",
    thumbnail: "/assets/images/thumbs/video-thumb-1.jpg",
  },
  {
    id: 2,
    name: "Michael Chen",
    title: "Excellence in Education",
    designation: "Class 12 Graduate",
    videoId: "d33tC4EWyz8",
    thumbnail: "/assets/images/thumbs/video-thumb-2.jpg",
  },
  {
    id: 3,
    name: "Emily Davis",
    title: "Outstanding Support",
    designation: "Parent",
    videoId: "BsSfeBTEas8",
    thumbnail: "/assets/images/thumbs/video-thumb-3.jpg",
  },
  {
    id: 4,
    name: "David Wilson",
    title: "Career Preparation",
    designation: "Alumni",
    videoId: "HWqzFK8acvg",
    thumbnail: "/assets/images/thumbs/video-thumb-4.jpg",
  },
];

const TestimonialsFive = ({ 
  testimonialData = [], 
  franchiseData = [], 
  textsData = [], 
  videosData = dummyVideosData // Use dummy data as default
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState('students');
  const [playingVideo, setPlayingVideo] = useState(null);
  // Option set: 4, 5, 6 items per page
  const itemsPerPageOptions = [4, 5, 6];
  const [itemsPerPage, setItemsPerPage] = useState(itemsPerPageOptions[1]); // default to 5

  // Get current tab data
  const getCurrentTabData = () => {
    switch (activeTab) {
      case 'students':
        return testimonialData;
      case 'franchise':
        return videosData;
      case 'texts':
        return textsData;
      case 'videos':
        return videosData;
      default:
        return testimonialData;
    }
  };

  const currentTabData = getCurrentTabData();

  // Calculate pagination values
  const totalPages = Math.ceil((currentTabData?.length || 0) / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentTestimonials = currentTabData?.slice(startIndex, endIndex) || [];

  // Handle page change
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // Handle tab change
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setCurrentPage(1); // Reset to first page when changing tabs
    setPlayingVideo(null); // Stop any playing video when changing tabs
    
    // Set different items per page for videos tab
    if (tab === "franchise") {
      setItemsPerPage(itemsPerPageOptions[0]); // Show only 3 videos per page
    } else {
      setItemsPerPage(itemsPerPageOptions[1]); // Default 4 items for other tabs
    }
  };

  // Handle video play/pause
  const handleVideoToggle = (videoId) => {
    const videoElement = document.getElementById(`video-${videoId}`);
    if (videoElement) {
      if (playingVideo === videoId) {
        videoElement.pause();
        setPlayingVideo(null);
      } else {
        // Pause all other videos
        const allVideos = document.querySelectorAll('video');
        allVideos.forEach(video => video.pause());
        
        videoElement.play();
        setPlayingVideo(videoId);
      }
    }
  };

  // Reset to page 1 when tab data changes
  useEffect(() => {
    setCurrentPage(1);
  }, [currentTabData, activeTab]);

  // Clean up video when component unmounts
  useEffect(() => {
    return () => {
      const allVideos = document.querySelectorAll('video');
      allVideos.forEach(video => video.pause());
    };
  }, []);

  const onPlayerReady = (event) => {
    // access to player in all event handlers via event.target
    event.target.pauseVideo();
  };

  const opts = {
    height: "400",
    width: "100%",
    playerVars: {
      // https://developers.google.com/youtube/player_parameters
      autoplay: 0,
    },
  };

  return (
    <section className="testimonials py-80 position-relative z-1 overflow-hidden">
      <div className="container container--md px-32">
        <div className="mb-60">
          <div
            className=" align-items-center gx-4  justify-content-center mx-auto"
            style={{
              maxWidth: 350,
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "30px",
            }}
          >
            <button
              onClick={() => handleTabChange("students")}
              className={`w-100 mb-5 px-14 rounded-4 btn px-4 py-12 fw-semibold flex-align d-inline-flex gap-8 hover_bg_highlight wow bounceInUp fs-14 md:fs-16 ${
                activeTab === "students" ? "bg_highlight text-white" : "bg_blue"
              }`}
            >
              Students
            </button>
            <button
              onClick={() => handleTabChange("franchise")}
              className={`w-100 mb-5 px-14 rounded-4 btn px-4 py-12 fw-semibold flex-align d-inline-flex gap-8 hover_bg_highlight wow bounceInUp fs-14 md:fs-16 ${
                activeTab === "franchise"
                  ? "bg_highlight text-white"
                  : "bg_blue"
              }`}
            >
              Franchisee
            </button>
            <button
              onClick={() => handleTabChange("students")}
              className={`w-100 mb-5 px-14 rounded-4 btn px-4 py-12 fw-semibold flex-align d-inline-flex gap-8 hover_bg_highlight wow bounceInUp fs-14 md:fs-16 ${
                activeTab === "students" ? "bg_highlight text-white" : "bg_blue"
              }`}
            >
              Texts
            </button>
            <button
              onClick={() => handleTabChange("franchise")}
              className={`w-15 mb-5 px-14 rounded-4 btn px-4 py-12 fw-semibold flex-align d-inline-flex gap-8 hover_bg_highlight wow bounceInUp fs-14 md:fs-16 ${
                activeTab === "franchise"
                  ? "bg_highlight text-white"
                  : "bg_blue"
              }`}
            >
              Videos
            </button>
          </div>
        </div>
        <div className="row gy-5">
          <div className="col-lg-12">
            {/* Render content based on active tab */}
            {activeTab === "students" && (
              <div className="testimonials-itemFive row row-cols-1 row-cols-md-2 gy-5">
                {currentTestimonials?.map((testimonial, idx) => (
                  <div key={idx} className="testimonials-item ">
                    <div className="d-flex gap-18 mb-4 flex-column flex-md-row h-100">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        width={237}
                        height={303}
                        className="rounded-4  object-fit-cover mx-lg-0 mx-auto"
                      />
                      <div className="d-flex flex-column-reverse flex-md-column gap-20 justify-content-between h-lg-100">
                        <p
                          className="text-neutral-700 text-line-6 fs-14 sm:fs-14 md:fs-16"
                          data-aos="fade-left"
                          data-aos-duration={1200}
                        >
                          "{testimonial.message}"
                        </p>
                        <div className="d-flex align-items-center gap-10 justify-content-md-start justify-content-center">
                          <QuoteIcon />
                          <div>
                            <h4 className="mb-1 fs-16 sm:fs-20 md:fs-22 text_highlight">
                              {testimonial.name}
                            </h4>
                            <span className="fs-14 sm:fs-18 md:fs-20 text_heading fw-semibold">
                              {testimonial.designation}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Text testimonials layout */}
            {activeTab === "texts" && (
              <div className="text-testimonials row row-cols-1 row-cols-md-2 gy-4">
                {currentTestimonials?.map((text, idx) => (
                  <div key={idx} className="col">
                    <div className="bg-white p-30 rounded-4 shadow-sm h-100">
                      <div className="d-flex align-items-center gap-10 mb-20">
                        <QuoteIcon />
                        <div>
                          <h5 className="mb-1 fs-18 text_highlight">
                            {text.name}
                          </h5>
                          <span className="fs-14 text_heading fw-medium">
                            {text.designation}
                          </span>
                        </div>
                      </div>
                      <p className="text-neutral-700 fs-14 md:fs-16 mb-0">
                        "{text.message}"
                      </p>
                      {text.rating && (
                        <div className="d-flex align-items-center gap-5 mt-15">
                          {[...Array(5)].map((_, i) => (
                            <span
                              key={i}
                              className={`fs-16 ${
                                i < text.rating ? "text-warning" : "text-muted"
                              }`}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Video testimonials layout with actual video players */}
            {activeTab === "franchise" && (
              <div className="video-testimonials row row-cols-1 row-cols-md-2 gy-4">
                {currentTestimonials?.map((video, idx) => (
                  <div key={idx} className="col">
                    <div className="bg-white  overflow-hidden">
                      <YouTube
                        videoId={video.videoId}
                        opts={opts}
                        onReady={onPlayerReady}
                      />
                      {/* <div className="position-relative">
                      
                        <div className="position-absolute top-50 start-50 translate-middle">
                          <button
                            className="btn p-20 btn-primary rounded-circle d-flex align-items-center justify-content-center shadow-lg"
                            style={{
                              width: "60px",
                              height: "60px",
                              backgroundColor: "rgba(18, 56, 132, 0.9)",
                              border: "none",
                              transition: "all 0.3s ease",
                            }}
                            onClick={() => handleVideoToggle(video.id)}
                            onMouseEnter={(e) => {
                              e.target.style.backgroundColor =
                                "rgba(18, 56, 132, 1)";
                              e.target.style.transform = "scale(1.1)";
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.backgroundColor =
                                "rgba(18, 56, 132, 0.9)";
                              e.target.style.transform = "scale(1)";
                            }}
                          >
                            <span className="fs-20 text-white">
                              {playingVideo === video.id ? (
                                // Pause icon (two vertical bars)
                                <Image
                                  src="/assets/images/icons/pause-icon.svg"
                                  alt="Play Icon"
                                  width={34}
                                  height={42}
                                />
                              ) : (
                                // Play icon (triangle)
                                <Image
                                  src="/assets/images/icons/play-icon.svg"
                                  alt="Play Icon"
                                  width={34}
                                  height={42}
                                />
                              )}
                            </span>
                          </button>
                        </div>

                        {video.duration && (
                          <div
                            className="position-absolute bottom-0 end-0 m-10 px-8 py-4 rounded-2"
                            style={{
                              backgroundColor: "rgba(0, 0, 0, 0.7)",
                              color: "white",
                              fontSize: "12px",
                              fontWeight: "500",
                            }}
                          ></div>
                        )}
                      </div> */}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Empty state */}
            {currentTestimonials?.length === 0 && (
              <div className="text-center py-60">
                <div className="fs-48 mb-20">📝</div>
                <h4 className="text_heading mb-15">
                  No {activeTab} testimonials available
                </h4>
                <p className="text-neutral-700 fs-16">
                  Check back later for more content in this section.
                </p>
              </div>
            )}

            {/* Custom Pagination Controls */}
            {totalPages > 1 && (
              <div className="pagination-wrapper mt-80 d-flex justify-content-center">
                <div className="d-flex align-items-center gap-5">
                  {/* Previous Button */}
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    aria-label="Previous page"
                    style={{
                      width: "40px",
                      height: "40px",
                      border: "1px solid #ddd",
                      borderRadius: "8px",
                      backgroundColor: currentPage === 1 ? "#fff" : "white",
                      color: currentPage === 1 ? "#6E6C6C" : "#666",
                      cursor: currentPage === 1 ? "not-allowed" : "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "16px",
                      fontWeight: "bold",
                      transition: "all 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      if (currentPage !== 1) {
                        e.target.style.backgroundColor = "#f5f5f5";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (currentPage !== 1) {
                        e.target.style.backgroundColor = "white";
                      }
                    }}
                  >
                    ‹
                  </button>

                  {/* Page Numbers */}
                  {Array.from({ length: totalPages }, (_, i) => {
                    const pageNumber = i + 1;
                    const isActive = currentPage === pageNumber;

                    return (
                      <button
                        key={pageNumber}
                        onClick={() => handlePageChange(pageNumber)}
                        aria-label={`Page ${pageNumber}`}
                        style={{
                          width: "40px",
                          height: "40px",
                          border: isActive
                            ? "1px solid #123884"
                            : "1px solid #ddd",
                          borderRadius: "8px",
                          backgroundColor: isActive ? "#123884" : "white",
                          color: isActive ? "white" : "#666",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "14px",
                          fontWeight: isActive ? "bold" : "normal",
                          margin: "0 1px",
                          transition: "all 0.2s ease",
                        }}
                        onMouseEnter={(e) => {
                          if (!isActive) {
                            e.target.style.backgroundColor = "#f5f5f5";
                            e.target.style.borderColor = "#bbb";
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isActive) {
                            e.target.style.backgroundColor = "white";
                            e.target.style.borderColor = "#ddd";
                          }
                        }}
                      >
                        {pageNumber}
                      </button>
                    );
                  })}

                  {/* Next Button */}
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    aria-label="Next page"
                    style={{
                      width: "40px",
                      height: "40px",
                      border: "1px solid #ddd",
                      borderRadius: "8px",
                      backgroundColor:
                        currentPage === totalPages ? "#fff" : "white",
                      color: currentPage === totalPages ? "#6E6C6C" : "#666",
                      cursor:
                        currentPage === totalPages ? "not-allowed" : "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "16px",
                      fontWeight: "bold",
                      transition: "all 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      if (currentPage !== totalPages) {
                        e.target.style.backgroundColor = "#f5f5f5";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (currentPage !== totalPages) {
                        e.target.style.backgroundColor = "white";
                      }
                    }}
                  >
                    ›
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsFive;