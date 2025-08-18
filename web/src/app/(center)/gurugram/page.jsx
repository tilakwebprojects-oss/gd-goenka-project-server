import Image from "next/image";
import Link from "next/link";
import React from "react";
import CounterOne from "@/components/CounterOne";
import BrandOne from "@/components/BrandOne";
import PlacementPartner from "@/components/landing-page/PlacementPartner";
import CourseTabs from "@/components/landing-page/CourseTabs";
import AcademicAssociations from "@/components/landing-page/AcademicAssociations";
import LandingNavbar from "@/components/landing-page/LandingNavbar";
import HeroSection from "@/components/landing-page/HeroSection";
import "@/app/LandingPage.css";
import Advantages from "@/components/landing-page/Advantages";
import MediaGallery from "@/components/landing-page/MediaGallery";
import TestimonialSlider from "@/components/landing-page/TestimonialSlider";
import CallbackForm from "@/components/landing-page/CallbackForm";
import Counter from "@/components/landing-page/Counter";
import TestimonialService from "@/services/testimonial";
import Landing from "@/components/landing-page/Landing";


const fetchTestimonials = async () => {
  try {
    const res = await TestimonialService.list();
    return res.data;
  } catch (error) {
    console.error("Error occured while fetching the testimonials:", error);
  }
};

const LandingGurugram = async () => {
  const testimonialData = await fetchTestimonials();

  const address = {
    location: "GURUGRAM, HARYANA",
    googleMapLink: "https://maps.app.goo.gl/ejk64pSst8kgzqB3A",
    phoneNumber: "+918103004488",
    email: "gurgaon.haryana@gdgoenkahealthcare.com",
  };
  //slides data for hero section
  const slides = {
    heading: "Shaping The Future Of Healthcare Through Education",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    bg: [
       "/assets/images/admission-page/banner-1.jpg ",
        "/assets/images/admission-page/banner-2.png ",
        "/assets/images/admission-page/banner-3.jpg ",
        "/assets/images/admission-page/banner-4.jpg ",
    ],
  };

  //Images and videos for aMedia gallery

  const images = [
    {
      src: "/assets/images/landing-page/gallery1.png",
      width: 590,
      height: 260,
    },
    {
      src: "/assets/images/landing-page/gallery2.png",
      width: 285,
      height: 260,
    },
    {
      src: "/assets/images/landing-page/gallery3.jpg",
      width: 285,
      height: 260,
    },
    {
      src: "/assets/images/landing-page/gallery4.jpg",
      width: 285,
      height: 260,
    },
    {
      src: "/assets/images/landing-page/gallery5.jpg",
      width: 285,
      height: 260,
    },
    {
      src: "/assets/images/landing-page/gallery6.png",
      width: 590,
      height: 260,
    },
  ];

  const videos = [
    // "/assets/course-video-1.mp4",
     "/assets/course-video-2.mp4", 
     "/assets/course-video-3.mp4"
    ];
  return (
    <>
      <Landing {...{ testimonialData, address, slides, images, videos,}} isCenter={false} centerNameSelected={"Gurugram"} stateSelected={"Haryana"}/>
    </>
  );
};

export default LandingGurugram;
