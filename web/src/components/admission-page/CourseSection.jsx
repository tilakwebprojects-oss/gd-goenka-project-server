"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import CourseService from "@/services/course";
import ContactModal from "../ContactModal";

const CourseSection = ({isCenter, centerNameSelected, stateSelected, type}) => {
  const [categories, setCategories] = useState([]);
  const [activeTab, setActiveTab] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await CourseService.categoryList();
        const result = response.data;
        if (result?.length > 0) {
          setCategories(result);
          setActiveTab(result[0]?._id); // Set first category as active
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);

  const categoriesIcons = [
    {
      _id: "1",
      title: "B-VOC",
      iconActive: "/assets/images/tabs-icons/Bvoc.png",
      iconInactive: "/assets/images/tabs-icons/Group5.png",
    },
    {
      _id: "2",
      title: "M-VOC",
      iconActive: "/assets/images/tabs-icons/Mvoc-white.png",
      iconInactive: "/assets/images/tabs-icons/Mvoc-black.png",
    },
    {
      _id: "3",
      title: "Certificate",
      iconActive: "/assets/images/tabs-icons/Certificate.png",
      iconInactive: "/assets/images/tabs-icons/Certificateb.png",
    },
    {
      _id: "4",
      title: "Diploma",
      iconActive: "/assets/images/tabs-icons/Diploma.png",
      iconInactive: "/assets/images/tabs-icons/Diplomab.png",
    },
  ];

  return (
    <section className="explore-course position-relative py-50 course-container">
      <div className=" d-flex flex-column justify-content-between align-items-center">
        <h4 className="why-us-subheading">OUR COURSES</h4>
        <h2 className="why-us-heading">
             GD Goenka{" "}
            <span
              className="fw-semibold"
              style={{ color: "#123884", }}
            >
              Healthcare Courses
            </span>
          </h2>
          {/* <p className="why-us-para text-center ">The comprehensive and top-notch courses at GD Goenka Healthcare comprise explicit and advanced degree, diploma and certificate programs to launch your career in the healthcare sector.</p> */}
        <div>
          <div className="media-tabs pt-30 d-flex justify-content-center gap-16">
            <button
              className={`media-tab${
                activeTab === categories[0]?._id ? " active" : ""
              }`}
              type="button"
              onClick={() => setActiveTab(categories[0]?._id)}
              disabled={categories.length === 0}
            >
              {categories[0]?.title}
            </button>
            {categories.slice(1).map((category) => {
              return (
                <button
                  key={category._id}
                  className={`media-tab${
                    activeTab === category._id ? " active" : ""
                  }`}
                  type="button"
                  onClick={() => setActiveTab(category._id)}
                >
                  {category.title}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div
      >
        <div className="container mt-40">
          {/* Tabs Content */}
          <div className="tab-content" id="pills-tabContent">
            {categories.map((category) => (
              <div
                key={category._id}
                className={`tab-pane fade ${
                  activeTab === category._id ? "show active" : ""
                }`}
                role="tabpanel"
              >
                <div className="row gy-4">
                  {category?.courseDetail.map((course) => (
                    <div
                      key={course._id}
                      className="col-lg-4 col-xl-3 col-sm-6 wow fadeInUp"
                      data-aos="fade-up"
                      data-aos-duration={200}
                    >
                      <div className="course-item bg-white rounded-16 p-12 h-100 box-shadow-md">
                        <div className="course-item__thumb rounded-12 overflow-hidden position-relative">
                          {/* <Link
                            href={`/course-details/${course?.slug}`}
                            className="w-100 h-100"
                          ></Link> */}
                            <img
                              src={course?.thumnailImage}
                              alt={course?.name}
                              className="course-item__img rounded-12 cover-img transition-2"
                            />
                          
                        </div>
                        <div className="course-item__content "
                        style={{paddingBottom: "10px", paddingTop: "24px"}}
                        >
                          <div>
                            <h4 style={{fontSize: "14px", fontWeight: "500"}} className="geist-500">
                              <Link
                                href={`/course-details/${course?.slug}`}
                                className="link text-line-2 "
                                style={{fontSize: "14px", fontWeight: "500"}}
                              ></Link>
                                {course?.name}
                              
                            </h4>
                          </div>
                          <div className="flex-between gap-8 flex-wrap fs-4 ">
                            <div className="flex-align gap-8">
                              <span className="text-neutral-700 text-sm d-flex">
                                <i className="ph-bold ph-clock" />
                              </span>
                              <span className="text-neutral-700 text-sm fw-light">
                                {course?.courseDuration}
                              </span>
                            </div>
                            <div className="d-flex align-center gap-8">
                              <span className="text-neutral-700 text-sm d-flex">
                                <img src="assets/images/landing-page/eligibility.svg" alt="" />
                              </span>
                              <span className="text-neutral-700 text-sm fw-light">
                                {course?.courseEligibility}
                              </span>
                            </div>
                          </div>
                          <div className="flex-between gap-8 flex-wrap">
                            <div className="flex-align gap-4">
                              <span className="text-sm fw-light text-warning-600 d-flex">
                                <i className="ph-fill ph-star" />
                              </span>
                              <span className="text-neutral-700 text-sm fw-light">
                                {course?.rating}{" "}
                                <span className="text-neutral-500"></span>
                                {/* <span className='text-neutral-100'>(6.4k)</span> */}
                              </span>
                            </div>
                            <div
                              className="flex-align gap-8 "
                              style={{
                                // width: '120px',
                                height: "50px",
                                alignItems: "center",
                              }}
                            >
                              {course?.academicsLogo && (
                                <img
                                  src={course?.academicsLogo}
                                  alt="GD"
                                  style={{
                                    width: "35px",
                                    height: "25px",
                                    objectFit: "contain",
                                  }}
                                />
                              )}
                              {course?.academicsLogoTwo && (
                                <img
                                  src={course?.academicsLogoTwo}
                                  alt="GD"
                                  style={{
                                    width: "28px",
                                    height: "20px",
                                    objectFit: "contain",
                                  }}
                                />
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="d-flex justify-content-center align-items-center pt-16"
                        style={{ borderTop: "1px solid #B1A346" }}
                        >
                          <button
                            // data-aos="fade-right"
                            data-bs-toggle="modal"
                            data-bs-target="#myModal"
                            className="d-flex align-items-center gap-8  hover-text-decoration-underline transition-1 fw-semibold"
                            style={{color: "#0E2A5F"}}
                            tabIndex={0}
                          >
                            Enquire Now
                            <i className="ph ph-arrow-right" style={{color: "#0E2A5F"}}/>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <ContactModal isCenter={isCenter} centerNameSelected={centerNameSelected} stateSelected={stateSelected} isButton={false} type={type}/>
    </section>
  );
};

export default CourseSection;
