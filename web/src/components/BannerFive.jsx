import Link from 'next/link'
import ContactModal from './ContactModal'

const BannerFive = () => {
  return (
    <section className="banner py-80 position-relative overflow-hidden bg-white ">
      <img
        src="assets/images/elements/Vector (5).png"
        alt=""
        className="shape one animation-rotation "
        width={100}
      />
      <img
        src="assets/images/elements/Vector (6).png"
        alt=""
        className="shape two animation-scalation"
      />
      <img
        src="assets/images/shapes/shape2.png"
        alt=""
        className="shape four animation-scalation"
      />
      <img
        src="assets/images/elements/Group 3.png"
        alt=""
        className="shape five animation-walking"
        width={45}
      />
      <div className="container container--md">
        <div className="row gy-4 flex-column-reverse flex-xl-row">
          <div className="col-xl-6">
            <div className="banner-content pe-md-4">
              <div className="flex-align gap-8 mb-16" data-aos="fade-down">
                <span className="w-8 h-8 bg-main-600 rounded-circle" />
                <h5 className="text-main-600 mb-0">
                  {" "}
                  Your Dreams, Our Dedication
                </h5>
              </div>
              <h1 className="display2 mb-24 wow bounceInLeft homeHeading">
                Shaping the
                <span style={{ whiteSpace: "nowrap" }}>
                  <span
                    className="text_highlight wow bounceInRight"
                    data-wow-duration="2s"
                    data-wow-delay=".5s"
                  >
                    Healthcare
                  </span>{" "}
                  <span>Heroes</span>
                </span>
                <span>
                  of{" "}
                  <span
                    className="text-main-600 wow bounceInUp"
                    data-wow-duration="1s"
                    data-wow-delay=".5s"
                  >
                    Tomorrow
                  </span>
                </span>
              </h1>
              <p className="text-neutral-500  wow bounceInUp mb-lg-5 mb-20">
                Welcome to GD Goenka Healthcare where we empower Future
                Healthcare Professionals with Quality Education, Industry
                Expertise, and Career Opportunities.
              </p>
              <div className="buttons-wrapper flex-align flex-wrap gap-24">
                <ContactModal isButton={false} />
                <button
                  data-aos="fade-right"
                  data-bs-toggle="modal"
                  data-bs-target="#myModal"
                  className="rounded-4 btn fs-14 lg:fs-16 bg_highlight fw-semibold flex-align d-inline-flex hover_bg_blue"
                >
                  Enquire Now
                </button>
                <Link
                  href="tel:918010344000"
                  className="rounded-4 btn fs-14 lg:fs-16 bg_blue fw-semibold flex-align d-inline-flex hover_bg_highlight"
                  data-aos="fade-left"
                >
                  Call Us
                </Link>
              </div>
            </div>
          </div>
          <div className="col-xl-6">
            <div className="banner-thumb position-relative">
              <img
                src="assets/images/thumbs/Hero section.jpg"
                alt=""
                className="banner-thumb__img  rounded-12 wow bounceIn"
                data-wow-duration="3s"
                data-wow-delay=".5s"
                data-tilt=""
                data-tilt-max={12}
                data-tilt-speed={500}
                data-tilt-perspective={5000}
                data-tilt-full-page-listening=""
                data-tilt-scale="1.02"
              />
              <img
                src="assets/images/elements/Group 4.png"
                alt=""
                className="curve-arrow position-absolute"
                width={70}
              />
              <div
                className="banner-box one px-24 py-12 rounded-12 bg-white fw-medium box-shadow-lg d-inline-block"
                data-aos="fade-down"
              >
                <span className="text_highlight">10K+</span> Enrolled Students
                <div className="enrolled-students mt-12">
                  <img
                    src="/enrolled-students/BRANDING3.png"
                    alt=""
                    className="w-48 h-48 rounded-circle object-fit-cover transition-2"
                  />
                  <img
                    src="/enrolled-students/BRANDING4.png"
                    alt=""
                    className="w-48 h-48 rounded-circle object-fit-cover transition-2"
                  />
                  <img
                    src="/enrolled-students/BRANDING5.png"
                    alt=""
                    className="w-48 h-48 rounded-circle object-fit-cover transition-2"
                  />
                  <img
                    src="/enrolled-students/BRANDING6.png"
                    alt=""
                    className="w-48 h-48 rounded-circle object-fit-cover transition-2"
                  />
                  <img
                    src="/enrolled-students/BRANDING7.png"
                    alt=""
                    className="w-48 h-48 rounded-circle object-fit-cover transition-2"
                  />
                  <img
                    src="/enrolled-students/BRANDING8.png"
                    alt=""
                    className="w-48 h-48 rounded-circle object-fit-cover transition-2"
                  />
                </div>
              </div>
              <div
                className="banner-box two px-24 py-12 rounded-12 bg-white fw-medium box-shadow-lg flex-align d-inline-flex gap-16"
                data-aos="fade-up"
              >
                <span className="banner-box__icon flex-shrink-0 w-48 h-48 bg_highlight text-white text-2xl flex-center rounded-circle">
                  <img src="/megaphone.png" width={30} height={30} alt="" />
                </span>
                <div>
                  <h6 className="mb-4"> UPTO 10% OFF</h6>
                  <span className="">For All Courses</span>
                </div>
              </div>
              <div
                className="banner-box three px-24 py-12 rounded-12 bg-white fw-medium box-shadow-lg flex-align d-inline-flex gap-16"
                data-aos="fade-left"
              >
                <span className="banner-box__icon flex-shrink-0 w-48 h-48 bg-main-50 text-main-600 text-2xl flex-center rounded-circle">
                  <i className="ph ph-phone-call" />
                </span>
                <div>
                  <span className="">Call Us</span>
                  <a
                    href="tel:918010344000"
                    className="mt-8 fw-medium text-xl d-block text_highlight hover_text_blue"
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
}

export default BannerFive
