import Breadcrumb from "@/components/Breadcrumb";
import CertificateOne from "@/components/CertificateOne";
import CourseGridView from "@/components/CourseGridView";
import FooterOne from "@/components/FooterOne";
import HeaderOne from "@/components/HeaderOne";
import Animation from "@/helper/Animation";
import CourseService from "@/services/course";

export const metadata = {
  title: "GD Goenka Healthcare",
  description:
    "GD Goenka University is one of the best universities in Delhi NCR, India offering a plethora of courses in engineering, management, MBA, fashion design, PhD, law, journalism, medical and hospitality and other. Visit our campus to know more. .",
};



const page = async ({searchParams}) => {
  const fetchCoursesList = async (categoryIds) => {
    try {
      const res = await CourseService.list({ categoryIds });
      return res;
    } catch (error) {
      console.error("Error occured while fetching the courses list:", error);
    }
  };
  const courseListData = await fetchCoursesList(searchParams.category);

  
  return (
    <>
     

      {/* Breadcrumb */}
      {/* <Breadcrumb title={searchParams.name} /> */}

      {/* CourseGridView */}
      <CourseGridView {...{data:courseListData.data,extra:courseListData.extra}} />

      {/* CertificateOne */}
      

      
    </>
  );
};

export default page;
