"use client";
import React from "react";
import { useState, useEffect } from "react";
import { MapPin, MessageSquareText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const whatsappNumber = "+919599554397"

const AdmissionNavbar = ({ address, isCenter=true, }) => {
  const [showNavbarTop, setShowNavbarTop] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY && window.scrollY > 50) {
        setShowNavbarTop(false);
      } else {
        setShowNavbarTop(true);
      }
      setLastScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);
  return (
    <header>
      <div className={`navbar-top ${showNavbarTop ? "visible" : "hidden"}`}>
        <div className="navbar-inner">Get Upto 20% Scholarship</div>
      </div>

      <nav
        className={`admission-navbar ${
          showNavbarTop ? "navbar-top-visible" : ""
        }`}
      >
        <div className="admission-navbar-logo">
          <Link href="/">
            <Image
              src="/assets/images/admission-page/navbar-logo.svg"
              alt="Logo"
              width={184}
              height={64}
            />
          </Link>
        </div>
        {/* Show location anchor only if isCenter is true */}
        <div className="d-flex align-items-center gap-20">
        {isCenter && (
          <a
            className='location'
            style={{ color: "#fff", textDecoration: "none", cursor: "pointer" }}
            href={address?.googleMapLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin style={{color: "#b1a346"}}/> {address?.location}
          </a>
        )}
        <a
          href={`https://wa.me/${address?.phoneNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="chat-btn"
        >
          Chat With Us
        </a>
        <a
          href={`https://wa.me/${address?.phoneNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="chat-btn-phn"
        >
          <MessageSquareText className="phone-ring chat-btn-phn" />
        </a>
        </div>
      </nav>
    </header>
  );
};

export default AdmissionNavbar;
