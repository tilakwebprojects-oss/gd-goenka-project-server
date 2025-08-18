import React from 'react'
import AdmissionNavbar from '@/components/admission-page/AdmisssionNavbar'

import HeroSection from '@/components/admission-page/Hero-Section';
import "@/app/admissionPage.css";
import WhyUs from '@/components/admission-page/WhyUs';
import GDGoenkaPlacements from '@/components/admission-page/Placement-Slider';
import CourseSection from '@/components/admission-page/CourseSection';
import FacilitySlider from '@/components/admission-page/Facility';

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
    location: "MORTA, GHAZIABAD",
    googleMapLink: "https://maps.app.goo.gl/AxE8dC1VeLHdBB6m8",
    phoneNumber: "+919319291003",
    ivrNumber: "+918088775505",
    email: "morta.ghaziabad@gdgoenkahealthcare.com",
  };
const Admissions = async() => {
  const testimonialData  = await fetchTestimonials();
  return (
    <>
    <AdmissionNavbar address={address}/>
    <HeroSection centerNameSelected={"Morta, Ghaziabad"} stateSelected={"Uttar Pradesh"} />
    <WhyUs/>
    <GDGoenkaPlacements/>
    <CourseSection type={"landing"} isCenter={false} centerNameSelected={"Morta, Ghaziabad"} stateSelected={"Uttar Pradesh"}/>
    <FacilitySlider/>
    {/* <OurCenters/> */}
    <VideoTestimonials/>
    <AcademicStats/>
    <TestimonialSlider testimonials={testimonialData}/>
    <AdmissionCallbackForm address={address} centerNameSelected={"Morta, Ghaziabad"} stateSelected={"Uttar Pradesh"}/>
    </>
  )
}

export default Admissions