import AboutFour from "@/components/AboutFour";
import BannerFour from "@/components/BannerFour";
import CertificateThree from "@/components/CertificateThree";
import CounterThree from "@/components/CounterThree";
import FooterOne from "@/components/FooterOne";
import FreeTrailOne from "@/components/FreeTrailOne";
import HeaderTwo from "@/components/HeaderTwo";
import HowItWorkOne from "@/components/HowItWorkOne";
import PopularTeacherOne from "@/components/PopularTeacherOne";
import ReviewOne from "@/components/ReviewOne";
import SpecialistOne from "@/components/SpecialistOne";
import TuitionTypesOne from "@/components/TuitionTypesOne";
import WorkProcessOne from "@/components/WorkProcessOne";
import Animation from "@/helper/Animation";

export const metadata = {
  title: "GD Goenka Healthcare",
  description:
    "GD Goenka University is one of the best universities in Delhi NCR, India offering a plethora of courses in engineering, management, MBA, fashion design, PhD, law, journalism, medical and hospitality and other. Visit our campus to know more. .",
};

const page = () => {
  return (
    <>
      {/* Animation */}
      <Animation />

      {/* HeaderTwo */}
      <HeaderTwo />

      {/* BannerFour */}
      <BannerFour />

      {/* TuitionTypesOne */}
      <TuitionTypesOne />

      {/* AboutFour */}
      <AboutFour />

      {/* CounterThree */}
      <CounterThree />

      {/* PopularTeacherOne */}
      <PopularTeacherOne />

      {/* WorkProcessOne */}
      <WorkProcessOne />

      {/* FreeTrailOne */}
      <FreeTrailOne />

      {/* SpecialistOne */}
      <SpecialistOne />

      {/* ReviewOne */}
      <ReviewOne />

      {/* HowItWorkOne */}
      <HowItWorkOne />

      {/* CertificateThree */}
      <CertificateThree />

      
    </>
  );
};

export default page;
