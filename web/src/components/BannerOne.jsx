import Link from "next/link";
import ContactModal from "./ContactModal";

const BannerOne = () => {
  return (
    <section className='banner py-80 position-relative overflow-hidden'>
      <img
        src='assets/images/elements/Vector (5).png'
        alt=''
        className='shape one animation-rotation '
        width={100}
      />
      <img
        src='assets/images/elements/Vector (6).png'
        alt=''
        className='shape two animation-scalation'
        
      />
      {/* <img
        src='assets/images/shapes/shape3.png'
        alt=''
        className='shape three animation-walking'
      /> */}
      <img
        src='assets/images/shapes/shape2.png'
        alt=''
        className='shape four animation-scalation'
      />
      <img
        src='assets/images/elements/Group 3.png'
        alt=''
        className='shape five animation-walking'
        width={45}

      />
      <div className='container'>
        <div className='row gy-5 align-items-center'>
          <div className='col-xl-6 homemargin'>
            <div className='banner-content pe-md-4'>
              <div className='flex-align gap-8 mb-16' data-aos='fade-down'>
                <span className='w-8 h-8 bg-main-600 rounded-circle' />
                <h5 className='text-main-600 mb-0'>
                  {" "}
                  Your Dreams, Our Dedication
                </h5>
              </div>
              <h1 className='display2 mb-24 wow bounceInLeft homeHeading'>
              Shaping the
                <span
                  className='text-main-two-600 wow bounceInRight'
                  data-wow-duration='2s'
                  data-wow-delay='.5s'
                >
                   Healthcare
                </span>
                {" "}Heroes of {" "}
                <span
                  className='text-main-600 wow bounceInUp'
                  data-wow-duration='1s'
                  data-wow-delay='.5s'
                >
                  Tomorrow
                </span>
              </h1>
              <p className='text-neutral-500  wow bounceInUp'>
              Welcome to GD Goenka Healthcare where we empower Future Healthcare Professionals with Quality Education, Industry Expertise, and Career Opportunities.

              </p>
              <div className='buttons-wrapper flex-align flex-wrap gap-24 mt-40'>
                <ContactModal/>
                {/* <Link
                  href='/course'
                  className='btn btn-main rounded-pill flex-align gap-8'
                  data-aos='fade-right'
                >
                  Browse Courses
                  <i className='ph-bold ph-arrow-up-right d-flex text-lg' />
                </Link> */}
                <Link
                  href='/about'
                  className='btn btn-outline-main rounded-pill flex-align gap-8'
                  data-aos='fade-left'
                >
                  About Us
                  <i className='ph-bold ph-arrow-up-right d-flex text-lg' />
                </Link>
              </div>
            </div>
          </div>
          <div className='col-xl-6'>
            <div className='banner-thumb position-relative'>
              <img
                src='assets/images/thumbs/Hero section.jpg'
                alt=''
                className='banner-thumb__img rounded-12 wow bounceIn'
                data-wow-duration='3s'
                data-wow-delay='.5s'
                data-tilt=''
                data-tilt-max={12}
                data-tilt-speed={500}
                data-tilt-perspective={5000}
                data-tilt-full-page-listening=''
                data-tilt-scale='1.02'
              />
              <img
                src='assets/images/elements/Group 4.png'
                alt=''
                className='curve-arrow position-absolute'
                width={70}
              />
              <div
                className='banner-box one px-24 py-12 rounded-12 bg-white fw-medium box-shadow-lg d-inline-block'
                data-aos='fade-down'
              >
                <span className='text-main-600'>10K+</span> Enrolled Students
                <div className='enrolled-students mt-12'>
                  <img
                    src='/enrolled-students/BRANDING3.png'
                    alt=''
                    className='w-48 h-48 rounded-circle object-fit-cover transition-2'
                  />
                  <img
                    src='/enrolled-students/BRANDING4.png'
                    alt=''
                    className='w-48 h-48 rounded-circle object-fit-cover transition-2'
                  />
                  <img
                    src='/enrolled-students/BRANDING5.png'
                    alt=''
                    className='w-48 h-48 rounded-circle object-fit-cover transition-2'
                  />
                  <img
                    src='/enrolled-students/BRANDING6.png'
                    alt=''
                    className='w-48 h-48 rounded-circle object-fit-cover transition-2'
                  />
                  <img
                    src='/enrolled-students/BRANDING7.png'
                    alt=''
                    className='w-48 h-48 rounded-circle object-fit-cover transition-2'
                  />
                  <img
                    src='/enrolled-students/BRANDING8.png'
                    alt=''
                    className='w-48 h-48 rounded-circle object-fit-cover transition-2'
                  />
                </div>
              </div>
              <div
                className='banner-box two px-24 py-12 rounded-12 bg-white fw-medium box-shadow-lg flex-align d-inline-flex gap-16'
                data-aos='fade-up'
              >
                <span className='banner-box__icon flex-shrink-0 w-48 h-48 bg-purple-400 text-white text-2xl flex-center rounded-circle'>
                  <img src="/megaphone.png" width={30} height={30} alt="" />
                </span>
                <div>
                  <h6 className='mb-4'> UPTO 10% OFF</h6>
                  <span className=''>For All Courses</span>
                </div>
              </div>
              <div
                className='banner-box three px-24 py-12 rounded-12 bg-white fw-medium box-shadow-lg flex-align d-inline-flex gap-16'
                data-aos='fade-left'
              >
                <span className='banner-box__icon flex-shrink-0 w-48 h-48 bg-main-50 text-main-600 text-2xl flex-center rounded-circle'>
                  <i className='ph ph-phone-call' />
                </span>
                <div>
                  <span className=''>Call Us</span>
                  <a
                    href='tel:=918010344000'
                    className='mt-8 fw-medium text-xl d-block text-main-600 hover-text-main-500'
                  >
                    8010344000
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BannerOne;
