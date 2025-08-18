import Breadcrumb from "@/components/Breadcrumb";
import CertificateOne from "@/components/CertificateOne";
import ContactInner from "@/components/ContactInner";
import FooterOne from "@/components/FooterOne";
import HeaderOne from "@/components/HeaderOne";
import Animation from "@/helper/Animation";
import Service from "@/services/contact";

export const metadata = {
  title: "GD Goenka Healthcare",
  description:
    "GD Goenka University is one of the best universities in Delhi NCR, India offering a plethora of courses in engineering, management, MBA, fashion design, PhD, law, journalism, medical and hospitality and other. Visit our campus to know more. .",
};

const fetchContactDetails = async ()=>{
  try {
      const res = await Service
  } catch (error) {
    console.error("Error occured while fetching the Contact details:",error);
  }
}

const page = () => {
  return (
    <>
     

      {/* Breadcrumb */}
      {/* <Breadcrumb title={"Contact"} /> */}

      {/* ContactInner */}
      <ContactInner />

      {/* CertificateOne */}
      

      
    </>
  );
};

export default page;
