"use client";
import Link from "next/link";
import CountUp from "react-countup";
import VisibilitySensor from "react-visibility-sensor";
import ScheduleMeetingModal from "./SchedulMeetingModal";

const AboutThreeWhiteBG = () => {
  return (
    <section className="about-three pt-120 pb-120 position-relative ">
      <div className=" position-relative">
        <div className="container">
          <div className="row gy-xl-0 gy-5  align-items-center">
            <div className="col-xl-6 pe-xl-5">
              <div className="about-three-thumbs position-relative me-xxl-5">
                <div className="row gy-4">
                  <div className="col-sm-8">
                    <img
                      src="assets/images/thumbs/fpone.jpg"
                      alt=""
                      className="about-three-thumbs__one rounded-16 w-100"
                      data-tilt=""
                      data-tilt-max={16}
                      data-tilt-speed={500}
                      data-tilt-perspective={5000}
                    />
                  </div>
                  <div className="col-sm-4 z-3">
                    <div
                      className="bg-main-three-600 rounded-16 text-center py-24 px-2 mb-24"
                      data-tilt=""
                      data-tilt-max={10}
                      data-tilt-speed={500}
                      data-tilt-perspective={5000}
                      data-tilt-transition="1s"
                      data-tilt-full-page-listening=""
                    >
                      <VisibilitySensor
                        partialVisibility
                        offset={{ bottom: 200 }}
                      >
                        {({ isVisible }) => (
                          <h2 className="mb-16 text-white counter">
                            {isVisible ? <CountUp end={90} /> : null}+
                          </h2>
                        )}
                      </VisibilitySensor>
                      <span className="text-white">Centers Across India</span>
                      <div className="enrolled-students mt-12">
                        <img
                          src="/enrolled-students/BRANDING3.png"
                          alt=""
                          className="w-40 h-40 rounded-circle object-fit-cover transition-2"
                        />
                        <img
                          src="/enrolled-students/BRANDING4.png"
                          alt=""
                          className="w-40 h-40 rounded-circle object-fit-cover transition-2"
                        />
                        <img
                          src="/enrolled-students/BRANDING5.png"
                          alt=""
                          className="w-40 h-40 rounded-circle object-fit-cover transition-2"
                        />
                        <img
                          src="/enrolled-students/BRANDING6.png"
                          alt=""
                          className="w-40 h-40 rounded-circle object-fit-cover transition-2"
                        />
                        <img
                          src="/enrolled-students/BRANDING7.png"
                          alt=""
                          className="w-40 h-40 rounded-circle object-fit-cover transition-2"
                        />
                        <img
                          src="/enrolled-students/BRANDING8.png"
                          alt=""
                          className="w-40 h-40 rounded-circle object-fit-cover transition-2"
                        />
                      </div>
                    </div>
                    <div className="">
                      <img
                        src="assets/images/thumbs/fptwo.png"
                        alt=""
                        width={100}
                        height={100}
                        className="about-three-thumbs__two rounded-16 w-100"
                        data-tilt=""
                        data-tilt-max={10}
                        data-tilt-speed={500}
                        data-tilt-perspective={5000}
                        data-tilt-full-page-listening=""
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-6">
              <div className="about-three-content">
                <div className="mb-40">
                  <div className="flex-align d-inline-flex gap-8 mb-16 wow bounceInDown">
                    <span className="text-main-600 text-2xl d-flex">
                      <i className="ph-bold ph-book-open" />
                    </span>
                    <h5 className="text-main-600 mb-0">
                      About the Franchise Opportunity
                    </h5>
                  </div>
                  <h2 className="mb-24 wow bounceInRight">
                    Partner with 30 years of excellence in education-GD Goenka
                    Healthcare
                  </h2>
                  <p className="text-neutral-500 text-line-2 wow bounceInUp">
                    Be a part of GD Goenka Healthcare for a strategic investment
                    in healthcare education, creating impactful solutions and
                    sustainable professional growth opportunities.
                  </p>
                </div>
                <div className="grid-cols-1 gap-10 d-grid grid-cols-2 ">
                  <div
                    className="flex-align align-items-start gap-20 animation-item my-5"
                    data-aos="fade-up"
                    data-aos-duration={600}
                  >
                    <span className="flex-shrink-0  w-44 h-44 flex-center d-inline-flex bg-transparent text-main-600 text-40 rounded-16 ">
                      <img
                        src="assets/images/icons/Space (2).png"
                        className="animate__swing object-fit-contain"
                        alt=""
                      />
                    </span>
                    <div className="flex-grow-1">
                      <h6 className="text-neutral-800 text-xl fw-medium mb-8">
                        Space
                      </h6>
                      <div className="flex-align gap-8 text-neutral-500">
                        <i className="d-flex text-lg ph-bold ph-clock" />
                        Minimum 2500-3000 sq. ft. required
                      </div>
                    </div>
                  </div>
                  <div
                    className="flex-align align-items-start gap-20 animation-item my-5"
                    data-aos="fade-up"
                    data-aos-duration={800}
                  >
                    <span className="flex-shrink-0 w-44 h-44 flex-center d-inline-flex  text-main-600 text-40 rounded-16 bg-transparent">
                      <img
                        src="assets/images/icons/Prospect (2).png"
                        className="animate__swing"
                        alt=""
                      />
                    </span>
                    <div className="flex-grow-1">
                      <h6 className="text-neutral-800 text-xl fw-medium mb-8">
                        Prospect
                      </h6>
                      <div className="flex-align gap-8 text-neutral-500">
                        <i className="d-flex text-lg ph-bold ph-clock" />
                        Aspiring Entrepreneurs
                      </div>
                    </div>
                  </div>
                  <div
                    className="flex-align align-items-start gap-20 animation-item my-5"
                    data-aos="fade-up"
                    data-aos-duration={1000}
                  >
                    <span className="flex-shrink-0 w-44 h-44 flex-center d-inline-flex text-main-600 text-40 rounded-16 bg-transparent">
                      <img
                        src="assets/images/icons/Investment (2).png"
                        className="animate__swing"
                        alt=""
                      />
                    </span>
                    <div className="flex-grow-1">
                      <h6 className="text-neutral-800 text-xl fw-medium mb-8">
                        Investment
                      </h6>
                      <div className="flex-align gap-8 text-neutral-500">
                        <i className="d-flex text-lg ph-bold ph-clock" />
                        INR 25-30 lakhs + franchise licensing fees
                      </div>
                    </div>
                  </div>
                  {/* <div
                    className='flex-align align-items-start gap-20 animation-item my-5'
                    data-aos='fade-up'
                    data-aos-duration={1200}
                  >
                    <span className='flex-shrink-0 w-60 h-60 flex-center d-inline-flex bg-white text-main-600 text-40 rounded-16 box-shadow-md'>
                      <img
                        src='assets/images/icons/choose-us-icon1.png'
                        className='animate__swing'
                        alt=''
                      />
                    </span>
                    <div className='flex-grow-1'>
                      <h6 className='text-neutral-800 text-xl fw-medium mb-8'>
                        Opportunity
                      </h6>
                      <div className='flex-align gap-8 text-neutral-500'>
                        <i className='d-flex text-lg ph-bold ph-clock' />
                        Sustainable Growth Potential
                      </div>
                    </div>
                  </div> */}
                  <div
                    className="flex-align align-items-start gap-20 animation-item my-5"
                    data-aos="fade-up"
                    data-aos-duration={1200}
                  >
                    <span className="flex-shrink-0 w-44 h-44 flex-center d-inline-flex  text-main-600 text-40 rounded-16 ">
                      <img
                        src="assets/images/icons/Eligibility (2).png"
                        className="animate__swing"
                        alt=""
                      />
                    </span>
                    <div className="flex-grow-1">
                      <h6 className="text-neutral-800 text-xl fw-medium mb-8">
                        Eligibility
                      </h6>
                      <div className="flex-align gap-8 text-neutral-500">
                        <i className="d-flex text-lg ph-bold ph-clock" />
                        Working Professionals or Business Owners
                      </div>
                    </div>
                  </div>
                </div>
                {/* <div className='pt-40 border-top border-neutral-50 mt-40 border-dashed border-0'>
                  <Link
                    href='/about'
                    className='btn btn-main rounded-pill flex-align d-inline-flex gap-8'
                  >
                    Read More
                    <i className='ph-bold ph-arrow-up-right d-flex text-lg' />
                  </Link>
                 
                </div> */}
                <div className="mt-40 d-flex flex-column flex-md-row custom-gap">
                  <ScheduleMeetingModal />
                  <a
                    href="tel:+918468044000"
                    className="btn   flex-align d-inline-flex gap-8 bg_highlight"
                  >
                    Call Us
                    <i className="ph-bold ph-arrow-up-right d-flex text-lg" />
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

export default AboutThreeWhiteBG;
