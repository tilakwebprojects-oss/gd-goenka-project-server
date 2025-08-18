import React from 'react'
import { Phone } from "lucide-react";
import Image from 'next/image';
import Link from 'next/link';



const LandingNavbar = ({ address }) => {
  return (
    <div>
      <nav className="landing-navbar">
        <div className="landing-navbar-logo">
          <Link href="/">
            <Image src="/landing-logo.png" alt="Logo" width={258} height={67} />
          </Link>
        </div>
        <div className='d-flex align-items-center gap-20'>
          <a
            className='location'
            style={{ color: "#123985", textDecoration: "none", cursor: "pointer" }}
            href={address?.googleMapLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="/assets/images/landing-page/location.svg" alt="" width={'14px'} /> {address?.location}
          </a>
          <a href={`tel:${address?.phoneNumber}`} className="landing-navbar-call-btn">
            <img src="/assets/images/landing-page/phone.svg" alt="" width={'14px'} /> CALL US
          </a>
        </div>
        <a href={`tel:${address?.phoneNumber}`} className="landing-navbar-phone-btn">
          <Phone className="landing-navbar-phone-icon phone-ring" />
        </a>
      </nav>
    </div>
  )
}

export default LandingNavbar