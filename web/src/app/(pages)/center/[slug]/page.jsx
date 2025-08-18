import Breadcrumb from "@/components/Breadcrumb";
import CertificateOne from "@/components/CertificateOne";
import FooterOne from "@/components/FooterOne";
import HeaderOne from "@/components/HeaderOne";
import CenterDetailsInner from "@/components/ProductsDetailsInner";
import ProductsDetailsInner from "@/components/ProductsDetailsInner";
import Animation from "@/helper/Animation";
import Service from '@/services/center';


export const metadata = {
  title: "GD Goenka Healthcare",
  description:
    "GD Goenka University is one of the best universities in Delhi NCR, India offering a plethora of courses in engineering, management, MBA, fashion design, PhD, law, journalism, medical and hospitality and other. Visit our campus to know more. .",
};

const fetchDetail = async (slug) => {
  try {
    const res = await Service.detail(slug);
    return res.data;

  } catch (error) {
    console.error("Error occured while fetching the Services Detail:", error);
  }
}

const page = async ({ params }) => {

  const data = await fetchDetail(params.slug)
  // console.log(data,"center")
  return (
    <>
     

      {/* Breadcrumb */}
      {/* <Breadcrumb title={"Center Details"} /> */}

      {/* ProductsDetailsInner */}
      <CenterDetailsInner data={data} />

      {/* CertificateOne */}
      

      
    </>
  );
};

export default page;
