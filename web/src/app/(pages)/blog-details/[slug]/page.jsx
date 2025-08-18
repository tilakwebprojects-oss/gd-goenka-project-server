import BlogDetailsInner from "@/components/BlogDetailsInner";
import Breadcrumb from "@/components/Breadcrumb";
import CertificateOne from "@/components/CertificateOne";
import FooterOne from "@/components/FooterOne";
import HeaderOne from "@/components/HeaderOne";
import Animation from "@/helper/Animation";
import BlogService from "@/services/blog";

export const metadata = {
  title: "GD Goenka Healthcare",
  description:
    "GD Goenka University is one of the best universities in Delhi NCR, India offering a plethora of courses in engineering, management, MBA, fashion design, PhD, law, journalism, medical and hospitality and other. Visit our campus to know more. .",
};

const fetchBlogsDetails = async (slug)=>{
  try {
      const res = await BlogService.detail(slug);
      return res.data;

  } catch (error) {
    console.error("Error occured while fetching the blog details:",error);
  }
   
};

const page = async ({params}) => {
  const data = await fetchBlogsDetails(params.slug);
  console.log("DAta-------->",data);


  return (
    <>
     

      {/* Breadcrumb */}
      {/* <Breadcrumb title={"Blog Details"} /> */}

      {/* BlogDetailsInner */}
      <BlogDetailsInner {...{data}}/>

      {/* CertificateOne */}
      

      
    </>
  );
};

export default page;
