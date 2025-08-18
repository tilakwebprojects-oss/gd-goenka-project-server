"use client";
import Image from "next/image";
import Link from "next/link";
import CountUp from "react-countup";
import VisibilitySensor from "react-visibility-sensor";

const AboutFive = () => {
  return (
    <section className="about py-120 position-relative z-1 mash-bg-main mash-bg-main-two overflow-hidden">
      <img
        src="assets/images/shapes/shape2.png"
        alt=""
        className="shape one animation-scalation"
      />
      <img
        src="assets/images/shapes/shape6.png"
        alt=""
        className="shape four animation-scalation"
      />
      <div className="position-relative">
        <div className="container">
          <div className="row gy-xl-0 gy-5 align-items-center">
            <div className="col-xl-6">
              <div className="about-thumbs position-relative pe-lg-5">
                <img
                  src="assets/images/shapes/shape7.png"
                  alt=""
                  className="shape seven animation-scalation"
                />

                <div className="row gy-4">
                  <div className="col-sm-6">
                    <Image
                      style={{ height: "430px", objectFit: "cover" }}
                      src="/assets/images/thumbs/Home-page-image.jpg"
                      alt="centers"
                      priority={false}
                      width={500}
                      height={430}
                      className="rounded-12 w-100"
                      data-tilt=""
                      data-tilt-max={15}
                      data-tilt-speed={500}
                      data-tilt-perspective={5000}
                      data-tilt-full-page-listening=""
                    />
                  </div>
                  <div className="col-sm-6">
                    <div className="flex-align gap-24 mb-24">
                      <div
                        className="bg-main-600 rounded-12 text-center py-24 px-2 w-50-percent"
                        data-aos="fade-right"
                      >
                        <VisibilitySensor
                          partialVisibility
                          offset={{ bottom: 200 }}
                        >
                          {({ isVisible }) => (
                            <h1 className="mb-0 text-white counter">
                              {isVisible ? <CountUp end={30} /> : null}+
                            </h1>
                          )}
                        </VisibilitySensor>
                        <span className="text-white">
                          Years of group legacy
                        </span>
                      </div>
                      <div
                        className="bg-neutral-700 rounded-12 text-center py-24 px-2 w-50-percent"
                        data-aos="fade-left"
                      >
                        <VisibilitySensor
                          partialVisibility
                          offset={{ bottom: 200 }}
                        >
                          {({ isVisible }) => (
                            <h1 className="mb-0 text-white counter">
                              {isVisible ? <CountUp end={90} /> : null}+
                            </h1>
                          )}
                        </VisibilitySensor>
                        <span className="text-white">
                          Centers across PAN India
                        </span>
                      </div>
                    </div>
                    <Image
                      style={{ height: "430px", objectFit: "cover" }}
                      src="/assets/images/thumbs/dddd (1).png"
                      alt="centers"
                      priority={false}
                      width={500}
                      height={430}
                      className="rounded-12 w-100 d-none d-md-block"
                      data-tilt=""
                      data-tilt-max={20}
                      data-tilt-speed={500}
                      data-tilt-perspective={5000}
                      data-tilt-full-page-listening=""
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-6">
              <div className="about-content text-xl-start text-center">
                <div className="mb-20">
                  <div className=" gap-8 mb-16 wow bounceInDown">
                    <p className="text_highlight mb-0 fs-20 lg:fs-22 fw-medium">
                      Your <span className="fw-semibold">Dreams, </span> Our{" "}
                      <span className="fw-semibold"> Dedication</span>
                    </p>
                  </div>
                  <h2 className="mb-20 wow bounceIn text_heading fs-26 sm:fs-28 md:fs-32 xl:fs-36 xxl:fs-40 fw-medium">
                    Build Careers with
                    <span className="fw-bold">Allied Healthcare Education</span>
                  </h2>
                  <p className=" fs-16 text_body wow bounceInUp fw-medium">
                    GD Goenka Healthcare, with 30+ years of excellence, has a
                    strong pan-India presence in the rapidly expanding
                    healthcare sector, India's largest industry in revenue and
                    employment.
                  </p>
                </div>
                <div
                  className="flex-align align-items-start gap-28 mb-24"
                  data-aos="fade-left"
                  data-aos-duration={200}
                >
                  <div className="flex-grow-1">
                    <p className="text_heading mb-12 fs-20 lg:fs-24 fw-semibold">
                      Our Mission
                    </p>
                    <p className="text_body fs-16 fw-medium">
                      GD Goenka Healthcare empowers youth with paramedical
                      skills, shaping them into visionaries who uplift the
                      healthcare sector and meet industry needs.
                    </p>
                  </div>
                </div>
                <div
                  className="flex-align align-items-start gap-28 mb-0 "
                  data-aos="fade-left"
                  data-aos-duration={400}
                >
                  <div className="flex-grow-1">
                    <h4 className="text_heading mb-12 fs-20 lg:fs-24 fw-semibold">
                      Our Vision
                    </h4>
                    <p className="text_body fs-16 fw-medium">
                      Empowering future healthcare professionals with quality
                      education, practical skills, and a compassionate approach
                      to care.
                    </p>
                  </div>
                </div>
                <div
                  className="flex-align flex-wrap gap-lg-32 gap-20 pt-20 border-top border-neutral-50 mt-20 border-dashed border-0  justify-content-center justify-content-lg-start"
                  data-aos="fade-left"
                  data-aos-duration={600}
                >
                  <Link
                    href="/about"
                    className=" rounded-4 fs-12 sm:fs-14 md:fs-16 btn bg_blue fw-semibold flex-align d-inline-flex hover_bg_highlight"
                  >
                    Read More
                  </Link>
                  <div className="flex-align gap-lg-20 gap-10">
                    <img
                      src="assets/images/thumbs/mehra.jpeg"
                      alt=""
                      className="w-52 h-52 rounded-circle object-fit-cover flex-shrink-0"
                    />
                    <div className="flex-grow-1 fs-12 sm:fs-14 md:fs-16">
                      <span className="mb-4">
                        <span>Mr. Mohit Mehra</span>
                        {/* <img src='assets/images/thumbs/Signature-01-removebg-preview (1).png' alt=''  /> */}
                      </span>
                      <span className="text-sm d-block">
                        Chief executive officer
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutFive;
