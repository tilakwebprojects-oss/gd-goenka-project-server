import AboutFive from "@/components/AboutFive";
import AcadimicAssociationTwo from "@/components/AcadimicAssociationTwo";
import AwardsAchievementTwo from "@/components/AwardsAchievemenTwo";
import BannerFive from "@/components/BannerFive";


import ChooseUsThree from "@/components/ChooseUsThree";
import CounterFour from "@/components/CounterFour";
import ExploreCourseThree from "@/components/ExploreCourseThree";
import FacilitiesSlider from "@/components/FacilitiesSlider";
import TestimonialsFour from "@/components/TestimonialsFour";
import Animation from "@/helper/Animation";
import BlogService from "@/services/blog";
import Service from "@/services/testimonial";
import BuildCareer from "@/components/buildCareer/BuildCareer";
import PlacementPartners from "@/components/PlacementPartners";
import AboutSlider from "@/components/about/AboutSlider";

export const metadata = {
  title: "GD Goenka Healthcare",
  description:
    "GD Goenka University is one of the best universities in Delhi NCR, India offering a plethora of courses in engineering, management, MBA, fashion design, PhD, law, journalism, medical and hospitality and other. Visit our campus to know more. .",
};

const fetchTestimonials = async () => {
  try {
    const res = await Service.list();
    return res.data;
  } catch (error) {
    console.error("Error occured while fetching the testimonials:", error);
  }
};


const page = async () => {
  const testimonialData = await fetchTestimonials();

  return (
    <>

      {/* Animation */}
      <Animation />

      {/* BannerOne */}
      <BannerFive />

      {/* ExploreCourseThree */}
      <ExploreCourseThree />

      {/* AboutFive */}
      <AboutFive />

      <AboutSlider />

      <BuildCareer />
      
      {/* CHooseUsOne */}
      <ChooseUsThree />

      <FacilitiesSlider />
      {/* TestimonialsOne */}
      <TestimonialsFour {...{ testimonialData }} />

      {/* CounterFour */}
      <CounterFour />

      {/* AwardsAchievementTwo */}
      <AwardsAchievementTwo />

      {/* AcadimicAssociationTwo */}
      <AcadimicAssociationTwo />

      {/* BlogThree */}
      

      {/* CertificateFive */}
      
    </>
  );
};

export default page;
