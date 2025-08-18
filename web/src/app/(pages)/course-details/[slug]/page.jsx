import Breadcrumb from "@/components/Breadcrumb";
import CertificateOne from "@/components/CertificateOne";
import CourseDetails from "@/components/CourseDetails";
import CustomCourseDetail from "@/components/customCourseDetail";
import FooterOne from "@/components/FooterOne";
import HeaderOne from "@/components/HeaderOne";
import Animation from "@/helper/Animation";
import CourseService from "@/services/course";

export const metadata = {
  title: "GD Goenka Healthcare",
  description:
    "GD Goenka University is one of the best universities in Delhi NCR, India offering a plethora of courses in engineering, management, MBA, fashion design, PhD, law, journalism, medical and hospitality and other. Visit our campus to know more. .",
};

const fetchCourseDetail = async (slug)=>{
  try {
    const res = await CourseService.detail(slug);
    return res.data;
    
  } catch (error) {
    console.error("Error occured while fetching the course details:",error);
  }
}

const page = async ({params:{slug}}) => {
  const data = await fetchCourseDetail(slug);

  return (
    <>
     

      {/* Breadcrumb */}
      {/* <Breadcrumb title={data?.name} /> */}

      {/* CourseDetails */}
      <CustomCourseDetail {...{data}}/>

      {/* CertificateOne */}
      

      
    </>
  );
};

export default page;
