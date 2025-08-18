  import Link from "next/link";
  import Image from "next/image";

  const FooterFour = () => {
    return (
      <>
        <footer
          className="footer  position-relative z-1 overflow-hidden"
          style={{ backgroundColor: "#242424" }}
        >
          <div className="py-80">
            <div className="container container--md">
              <div className="row row-cols-xxl-4 row-cols-lg-3 row-cols-sm-2 row-cols-1 gy-md-5 gy-4 gx-5">
                <div
                  className="col "
                  data-aos="fade-up"
                  data-aos-duration={300}
                >
                  <div className="footer-item">
                    <div className="footer-item__logo">
                      <Link href="/">
                        {" "}
                        <Image
                          width={200}
                          height={104}
                          className="img-fluid"
                          src="/assets/images/logo/logo-white2.png"
                          alt="logo"
                        />
                      </Link>
                    </div>
                    <p className="mt-30 text_gray-text fw-medium fs-14 md:fs-16">
                      As a part of the prestigious GD Goenka Group which is
                      gloriously thriving for over 30 years, GD Goenka
                      Healthcare Academy is dedicatedly providing exceptional,
                      career focused courses and training programme in
                      paramedical and allied healthcare.
                    </p>
                  </div>
                </div>
                <div
                  className="col d-lg-flex justify-content-lg-center "
                  data-aos="fade-up"
                  data-aos-duration={400}
                >
                  <div className="footer-item  mx-lg-2">
                    <h4 className="footer-item__title fs-20  mb-20 fw-bold  text-white">
                      Navigation
                    </h4>
                    <ul className="footer-menu">
                      <li className="mb-10">
                        <Link
                          href="/about"
                          className="text_gray-text hover_text_highlight hover-text-decoration-underline fw-medium"
                        >
                          About Us
                        </Link>
                      </li>
                      <li className="mb-10">
                        <Link
                          href="/all-courses"
                          className="text_gray-text hover_text_highlight hover-text-decoration-underline fw-medium"
                        >
                          Courses
                        </Link>
                      </li>
                      <li className="mb-10">
                        <Link
                          href="/center"
                          className="text_gray-text hover_text_highlight hover-text-decoration-underline fw-medium"
                        >
                          Our Centers
                        </Link>
                      </li>
                      <li className="mb-10">
                        <Link
                          href="/become-our-partner"
                          className="text_gray-text hover_text_highlight hover-text-decoration-underline fw-medium"
                        >
                          Become Our Partner
                        </Link>
                      </li>
                      <li className="mb-10">
                        <Link
                          href="/testimonial"
                          className="text_gray-text hover_text_highlight hover-text-decoration-underline fw-medium"
                        >
                          Student Testimonials
                        </Link>
                      </li>
                      <li className="mb-0">
                        <Link
                          href="/contact"
                          className="text_gray-text hover_text_highlight hover-text-decoration-underline fw-medium"
                        >
                          Contact
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
                <div
                  className="col  "
                  data-aos="fade-up"
                  data-aos-duration={600}
                >
                  <div className="footer-item mx-lg-3">
                    <h4 className="footer-item__title fs-20  mb-20 fw-bold text-white">
                      Services
                    </h4>
                    <ul className="footer-menu">
                      <li className="mb-10">
                        <Link
                          href="/services/health-safety"
                          className="text_gray-text hover_text_highlight hover-text-decoration-underline fw-medium"
                        >
                          Health & Safety
                        </Link>
                      </li>
                      <li className="mb-10">
                        <Link
                          href="/services/ambulance-service"
                          className="text_gray-text hover_text_highlight hover-text-decoration-underline fw-medium"
                        >
                          Ambulance Service
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div className="footer-item mx-lg-3 mt-30">
                    <h4 className="footer-item__title fs-20  mb-20 fw-bold text-white">
                      Follow Us
                    </h4>
                    <ul className="social-list flex-align gap-12">
                      <li className="social-list__item">
                        <Link
                          href=" https://www.facebook.com/GDGoenkaHealthcare"
                          target="_blank"
                          className="text-main-600 text-2xl hover-text-main-two-600"
                        >
                          <svg
                            width="33"
                            height="33"
                            viewBox="0 0 33 33"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <rect
                              x="0.5"
                              y="0.5"
                              width="32"
                              height="32"
                              rx="3.5"
                              stroke="#FFFFFF"
                            />
                            <path
                              d="M19 18.5H21.5L22.5 14.5H19V12.5C19 11.47 19 10.5 21 10.5H22.5V7.14C22.174 7.097 20.943 7 19.643 7C16.928 7 15 8.657 15 11.7V14.5H12V18.5H15V27H19V18.5Z"
                              fill="#FFFFFF"
                            />
                          </svg>
                        </Link>
                      </li>
                      <li className="social-list__item">
                        <Link
                          href="https://x.com/GDGoenkaHealthC?t=LZddHSFlDPWRLC1CRnr7Lw&s=09"
                          target="_blank"
                          className="text-main-600 text-2xl hover-text-main-two-600"
                        >
                          {" "}
                          <svg
                            width="33"
                            height="33"
                            viewBox="0 0 33 33"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <rect
                              x="0.5"
                              y="0.5"
                              width="32"
                              height="32"
                              rx="3.5"
                              stroke="#FFFFFF"
                            />
                            <mask
                              id="mask0_0_1"
                              style={{ maskType: "luminance" }}
                              maskUnits="userSpaceOnUse"
                              x="8"
                              y="7"
                              width="18"
                              height="18"
                            >
                              <path d="M8 7H26V25H8V7Z" fill="white" />
                            </mask>
                            <g mask="url(#mask0_0_1)">
                              <path
                                d="M22.175 7.84375H24.9354L18.9054 14.7532L26 24.1569H20.4457L16.0923 18.4548L11.1166 24.1569H8.35357L14.8027 16.764L8 7.84504H13.6957L17.6249 13.056L22.175 7.84375ZM21.2043 22.5009H22.7343L12.86 9.41361H11.2194L21.2043 22.5009Z"
                                fill="#FFFFFF"
                              />
                            </g>
                          </svg>
                        </Link>
                      </li>
                      <li className="social-list__item">
                        <Link
                          href="https://www.instagram.com/gdgoenkahealthcare?igsh=MXFiNTJveHo1Z2N2"
                          className="text-main-600 text-2xl hover-text-main-two-600"
                          target="_blank"
                        >
                          <svg
                            width="33"
                            height="33"
                            viewBox="0 0 33 33"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <rect
                              x="0.5"
                              y="0.5"
                              width="32"
                              height="32"
                              rx="3.5"
                              stroke="#FFFFFF"
                            />
                            <path
                              d="M12.8 7H21.2C24.4 7 27 9.6 27 12.8V21.2C27 22.7383 26.3889 24.2135 25.3012 25.3012C24.2135 26.3889 22.7383 27 21.2 27H12.8C9.6 27 7 24.4 7 21.2V12.8C7 11.2617 7.61107 9.78649 8.69878 8.69878C9.78649 7.61107 11.2617 7 12.8 7ZM12.6 9C11.6452 9 10.7295 9.37928 10.0544 10.0544C9.37928 10.7295 9 11.6452 9 12.6V21.4C9 23.39 10.61 25 12.6 25H21.4C22.3548 25 23.2705 24.6207 23.9456 23.9456C24.6207 23.2705 25 22.3548 25 21.4V12.6C25 10.61 23.39 9 21.4 9H12.6ZM22.25 10.5C22.5815 10.5 22.8995 10.6317 23.1339 10.8661C23.3683 11.1005 23.5 11.4185 23.5 11.75C23.5 12.0815 23.3683 12.3995 23.1339 12.6339C22.8995 12.8683 22.5815 13 22.25 13C21.9185 13 21.6005 12.8683 21.3661 12.6339C21.1317 12.3995 21 12.0815 21 11.75C21 11.4185 21.1317 11.1005 21.3661 10.8661C21.6005 10.6317 21.9185 10.5 22.25 10.5ZM17 12C18.3261 12 19.5979 12.5268 20.5355 13.4645C21.4732 14.4021 22 15.6739 22 17C22 18.3261 21.4732 19.5979 20.5355 20.5355C19.5979 21.4732 18.3261 22 17 22C15.6739 22 14.4021 21.4732 13.4645 20.5355C12.5268 19.5979 12 18.3261 12 17C12 15.6739 12.5268 14.4021 13.4645 13.4645C14.4021 12.5268 15.6739 12 17 12ZM17 14C16.2044 14 15.4413 14.3161 14.8787 14.8787C14.3161 15.4413 14 16.2044 14 17C14 17.7956 14.3161 18.5587 14.8787 19.1213C15.4413 19.6839 16.2044 20 17 20C17.7956 20 18.5587 19.6839 19.1213 19.1213C19.6839 18.5587 20 17.7956 20 17C20 16.2044 19.6839 15.4413 19.1213 14.8787C18.5587 14.3161 17.7956 14 17 14Z"
                              fill="#FFFFFF"
                            />
                          </svg>
                        </Link>
                      </li>
                      <li className="social-list__item">
                        <Link
                          href=" https://in.linkedin.com/company/gd-goenka-health-care"
                          className="text-main-600 text-2xl hover-text-main-two-600"
                          target="_blank"
                        >
                          <svg
                            width="33"
                            height="33"
                            viewBox="0 0 33 33"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <rect
                              x="0.5"
                              y="0.5"
                              width="32"
                              height="32"
                              rx="3.5"
                              stroke="#FFFFFF"
                            />
                            <path
                              d="M11 9.001C10.9997 9.53143 10.7888 10.04 10.4135 10.4149C10.0382 10.7898 9.52943 11.0003 8.999 11C8.46857 10.9997 7.95996 10.7888 7.58508 10.4135C7.21019 10.0382 6.99974 9.52943 7 8.999C7.00027 8.46857 7.21123 7.95996 7.58649 7.58508C7.96175 7.21019 8.47057 6.99974 9.001 7C9.53143 7.00027 10.04 7.21123 10.4149 7.58649C10.7898 7.96175 11.0003 8.47057 11 9.001ZM11.06 12.481H7.06V25.001H11.06V12.481ZM17.38 12.481H13.4V25.001H17.34V18.431C17.34 14.771 22.11 14.431 22.11 18.431V25.001H26.06V17.071C26.06 10.901 19 11.131 17.34 14.161L17.38 12.481Z"
                              fill="#FFFFFF"
                            />
                          </svg>
                        </Link>
                      </li>
                      <li className="social-list__item">
                        <Link
                          href="https://www.youtube.com/@gdgoenkahealthcare5223"
                          className="text-main-600 text-2xl hover-text-main-two-600"
                          target="_blank"
                        >
                          <svg
                            width="33"
                            height="33"
                            viewBox="0 0 33 33"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <rect
                              x="0.5"
                              y="0.5"
                              width="32"
                              height="32"
                              rx="3.5"
                              stroke="#FFFFFF"
                            />
                            <path
                              d="M26.539 10.421C26.447 10.083 26.274 9.775 26.036 9.537C25.798 9.299 25.489 9.126 25.151 9.034C23.818 8.65 16.5 8.65 16.5 8.65C16.5 8.65 9.182 8.65 7.849 9.034C7.511 9.126 7.202 9.299 6.964 9.537C6.726 9.775 6.553 10.083 6.461 10.421C6.076 11.755 6.076 16.5 6.076 16.5C6.076 16.5 6.076 21.245 6.461 22.579C6.553 22.917 6.726 23.225 6.964 23.463C7.202 23.701 7.511 23.874 7.849 23.966C9.182 24.35 16.5 24.35 16.5 24.35C16.5 24.35 23.818 24.35 25.151 23.966C25.489 23.874 25.798 23.701 26.036 23.463C26.274 23.225 26.447 22.917 26.539 22.579C26.924 21.245 26.924 16.5 26.924 16.5C26.924 16.5 26.924 11.755 26.539 10.421ZM14.838 20.163V12.837L20.504 16.5L14.838 20.163Z"
                              fill="#FFFFFF"
                            />
                          </svg>
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
                <div
                  className="col   "
                  data-aos="fade-up"
                  data-aos-duration={800}
                >
                  <div className="footer-item ">
                    <h4 className="footer-item__title fs-20  mb-20 fw-bold text-white">
                      Contact Us
                    </h4>
                    <div className="flex-align gap-20 mb-24">
                      <div className="">
                        <Link
                          href="tel:+91-8010344000"
                          className="text_gray-text hover_text_highlight hover-text-decoration-underline fw-medium mb-4 d-block"
                        >
                          +91-8010344000
                        </Link>
                        <Link
                          href="tel:+91-8468044000"
                          className="text_gray-text hover_text_highlight hover-text-decoration-underline fw-medium mb-0 d-block"
                        >
                          +91-8468044000
                        </Link>
                      </div>
                    </div>
                    <div className="flex-align gap-20 mb-24">
                      <div className="">
                        <Link
                          href="mailto:info@gdgoenkahealthcare.com"
                          className="text_gray-text hover_text_highlight hover-text-decoration-underline fw-medium"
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
                    <div className="flex-align gap-20">
                      <div className="">
                        <span className="text_gray-text fw-medium d-block mb-4">
                          N-86, Connaught Place,
                        </span>
                        <span className="text_gray-text fw-medium d-block mb-0">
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

        <div className="bg_highlight">
          <div className="container container--md">
            {/* bottom Footer */}
            <div className="row">
              <div className="bottom-footer  border-0 py-28">
                <div className="bottom-footer__inner  gap-3 flex-wrap justify-content-xl-between justify-content-center d-flex">
                  <p className="text-white text-xl-start text-center fs-14 md:fs-16">
                    GD Goenka Healthcare © 2025 All Rights Reserved.
                  </p>
                  <div className="footer-links fs-14 md:fs-16">
                    <Link
                      href="/privacy-policy"
                      className="text-white hover-text-decoration-underline fs-14 md:fs-16"
                    >
                      Privacy Policy
                    </Link>
                    <span className="text-white">|</span>
                    <Link
                      href="/fees-refund-and-cancellation-policy"
                      className="  text-white hover-text-decoration-underline fs-14 md:fs-16"
                    >
                      Fees Refund and Cancellation Policy
                    </Link>
                    <span className="text-white">|</span>
                    <Link
                      href="/terms-conditions"
                      className="  text-white hover-text-decoration-underline fs-14 md:fs-16"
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

  export default FooterFour;