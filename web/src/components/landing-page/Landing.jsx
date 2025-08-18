import React from 'react'
import PlacementPartner from "@/components/landing-page/PlacementPartner";
import CourseTabs from "@/components/landing-page/CourseTabs";
import AcademicAssociations from "@/components/landing-page/AcademicAssociations";
import LandingNavbar from "@/components/landing-page/LandingNavbar";
import HeroSection from "@/components/landing-page/HeroSection";
import Advantages from "@/components/landing-page/Advantages";
import MediaGallery from "@/components/landing-page/MediaGallery";
import TestimonialSlider from "@/components/landing-page/TestimonialSlider";
import CallbackForm from "@/components/landing-page/CallbackForm";
import Counter from "@/components/landing-page/Counter";

const Landing = ({testimonialData, address, slides, images, videos, isCenter, centerNameSelected, stateSelected}) => {
  return (
    <div>
        <LandingNavbar address={address} />
      <HeroSection slides={slides} isCenter={isCenter} centerNameSelected ={centerNameSelected} stateSelected={stateSelected}/>
      <Counter />
      <PlacementPartner />
      <CourseTabs isCenter={isCenter} centerNameSelected ={centerNameSelected} stateSelected={stateSelected}/>
      <AcademicAssociations />
      <Advantages />
      <MediaGallery images={images} videos={videos}/>
      <TestimonialSlider {...{testimonialData}} />
      <CallbackForm address={address} isCenter={isCenter} centerNameSelected ={centerNameSelected} stateSelected={stateSelected}/>
    </div>
  )
}

export default Landing;