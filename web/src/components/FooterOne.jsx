import Link from "next/link";

const FooterOne = () => {
  return (
    <>
      <footer className="footer bg-main-25 position-relative z-1">
        <img
          src="/assets/images/shapes/shape2.png"
          alt=""
          className="shape five animation-scalation"
        />
        <img
          src="/assets/images/shapes/shape6.png"
          alt=""
          className="shape one animation-scalation"
        />
        <div className="py-120 ">
          <div className="container container-two">
            <div className="row row-cols-xxl-4 row-cols-lg-3 row-cols-sm-2 row-cols-1 gy-5">
              <div className="col " data-aos="fade-up" data-aos-duration={300}>
                <div className="footer-item">
                  <div
                    className="footer-item__logo"
                    style={{ mixBlendMode: "multiply" }}
                  >
                    <Link href="/">
                      {" "}
                      <img src="/assets/images/logo/logo.png" alt="" />
                    </Link>
                  </div>
                  <p className="my-32" style={{ textAlign: "justify" }}>
                    As a part of the prestigious GD Goenka Group which is
                    gloriously thriving for over 30 years, GD Goenka Healthcare
                    Academy is dedicatedly providing exceptional, career focused
                    courses and training programme in paramedical and allied
                    healthcare.
                  </p>
                  <ul className="social-list flex-align gap-24">
                    <li className="social-list__item">
                      <Link
                        href=" https://www.facebook.com/GDGoenkaHealthcare"
                        target="_blank"
                        className="text-main-600 text-2xl hover-text-main-two-600"
                      >
                        <i className="ph-bold ph-facebook-logo" />
                      </Link>
                    </li>
                    <li className="social-list__item">
                      <Link
                        href="https://x.com/GDGoenkaHealthC?t=LZddHSFlDPWRLC1CRnr7Lw&s=09"
                        target="_blank"
                        className="text-main-600 text-2xl hover-text-main-two-600"
                      >
                        {" "}
                        <i className="ph-bold ph-twitter-logo" />
                      </Link>
                    </li>
                    <li className="social-list__item">
                      <Link
                        href="https://www.instagram.com/gdgoenkahealthcare?igsh=MXFiNTJveHo1Z2N2"
                        className="text-main-600 text-2xl hover-text-main-two-600"
                        target="_blank"
                      >
                        <i className="ph-bold ph-instagram-logo" />
                      </Link>
                    </li>
                    <li className="social-list__item">
                      <Link
                        href=" https://in.linkedin.com/company/gd-goenka-health-care"
                        className="text-main-600 text-2xl hover-text-main-two-600"
                        target="_blank"
                      >
                        <i className="ph-bold ph-linkedin-logo" />
                      </Link>
                    </li>
                    <li className="social-list__item">
                      <Link
                        href="https://www.youtube.com/@gdgoenkahealthcare5223"
                        className="text-main-600 text-2xl hover-text-main-two-600"
                        target="_blank"
                      >
                        <i className="ph-bold ph-youtube-logo" />
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col d-lg-flex justify-content-lg-center " data-aos="fade-up" data-aos-duration={400}>
                <div className="footer-item  mx-lg-2">
                  <h4 className="footer-item__title mb-32">Navigation</h4>
                  <ul className="footer-menu">
                    <li className="mb-16">
                      <Link
                        href="/about"
                        className="text-neutral-500 hover-text-main-600 hover-text-decoration-underline"
                      >
                        About
                      </Link>
                    </li>
                    <li className="mb-16">
                      <Link
                        href="/all-courses"
                        className="text-neutral-500 hover-text-main-600 hover-text-decoration-underline"
                      >
                        Courses
                      </Link>
                    </li>
                    <li className="mb-16">
                      <Link
                        href="/center"
                        className="text-neutral-500 hover-text-main-600 hover-text-decoration-underline"
                      >
                        Centers
                      </Link>
                    </li>
                    <li className="mb-16">
                      <Link
                        href="/become-our-partner"
                        className="text-neutral-500 hover-text-main-600 hover-text-decoration-underline"
                      >
                        Become Our Partner
                      </Link>
                    </li>
                    <li className="mb-0">
                      <Link
                        href="/contact"
                        className="text-neutral-500 hover-text-main-600 hover-text-decoration-underline"
                      >
                        Contact
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col  " data-aos="fade-up" data-aos-duration={600}>
                <div className="footer-item mx-lg-3">
                  <h4 className="footer-item__title mb-32">Services</h4>
                  <ul className="footer-menu">
                    <li className="mb-16">
                      <Link
                        href="/services/health-safety"
                        className="text-neutral-500 hover-text-main-600 hover-text-decoration-underline"
                      >
                        Health & Safety
                      </Link>
                    </li>
                    <li className="mb-16">
                      <Link
                        href="/services/ambulance-service"
                        className="text-neutral-500 hover-text-main-600 hover-text-decoration-underline"
                      >
                        Ambulance Service
                      </Link>
                    </li>
                    {/* <li className='mb-16'>
                    <Link
                      href='/courses'
                      className='text-neutral-500 hover-text-main-600 hover-text-decoration-underline'
                    >
                      Python Development
                    </Link>
                  </li>
                  <li className='mb-16'>
                    <Link
                      href='/courses'
                      className='text-neutral-500 hover-text-main-600 hover-text-decoration-underline'
                    >
                      Digital Marketing
                    </Link>
                  </li>
                  <li className='mb-16'>
                    <Link
                      href='/courses'
                      className='text-neutral-500 hover-text-main-600 hover-text-decoration-underline'
                    >
                      Graphic Design
                    </Link>
                  </li> */}
                  </ul>
                </div>
              </div>
              <div className="col   " data-aos="fade-up" data-aos-duration={800}>
                <div className="footer-item ">
                  <h4 className="footer-item__title mb-32">Contact Us</h4>
                  <div className="flex-align gap-20 mb-24">
                    <span className="icon d-flex text-32 text-main-600">
                      <i className="ph ph-phone" />
                    </span>
                    <div className="">
                      <Link
                        href="tel:+91-8010344000"
                        className="text-neutral-500 d-block hover-text-main-600 mb-4"
                      >
                        +91-8010344000
                      </Link>
                      <Link
                        href="tel:+91-8468044000"
                        className="text-neutral-500 d-block hover-text-main-600 mb-0"
                      >
                        +91-8468044000
                      </Link>
                    </div>
                  </div>
                  <div className="flex-align gap-20 mb-24">
                    <span className="icon d-flex text-32 text-main-600">
                      <i className="ph ph-envelope-open" />
                    </span>
                    <div className="">
                      <Link
                        href="mailto:info@gdgoenkahealthcare.com"
                        className="text-neutral-500 d-block hover-text-main-600 mb-4"
                      >
                        info@gdgoenkahealthcare.com
                      </Link>
                      {/* <Link
                      href='/mailto:eduAll@gmail.com'
                      className='text-neutral-500 d-block hover-text-main-600 mb-0'
                    >
                      eduAll@gmail.com
                    </Link> */}
                    </div>
                  </div>
                  <div className="flex-align gap-20 mb-24">
                    <span className="icon d-flex text-32 text-main-600">
                      <i className="ph ph-map-trifold" />
                    </span>
                    <div className="">
                      <span className="text-neutral-500 d-block mb-4">
                        N-86, Connaught Place,
                      </span>
                      <span className="text-neutral-500 d-block mb-0">
                        New Delhi, Delhi - 110001
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              {/* <div className='col' data-aos='fade-up' data-aos-duration={1000}>
              <div className='footer-item'>
                <h4 className='footer-item__title mb-32'>Subscribe Here</h4>
                <p className='text-neutral-500'>
                  Enter your email address to register to our newsletter
                  subscription
                </p>
                <form action='#' className='mt-24 position-relative'>
                  <input
                    type='email'
                    className='form-control bg-white shadow-none border border-neutral-30 rounded-pill h-52 ps-24 pe-48 focus-border-main-600'
                    placeholder='Email...'
                  />
                  <button
                    type='submit'
                    className='w-36 h-36 flex-center rounded-circle bg-main-600 text-white hover-bg-main-800 position-absolute top-50 translate-middle-y inset-inline-end-0 me-8'
                  >
                    <i className='ph ph-paper-plane-tilt' />
                  </button>
                </form>
              </div>
            </div> */}
            </div>
          </div>
        </div>
      </footer>

      <div style={{ backgroundColor: "#123985" }}>
      <div className="container" >
        {/* bottom Footer */}
        <div
          className="bottom-footer  border-top border-dashed border-main-100 border-0 py-32"
          style={{ backgroundColor: "#123985" }}
        >
          <div
            className="container container-two"
            style={{ backgroundColor: "#123985" }}
          >
            <div
              className="bottom-footer__inner flex-between gap-3 flex-wrap"
              style={{ backgroundColor: "#123985" }}
            >
              <p className="text-white">
                GD Goenka Healthcare © 2025 All Rights Reserved.
              </p>
              <div className="footer-links">
                <Link
                  href="/privacy-policy"
                  className="text-white hover-text-decoration-underline"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/fees-refund-and-cancellation-policy"
                  className="  text-white hover-text-decoration-underline"
                >
                  Fees Refund and Cancellation Policy
                </Link>
                <Link
                  href="/terms-conditions"
                  className="  text-white hover-text-decoration-underline"
                >
                  Terms &amp; Conditions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default FooterOne;
