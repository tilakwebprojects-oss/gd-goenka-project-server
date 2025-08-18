import Breadcrumb from "@/components/Breadcrumb";
import CertificateOne from "@/components/CertificateOne";
import FooterOne from "@/components/FooterOne";
import HeaderOne from "@/components/HeaderOne";
import SubscriptionPlanOne from "@/components/SubscriptionPlanOne";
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
      {/* <Breadcrumb title={"Subscription Plan"} /> */}

      {/* SubscriptionPlanOne */}
      <SubscriptionPlanOne />

      {/* CertificateOne */}
      

      
    </>
  );
};

export default page;
