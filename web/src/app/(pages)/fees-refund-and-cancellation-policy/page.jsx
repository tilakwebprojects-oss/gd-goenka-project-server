import Breadcrumb from "@/components/Breadcrumb";
import CertificateOne from "@/components/CertificateOne";
import FeesRefund from "@/components/FeesRefund";
import FooterOne from "@/components/FooterOne";
import HeaderOne from "@/components/HeaderOne";
import PrivacyPolicyInner from "@/components/PrivacyPolicyInner";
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
      {/* <Breadcrumb title={"Fees Refund and Cancellation Policy"} /> */}

      {/* PrivacyPolicyInner */}
      <FeesRefund />

      {/* CertificateOne */}
      

      
    </>
  );
};

export default page;
