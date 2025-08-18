import React from 'react'
import AdmissionNavbar from '@/components/admission-page/AdmisssionNavbar'

import HeroSection from '@/components/admission-page/Hero-Section';
import "@/app/admissionPage.css";
import WhyUs from '@/components/admission-page/WhyUs';
import GDGoenkaPlacements from '@/components/admission-page/Placement-Slider';
import CourseSection from '@/components/admission-page/CourseSection';
import FacilitySlider from '@/components/admission-page/Facility';
import CenterList from '@/components/CenterList';
import OurCenters from '@/components/admission-page/OurCenters';
import AcademicStats from '@/components/admission-page/AcademicAssociations';
import TestimonialSlider from '@/components/admission-page/TestimonialSlider';
import AdmissionCallbackForm from '@/components/admission-page/AdmissionCallbackForm';
import Service from '@/services/testimonial';
import VideoTestimonials from '@/components/admission-page/VideoTestimonials';

const fetchTestimonials= async ()=>{
  try {
      const res = await Service.list();
      return res.data;
  } catch (error) {
    console.error("Error occured while fetching the testimonials:",error);
  }
}
const address = {
    location: "JAMMU",
    googleMapLink: "https://maps.app.goo.gl/oKpD5QtnX5Pv9Qna8",
    phoneNumber: "+919070823331",
    ivrNumber: "+917290093064",
    email: "jammu.jk@gdgoenkahealthcare.com",
  };
const Admissions = async() => {
  const testimonialData  = await fetchTestimonials();
  return (
    <>
    <AdmissionNavbar address={address}/>
    <HeroSection centerNameSelected={"Jammu"} stateSelected={"Jammu & Kashmir"} />
    <WhyUs/>
    <GDGoenkaPlacements/>
    <CourseSection type={"landing"} isCenter={false} centerNameSelected={"Jammu"} stateSelected={"Jammu & Kashmir"}/>
    <FacilitySlider/>
    {/* <OurCenters/> */}
    <VideoTestimonials/>
    <AcademicStats/>
    <TestimonialSlider testimonials={testimonialData}/>
    <AdmissionCallbackForm address={address} centerNameSelected={"Jammu"} stateSelected={"Jammu & Kashmir"}/>
    </>
  )
}

export default Admissions