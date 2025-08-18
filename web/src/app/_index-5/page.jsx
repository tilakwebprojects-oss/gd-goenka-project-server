import AboutOne from "@/components/AboutOne";
import AcadimicAssociation from "@/components/AcadimicAssociation";
import AwardsAchievement from "@/components/AwardsAchievement";
import BannerOne from "@/components/BannerOne";
import BlogOne from "@/components/BlogOne";
import BrandOne from "@/components/BrandOne";
import CertificateOne from "@/components/CertificateOne";
import ChooseUsOne from "@/components/ChooseUsOne";
import CounterOne from "@/components/CounterOne";
import ExploreCourseOne from "@/components/ExploreCourseOne";
import FooterOne from "@/components/FooterOne";
import HeaderOne from "@/components/HeaderOne";
import InstructorOne from "@/components/InstructorOne";
import TestimonialsOne from "@/components/TestimonialsOne";
import Animation from "@/helper/Animation";
import BlogService from "@/services/blog";
import Service from "@/services/testimonial";

export const metadata = {
  title: "GD Goenka Healthcare",
  description:
    "GD Goenka University is one of the best universities in Delhi NCR, India offering a plethora of courses in engineering, management, MBA, fashion design, PhD, law, journalism, medical and hospitality and other. Visit our campus to know more. .",
};

const fetchTestimonials= async ()=>{
  try {
      const res = await Service.list();
      return res.data;
  } catch (error) {
    console.error("Error occured while fetching the testimonials:",error);
  }
}

const fetchBlogs = async ()=>{
  try {
      const res = await BlogService.list({limit:3});
      return res.data;
  } catch (error) {
    console.error("Error occured while fetching the blogs:",error);
  }
}

const page = async () => {
  const testimonialData  = await fetchTestimonials();
  const blogList = await fetchBlogs();

  return (
    <>
      {/* HeaderOne */}
      <HeaderOne />

      {/* Animation */}
      <Animation />

      {/* BannerOne */}
      <BannerOne />

      {/* BrandOne */}
      <BrandOne />

      {/* FeaturesOne */}
      {/* <FeaturesOne /> */}

      {/* ExploreCourseOne */}
      <ExploreCourseOne />
      
      {/* AboutOne */}
      <AboutOne />

      {/* InstructorOne */}
      <InstructorOne />

      {/* CHooseUsOne */}
      <ChooseUsOne />

      {/* CounterOne */}
      <CounterOne />

      {/* TestimonialsOne */}
      <TestimonialsOne {...{testimonialData}} />

      {/* BlogOne */}
      <BlogOne blogList={blogList}/>

      <AwardsAchievement/>

      <AcadimicAssociation/>

      {/* CertificateOne */}
      

      
    </>
  );
};

export default page;
