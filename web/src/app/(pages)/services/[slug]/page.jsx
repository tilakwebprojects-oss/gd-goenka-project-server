import BlogDetailsInner from '@/components/BlogDetailsInner';
import Breadcrumb from '@/components/Breadcrumb';
import CertificateFour from '@/components/CertificateFour';
import FooterOne from '@/components/FooterOne';
import HeaderOne from '@/components/HeaderOne';
import Animation from '@/helper/Animation';
import Service from '@/services/service';
import Link from 'next/link';

export const metadata = {
  title: "GD Goenka Healthcare",
  description:
    "GD Goenka University is one of the best universities in Delhi NCR, India offering a plethora of courses in engineering, management, MBA, fashion design, PhD, law, journalism, medical and hospitality and other. Visit our campus to know more. .",
};

const fetchServicesDetail = async (slug) => {
  try {
    const res = await Service.detail(slug);
    return res.data;

  } catch (error) {
    console.error("Error occured while fetching the Services Detail:", error);
  }
}


const page = async ({ params }) => {

  const data = await fetchServicesDetail(params.slug)

  console.log(data)

  return (
    <div>
      {/* <Breadcrumb title={data?.title} /> */}
      <div className="container" style={{marginTop:"50px"}}>
        <div className="row">
          {/* Content Section */}
          <div className="col-lg-8 col-md-8">
            <div className="mb-4">
              <h2 className="mb-3">{data?.title}</h2>
              <div dangerouslySetInnerHTML={{ __html: data?.description }}></div>
            </div>
          </div>

          {/* Sticky Image Section */}
          <div className="col-lg-4 col-md-4">
            <div className="sticky-top" style={{ top: "101px",zIndex:0}}>
              <img src={data?.thumbnailImgUrl} alt="" className="img-fluid rounded shadow py-5 my-md-0 my-4" />
            </div>
          </div>
        </div>
      </div>
      {data?.programsDetails.length > 1 && <ProgramList {...{ data: data?.programsDetails }} />}
    </div>
  )
}

export default page;



function ProgramList(data) {

  console.log(data)
  return (
    <>
      <section className='course-grid-view py-120'>
        <div className='container'>
          <div className="section-heading text-center my-5 py-5"><h2 className="mb-24 wow bounceIn" >Programs</h2></div>
          <div className='row gy-4'>
            {
              data?.data?.map((item, idx) => {
                return (
                  <div key={String(idx)} className='col-lg-4 col-sm-6'>
                    <div className='course-item bg-main-25 rounded-16 p-12 h-100 border border-neutral-30'>
                      <div className='course-item__thumb rounded-12 overflow-hidden position-relative'>
                        <Link href={`/program/${item.slug}`} className='w-100 h-100'>
                          <img
                            src={item.thumbnailImgUrl}
                            alt='Course Image'
                            className='course-item__img rounded-12 cover-img transition-2'
                          />
                        </Link>
                      </div>
                      <div className='course-item__content'>
                        <div className=''>
                          <h4 className='mb-28'>
                            <Link href={`/program/${item.slug}`} className='link text-line-2'>
                              {item.title}
                            </Link>
                          </h4>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })
            }

          </div>

        </div>
      </section>
    </>
  )
}
