"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import styles from "./buildCareer.scss";
import PlacementParteners from "../PlacementPartners";

export default function BuildCareer() {
  const [expandedItems, setExpandedItems] = useState(null);

  const toggleExpanded = (index) => {
    setExpandedItems((prev) =>
      prev === index ? null : index
    );
  };

  const placementItems = [
    {
      title: "30+ Years of Group Legacy",
      description:
        "Access to exclusive job opportunities in top medical institutions.",
    },
    {
      title: "99% Placement Success",
      description:
        "Comprehensive career guidance and job placement support for all students.",
    },
    {
      title: " 80+ Centres Across India",
      description:
        "Industry connections and networking opportunities with leading healthcare providers.",
    },
    {
      title: "200+ Industry Collaborations",
      description:
        "Continuous support throughout your career journey in healthcare.",
    },
  ];

  return (
    <div className="healthcareSection position-relative overflow-hidden">
      <div className="mainContent">
        {/* Left Image Section */}
        <div className="imageSection">
          <Image
            src="/assets/images/buidling-career/building-career.jpg"
            alt="Medical students studying"
            className="heroImage"
            width={681}
            height={648}
          />
          <PlacementParteners />
        </div>

        {/* Right Statistics Section */}
        <div className="statsSection">
          {/* Center Content Section */}
          <div className="contentSection">
            <div className="headingGroup">
              <h1 className="mainHeading text-center text-md-start">
                Building <span className="d-sm-block"> Career. {"  "} </span>
                <span className="shapingText d-sm-block d-inline">
                  {" "}
                  shaping <span className="d-sm-block"> Futures. </span>
                </span>
              </h1>
            </div>

            <div className="description">
              <p className="text-center text-md-start">
                GD Goenka Healthcare is the pathway for the aspiring allied
                healthcare professionals, crafted into a skilled healthcare
                expert.
              </p>
            </div>
          </div>

          <div className="placementList">
            <div className="placementStats text-center text-md-start">
              <div className="statsNumber">10K+</div>
              <div className="statsLabel uppercase">Learners Across India</div>
            </div>
            <div className="placementItem-list">
              {placementItems.map((item, index) => (
                <div key={index} className="placementItem">
                  <button
                    className="placementHeader"
                    onClick={() => toggleExpanded(index)}
                    aria-expanded={expandedItems === index}
                    aria-controls={`placement-content-${index}`}
                  >
                    <span>{item.title}</span>
                    <ChevronDown
                      className={`${"chevron"} ${
                        expandedItems === index ? "expanded" : ""
                      }`}
                    />
                  </button>
                  {expandedItems === index && (
                    <div
                      className="placementContent"
                      id={`placement-content-${index}`}
                    >
                      <p>{item.description}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="placementPartnersSection">
        <PlacementParteners />
      </div>
    </div>
  );
}
