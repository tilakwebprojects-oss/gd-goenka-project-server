import Breadcrumb from "@/components/Breadcrumb";
import CertificateOne from "@/components/CertificateOne";
import FooterOne from "@/components/FooterOne";
import HeaderOne from "@/components/HeaderOne";
import InstructorAllTwo from "@/components/InstructorAllTwo";
import Animation from "@/helper/Animation";

export const metadata = {
  title: "GD Goenka Healthcare",
  description:
    "GD Goenka University is one of the best universities in Delhi NCR, India offering a plethora of courses in engineering, management, MBA, fashion design, PhD, law, journalism, medical and hospitality and other. Visit our campus to know more. .",
};

const page = () => {
  return (
    <>
     

      {/* Breadcrumb */}
      {/* <Breadcrumb title={"Instructors 02"} /> */}

      {/* InstructorAllTwo */}
      <InstructorAllTwo />

      {/* CertificateOne */}
      

      
    </>
  );
};

export default page;
