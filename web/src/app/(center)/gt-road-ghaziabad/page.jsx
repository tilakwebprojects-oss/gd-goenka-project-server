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
    location: "GT Road, Ghaziabad",
    googleMapLink: "https://maps.app.goo.gl/Wo8T6T6ZS98o7FzD8?g_st=ac",
    phoneNumber: "+917996069111",
    ivrNumber: "+917996069111",
    email: "fp.ghaziabad@gdgoenkahealthcare.com",
  };
const Admissions = async() => {
  const testimonialData  = await fetchTestimonials();
  return (
    <>
    <AdmissionNavbar address={address}/>
    <HeroSection centerNameSelected={"GT Road, Ghaziabad"} stateSelected={"Delhi"} />
    <WhyUs/>
    <GDGoenkaPlacements/>
    <CourseSection type={"landing"} isCenter={false} centerNameSelected={"GT Road, Ghaziabad"} stateSelected={"Delhi"}/>
    <FacilitySlider/>
    {/* <OurCenters/> */}
    <VideoTestimonials/>
    <AcademicStats/>
    <TestimonialSlider testimonials={testimonialData}/>
    <AdmissionCallbackForm address={address} centerNameSelected={"GT Road, Ghaziabad"} stateSelected={"Delhi"}/>
    </>
  )
}

export default Admissions