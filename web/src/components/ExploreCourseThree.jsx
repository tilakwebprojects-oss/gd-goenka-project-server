"use client";
import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import CourseService from "@/services/course";
import ContactModal from "./ContactModal";
import Image from "next/image";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const ExploreCourseThree = () => {
  const [categories, setCategories] = useState([]);
  const [activeTab, setActiveTab] = useState("");
  const [loading, setLoading] = useState(false);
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
      iconActive: "/assets/images/tabs-icons/bvoc.jpg",
      iconInactive: "/assets/images/tabs-icons/bvoc.jpg",
    },
    {
      _id: "2",
      title: "M-VOC",
      iconActive: "/assets/images/tabs-icons/mvoc.jpg",
      iconInactive: "/assets/images/tabs-icons/mvoc.jpg",
    },
    {
      _id: "3",
      title: "Certificate",
      iconActive: "/assets/images/tabs-icons/certificate.jpg",
      iconInactive: "/assets/images/tabs-icons/certificate.jpg",
    },
    {
      _id: "4",
      title: "Diploma",
      iconActive: "/assets/images/tabs-icons/diploma.jpg",
      iconInactive: "/assets/images/tabs-icons/diploma.jpg",
    },
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <>
      <section className="explore-course explore-course-three slider-dots-yellow py-90 bg_blue position-relative z-1 overflow-hidden">
        <img
          src="assets/images/shapes/shape2.png"
          alt=""
          className="shape six animation-scalation"
        />
        <div className="container container--md">
          <div className="row gy-xl-0 gy-5  align-items-center">
            <div className="col-xl-7 text-center text-md-start">
              <h2 className="mb-20 wow bounceIn text-white fs-26 sm:fs-28 md:fs-32 xl:fs-36 xxl:fs-40 fw-medium text-center text-md-start">
                Allied & Healthcare Courses for a{" "}
                <span className="fw-bold"> Job-Ready Future </span>
              </h2>
              <p className=" fs-16 text-white wow bounceInUp fw-medium mb-40">
                Explore our diverse paramedical courses at GD Goenka Healthcare,
                designed to equip you with essential skills for an excelling
                career in the healthcare industry.
              </p>
              {/* Tabs Navigation */}
              <ul
                className="nav nav-pills image-tab gap-16 mb-40 nav-tab-wrapper flex-wrap justify-content-center justify-content-md-start"
                id="pills-tab"
                role="tablist"
              >
                {categories.map((category) => {
                  const icon = categoriesIcons.find(
                    (item) => item.title === category.title
                  );
                  return (
                    <li
                      key={category._id}
                      className="nav-item overflow-hidden "
                      role="presentation"
                    >
                      <button
                        className={`nav-link  bg_blue fs-16 fw-medium text-neutral-500 flex-center w-100 overflow-hidden ${
                          activeTab === category._id ? "active" : ""
                        }`}
                        onClick={() => {
                          setLoading(true);
                          setActiveTab(category._id);
                          setTimeout(() => {
                            setLoading(false);
                          }, 500);
                        }}
                        type="button"
                        role="tab"
                      >
                        <Image
                          src={
                            activeTab === category._id
                              ? icon?.iconActive
                              : icon?.iconInactive
                          }
                          width={154}
                          height={146}
                          alt={category.title}
                          className="d-none d-md-inline-block"
                        />
                        <span className="text-white fw-medium border-1 border-light d-flex align-items-center justify-content-center w-100 py-10 border-solid rounded-5 border-top-right-radius-0 border-top-left-radius-0 px-6 fs-14 md:fs-16">
                          {category.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <ul className="d-inline-flex mt-lg-5 mt-4 flex-wrap justify-content-lg-start justify-content-center gap-16 ">
                <li>
                  <button
                    data-bs-toggle="modal"
                    data-bs-target="#myModal"
                    className="rounded-4 btn fs-14 lg:fs-16 bg-white text-main fw-semibold flex-align d-inline-flex "
                  >
                    Enquire Now
                    <i className="ph-bold ph-arrow-up-right d-flex text-lg" />
                  </button>
                </li>
                <li>
                  <Link
                    href="/testimonial"
                    className="rounded-4 btn fs-14 lg:fs-16 bg-white text-main fw-semibold flex-align d-inline-flex "
                  >
                    Student Testimonials
                    <i className="ph-bold ph-arrow-up-right d-flex text-lg" />
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col-xl-5">
              <Suspense fallback={<div>Loading...</div>}>
                <div
                  className="nav-tab-wrapper"
                  style={{ opacity: loading ? 0 : 1 }}
                >
                  {/* Tabs Content */}
                  <div className="tab-content" id="pills-tabContent">
                    {categories.map((category) => (
                      <div
                        key={category._id}
                        className={`tab-pane ${
                          activeTab === category._id ? "show active" : ""
                        }`}
                        role="tabpanel"
                      >
                        <Slider {...sliderSettings} className="course-slider">
                          {category?.courseDetail.map((course) => (
                            <div key={course._id}>
                              <div>
                                <div className="course-item bg-white h-100 box-shadow-md position-relative">
                                  <div className="course-item__thumb overflow-hidden h-100">
                                    <Link
                                      href={`/course-details/${course?.slug}`}
                                      className="w-100 h-100"
                                    >
                                      <Image
                                        src={course?.thumnailImage}
                                        alt={course?.name}
                                        width={467}
                                        height={533}
                                        className="course-item__img cover-img transition-2"
                                        style={{ height: "533px" }}
                                      />
                                    </Link>
                                  </div>
                                  <div className="course-badge fs-16lg:fs-20 fw-semibold">
                                    Courses You Shouldn’t Miss
                                  </div>
                                  <div className="course-item__content position-absolute ">
                                    <div className="mb-10 border-bottom border-highlight-600 w-100">
                                      <h4>
                                        <Link
                                          href={`/course-details/${course?.slug}`}
                                          className="link text-line-2 fs-20 text-white hover_text_highlight"
                                        >
                                          {course?.name}
                                        </Link>
                                      </h4>
                                    </div>
                                    <div className="flex-between gap-8 flex-wrap mb-16">
                                      <div className="flex-align gap-8">
                                        <span className="text-white text-2xl d-flex">
                                          <i className="ph-bold ph-clock" />
                                        </span>
                                        <span className="text-white text-lg fw-medium">
                                          {course?.courseDuration}
                                        </span>
                                      </div>
                                      <div className="flex-align gap-8">
                                        <span className="text-white text-2xl d-flex">
                                          <i className="ph-bold ph-user-check" />
                                        </span>
                                        <span className="text-white text-lg fw-medium">
                                          {course?.courseEligibility}
                                        </span>
                                      </div>
                                    </div>
                                    <div className="flex-between gap-8 flex-wrap">
                                      <div className="flex-align gap-4">
                                        <span className="text-2xl fw-medium text-warning-600 d-flex">
                                          <i className="ph-fill ph-star" />
                                        </span>
                                        <span className="text-lg text-white">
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
                                              width: "90px",
                                              height: "45px",
                                              objectFit: "contain",
                                              filter: "brightness(0) invert(1)",
                                            }}
                                          />
                                        )}
                                        {course?.academicsLogoTwo && (
                                          <img
                                            src={course?.academicsLogoTwo}
                                            alt="GD"
                                            style={{
                                              width: "90px",
                                              height: "45px",
                                              objectFit: "contain",
                                              filter: "brightness(0) invert(1)",
                                            }}
                                          />
                                        )}
                                      </div>
                                    </div>
                                    <div className="d-flex justify-content-center align-items-center gap-8 pt-24 border-top border-neutral-50 mt-10 border-dashed border-0">
                                      <button
                                        // data-aos="fade-right"
                                        data-bs-toggle="modal"
                                        data-bs-target="#myModal"
                                        className="d-flex align-items-center gap-8 text_highlight hover-text-decoration-underline transition-1 fw-semibold"
                                        tabIndex={0}
                                      >
                                        Enquire Now
                                        <i className="ph ph-arrow-right" />
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </Slider>
                      </div>
                    ))}
                  </div>
                </div>
              </Suspense>
            </div>
          </div>
        </div>
      </section>
      <ContactModal isButton={false} />
    </>
  );
};

export default ExploreCourseThree;
