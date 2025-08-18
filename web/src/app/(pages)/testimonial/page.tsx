
import FooterFour from "@/components/FooterFour";
import HeaderThree from "@/components/headerThree/HeaderThree";
import Animation from "@/helper/Animation";
import Service from "@/services/testimonial";
import BreadcrumbTwo from "@/components/BreadcrumbTwo";
import TestimonialsFive from "@/components/TestimonialsFive";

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
      <BreadcrumbTwo title="Testimonials" />

      {/* TestimonialsOne */}
      <TestimonialsFive {...{ testimonialData }} />
    </>
  );
};

export default page;
