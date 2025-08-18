import Link from "next/link";
import ContactModal from "./ContactModal";

const CourseGridView = ({data,extra}) => {

  return (
    <section className='course-grid-view py-120'>
      <div className='container'>
        <div className='flex-between gap-16 flex-wrap mb-40'>
       {/* {  data.length>0 &&  <span className='text-neutral-500'>Showing {Math.ceil(Number(extra.page)/Number(extra.total))} of {extra.total} Results </span> } */}
          {/* <div className='flex-align gap-8'>
            <span className='text-neutral-500 flex-shrink-0'>Sort By :</span>
            <select className='form-select ps-20 pe-28 py-8 fw-semibold rounded-pill bg-main-25 border border-neutral-30 text-neutral-700'>
              <option value={1}>Newest</option>
              <option value={1}>Trending</option>
              <option value={1}>Popular</option>
            </select>
          </div> */}
        </div>
        <div className='row gy-4'>
          {
            data && data?.length>0 ?
            data?.map((course,idx)=>{
              return (
                <div key={String(idx)} className='col-lg-4 col-sm-6'>
                <div className='course-item bg-main-25 rounded-16 p-12 h-100 border border-neutral-30'>
                  <div className='course-item__thumb rounded-12 overflow-hidden position-relative'>
                    <Link href={`/course-details/${course?.slug}`} className='w-100 h-100'>
                      <img
                        src={course?.thumnailImage}
                        alt='Course Image'
                        className='course-item__img rounded-12 cover-img transition-2'
                      />
                    </Link>
                    {/* <div className='flex-align gap-8 bg-main-600 rounded-pill px-24 py-12 text-white position-absolute inset-block-start-0 inset-inline-start-0 mt-20 ms-20 z-1'>
                      <span className='text-2xl d-flex'>
                        <i className='ph ph-clock' />
                      </span>
                      <span className='text-lg fw-medium'>9h 36m</span>
                    </div> */}
                    {/* <button
                      type='button'
                      className='wishlist-btn w-48 h-48 bg-white text-main-two-600 flex-center position-absolute inset-block-start-0 inset-inline-end-0 mt-20 me-20 z-1 text-2xl rounded-circle transition-2'
                    >
                      <i className='ph ph-heart' />
                    </button> */}
                  </div>
                  <div className="course-item__content">
                  <div style={{height:"60px"}} className="mb-28">
                          <h4 >
                            <Link href={`/course-details/${course?.slug}`} className="link text-line-2 " >
                              {course?.name}
                            </Link>
                          </h4>
                          </div>
                          <div className='flex-between gap-8 flex-wrap mb-16'>
                        <div className='flex-align gap-8'>
                          <span className='text-neutral-700 text-2xl d-flex'>
                             <i className='ph-bold ph-clock' />
                          </span>
                          <span className='text-neutral-700 text-lg fw-medium'>
                           {course?.courseDuration}
                          </span>
                        </div>
                        <div className='flex-align gap-8'>
                          <span className='text-neutral-700 text-2xl d-flex'>
                          <i className='ph-bold ph-user-check' />
                          </span>
                          <span className='text-neutral-700 text-lg fw-medium'>
                          {course?.courseEligibility}
                          </span>
                        </div>
                      </div>
                      <div className='flex-between gap-8 flex-wrap'>
                        <div className='flex-align gap-4'>
                          <span className='text-2xl fw-medium text-warning-600 d-flex'>
                            <i className='ph-fill ph-star' />
                          </span>
                          <span className='text-lg text-neutral-700'>
                            {course?.rating} <span className='text-neutral-500'></span>
                            {/* <span className='text-neutral-100'>(6.4k)</span> */}
                          </span>
                        </div>
                        <div className='flex-align gap-8 ' style={{
                          // width: '120px',
                          height: '50px',
                          alignItems: 'center',
                        }}>
                           {course?.academicsLogo&& <img
                              src={course?.academicsLogo}
                              alt='GD'
                              style={{width: '60px', height: '45px', objectFit:"contain"}}
                            />}
                           {course?.academicsLogoTwo&&  <img
                              src={course?.academicsLogoTwo}
                              alt='GD'
                              style={{width: '60px', height: '45px', objectFit:"contain"}}
                            />}
                            
                        </div>
                      </div>
                        </div>
                        <div className='d-flex justify-content-center align-items-center gap-8 pt-24 border-top border-neutral-50 mt-10 border-dashed border-0'>
                          <button
                             data-bs-toggle="modal"
                            data-bs-target="#myModal"
                            className='d-flex align-items-center gap-8 text-main-600 hover-text-decoration-underline transition-1 fw-semibold'
                            tabIndex={0}
                          >
                            Enquire Now
                            <i className='ph ph-arrow-right' />
                          </button>
                        </div>
                </div>
              </div>
              )
            }) :
            <div className="d-flex flex-column align-items-center">
            <img src="/assets/images/no-data.png" width={200} height={200} className=" no-data-placeholder"/>
            <span className="text-danger font-bold">No Data Found </span>
            </div>
          }


          {/* <div className='col-lg-4 col-sm-6'>
            <div className='course-item bg-main-25 rounded-16 p-12 h-100 border border-neutral-30'>
              <div className='course-item__thumb rounded-12 overflow-hidden position-relative'>
                <Link href='/course-details' className='w-100 h-100'>
                  <img
                    src='assets/images/thumbs/course-img1.png'
                    alt='Course Image'
                    className='course-item__img rounded-12 cover-img transition-2'
                  />
                </Link>
                
              </div>
              <div className='course-item__content'>
                <div className=''>
                  <h4 className='mb-28'>
                    <Link href='/course-details' className='link text-line-2'>
                      Introduction to Digital Marketing
                    </Link>
                  </h4>
                 
                </div>
               
              </div>
            </div>
          </div>

          <div className='col-lg-4 col-sm-6'>
            <div className='course-item bg-main-25 rounded-16 p-12 h-100 border border-neutral-30'>
              <div className='course-item__thumb rounded-12 overflow-hidden position-relative'>
                <Link href='/course-details' className='w-100 h-100'>
                  <img
                    src='assets/images/thumbs/course-img1.png'
                    alt='Course Image'
                    className='course-item__img rounded-12 cover-img transition-2'
                  />
                </Link>
                
              </div>
              <div className='course-item__content'>
                <div className=''>
                  <h4 className='mb-28'>
                    <Link href='/course-details' className='link text-line-2'>
                      Introduction to Digital Marketing
                    </Link>
                  </h4>
                 
                 
                </div>
                
              </div>
            </div>
          </div> */}

        </div>
   
      </div>
      <ContactModal isButton={false} />
    </section>
  );
};

export default CourseGridView;
