import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const CenterCard = ({ data }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={`/center-details/${data?.slug}`}
      className="center-card"
      style={{ position: "relative", display: "block", overflow: "hidden", borderRadius: "1.5rem" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Background Image */}
      <img
        src={data?.thumnailImage || "/about/354ed60974b2ca33fbc91f0875a507bb9dac6171.png"}
        alt={data?.name || "Center"}
        width={387}
        height={400}
        className="center-card-image"
        style={{ width: "100%", height: "400px", objectFit: "cover", display: "block" }}
      />
      {/* Overlay on hover */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#000000A3",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "end",
          alignItems: "start",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.3s",
          padding: "1.5rem",
          textAlign: "start",
        }}
      >
        <h5 style={{ fontWeight: 700, marginBottom: "0.5rem", color: "#fff" }} className="geist-500">{data?.name}</h5>
        <div style={{ fontSize: "1rem", marginBottom: "0.5rem" }} className="geist-400">
          {data?.stateDetail?.name || "Center Location" }
        </div>
        <div style={{ fontSize: "0.95rem" }} className="geist-400">
          {data?.description || "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, since the when ummy text ever since the when an unknown printer a of type and scrambled it to book."}
        </div>
      </div>
    </Link>
  );
};

export default CenterCard;