import BlogDetailsInner from "@/components/BlogDetailsInner";
import Breadcrumb from "@/components/Breadcrumb";
import CertificateOne from "@/components/CertificateOne";
import FooterOne from "@/components/FooterOne";
import HeaderOne from "@/components/HeaderOne";
import ProgramDetail from "@/components/programDetail";
import Animation from "@/helper/Animation";
import Service from '@/services/program';


export const metadata = {
    title: "GD Goenka Healthcare",
    description:
        "GD Goenka University is one of the best universities in Delhi NCR, India offering a plethora of courses in engineering, management, MBA, fashion design, PhD, law, journalism, medical and hospitality and other. Visit our campus to know more. .",
};

const fetchProgramDetail = async (slug) => {
    try {
        const res = await Service.detail(slug);
        return res.data;

    } catch (error) {
        console.error("Error occured while fetching the Services Detail:", error);
    }
}

const page = async ({ params }) => {
    const data = await fetchProgramDetail(params.slug)
    console.log(data)

    return (
        <>

            {/* Breadcrumb */}
            {/* <Breadcrumb title={"Program Details"} /> */}

            {/* BlogDetailsInner */}
            <ProgramDetail data={data} />

            {/* CertificateOne */}
        </>
    );
};

export default page;
