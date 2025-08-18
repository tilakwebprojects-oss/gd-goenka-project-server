import AboutThreeWhiteBG from "@/components/AboutThreeWhiteBG";
import AcadimicAssociation from "@/components/AcadimicAssociation";
import AwardsAchievement from "@/components/AwardsAchievement";
import BrandOne from "@/components/BrandOne";
import BrandTwo from "@/components/BrandTwo";
import Breadcrumb from "@/components/Breadcrumb";
import CounterFour from "@/components/CounterFour";
import CounterOne from "@/components/CounterOne";
import FooterOne from "@/components/FooterOne";
import HeaderOne from "@/components/HeaderOne";
import TestimonialsThree from "@/components/TestimonialsThree";
import VideoOneV2 from "@/components/VideoOneV2";
import Animation from "@/helper/Animation";
import Service from "@/services/testimonial";

export const metadata = {
  title: "GD Goenka Healthcare",
  description:
    "GD Goenka University is one of the best universities in Delhi NCR, India offering a plethora of courses in engineering, management, MBA, fashion design, PhD, law, journalism, medical and hospitality and other. Visit our campus to know more. .",
};

const fetchTestimonials = async ()=>{
  try {
      const res =await Service.list();
      return res.data;

  } catch (error) {
    console.error("Error occured while fetching testimonials:",error);
  }
}

const page = async () => {
  const testimonials =await fetchTestimonials();

  return (
    <>
      {/* Breadcrumb */}
      {/* <Breadcrumb title={"Become Our Partner"} /> */}

      {/* AboutThreeWhiteBG */}
      <AboutThreeWhiteBG />

      {/* CounterOne */}
      {/* <CounterOne /> */}
      <CounterFour />

      {/* BrandTwo */}
      <BrandOne />

      {/* VideoOneV2 */}
      <VideoOneV2 />

      {/* TestimonialsThree */}
      <TestimonialsThree {...{testimonials}}/>

      <AwardsAchievement/>

      <AcadimicAssociation/>
    </>
  );
};

export default page;
