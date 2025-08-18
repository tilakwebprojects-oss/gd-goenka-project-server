import AboutTwo from "@/components/AboutTwo";
import BannerTwo from "@/components/BannerTwo";
import CategoryOne from "@/components/CategoryOne";
import CertificateTwo from "@/components/CertificateTwo";
import ExploreCourseTwo from "@/components/ExploreCourseTwo";
import FaqOne from "@/components/FaqOne";
import FeaturesTwo from "@/components/FeaturesTwo";
import FooterTwo from "@/components/FooterTwo";
import HeaderOne from "@/components/HeaderOne";
import InfoSectionOne from "@/components/InfoSectionOne";
import JoinCommunityOne from "@/components/JoinCommunityOne";
import TestimonialsTwo from "@/components/TestimonialsTwo";
import Animation from "@/helper/Animation";

export const metadata = {
  title: "GD Goenka Healthcare",
  description:
    "GD Goenka University is one of the best universities in Delhi NCR, India offering a plethora of courses in engineering, management, MBA, fashion design, PhD, law, journalism, medical and hospitality and other. Visit our campus to know more. .",
};

const page = () => {
  return (
    <>
      {/* HeaderOne */}
      <HeaderOne />

      {/* Animation */}
      <Animation />

      {/* BannerTwo */}
      <BannerTwo />

      {/* InfoSectionOne */}
      <InfoSectionOne />

      {/* CategoryOne */}
      <CategoryOne />

      {/* AboutTwo */}
      <AboutTwo />

      {/* FeaturesTwo */}
      <FeaturesTwo />

      {/* CertificateTwo */}
      <CertificateTwo />

      {/* ExploreCourseTwo */}
      <ExploreCourseTwo />

      {/* TestimonialsTwo */}
      <TestimonialsTwo />

      {/* JoinCommunityOne */}
      <JoinCommunityOne />

      {/* FaqOne */}
      <FaqOne />

      {/* FooterTwo */}
      <FooterTwo />
    </>
  );
};

export default page;
