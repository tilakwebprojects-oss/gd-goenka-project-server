"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import CourseService from "@/services/course";
import ContactModal from "./ContactModal";


const ExploreCourseOne = () => {
  const [categories, setCategories] = useState([]);
  const [activeTab, setActiveTab] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await CourseService.categoryList()
        const result = response.data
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
      iconInactive: "/assets/images/tabs-icons/Group5.png"
    },
    {
      _id: "2",
      title: "M-VOC",
      iconActive: "/assets/images/tabs-icons/Mvoc-white.png",
      iconInactive: "/assets/images/tabs-icons/Mvoc-black.png"
    },
    { 
      _id: "3",
      title: "Certificate",
      iconActive: "/assets/images/tabs-icons/Certificate.png",
      iconInactive: "/assets/images/tabs-icons/Certificateb.png"
    },
    {
      _id: "4",
      title: "Diploma",
      iconActive: "/assets/images/tabs-icons/Diploma.png",
      iconInactive: "/assets/images/tabs-icons/Diplomab.png"
    },
  ];
  
  
  
  return (
    <>
    <section className='explore-course py-120 bg-main-25 position-relative z-1'>
      <img
        src='assets/images/shapes/shape2.png'
        alt=''
        className='shape six animation-scalation'
      />
      <div className='container'>
        <div className='section-heading text-center style-flex gap-24'>
          <div className='section-heading__inner text-start'>
            <h2 className='mb-0 wow bounceIn'>
              Employment Ready Paramedical Course
            </h2>
          </div>
          <div className='section-heading__content'>
            <p className='section-heading__desc text-start mt-0  wow bounceInUp'>
              Explore our diverse paramedical courses at GD Goenka Healthcare, designed to equip you with essential skills for an excelling career in the healthcare industry.
            </p>
            {/* <Link
              href='/course-list-view'
              className='item-hover__text flex-align gap-8 text-main-600 mt-24 hover-text-decoration-underline transition-1'
              tabIndex={0}
            >
              See All Course
              <i className='ph ph-arrow-right' />
            </Link> */}
          </div>
        </div>
        <div className="nav-tab-wrapper  p-16 mb-40" >
          {/* Tabs Navigation */}
          <ul className="nav nav-pills common-tab gap-16 bg-white p-16 mb-40 nav-tab-wrapper" id="pills-tab" role="tablist">
            {/* <li className="nav-item" role="presentation">
              <button
                className="nav-link rounded-pill bg-main-25 text-md fw-medium text-neutral-500 flex-center w-100 gap-8 disabled"
                type="button"
                disabled
              >
                <i className="text-xl d-flex ph-bold ph-squares-four" />
                All Categories
              </button>
            </li> */}

            {categories.map((category) => {
                const icon = categoriesIcons.find((item) => item.title === category.title);
                return (
                  <li key={category._id} className="nav-item" role="presentation">
                    <button
                      className={`nav-link rounded-pill bg-main-25 text-md fw-medium text-neutral-500 flex-center w-100 gap-8 ${
                        activeTab === category._id ? "active" : ""
                      }`}
                      onClick={() => setActiveTab(category._id)}
                      type="button"
                      role="tab"
                    >
                      <img
                        src={
                          activeTab === category._id
                            ? icon?.iconActive
                            : icon?.iconInactive
                        }
                        width={20}
                        height={20}
                        alt={category.title}
                      />
                      {category.title}
                    </button>
                  </li>
                );
              })} 

          </ul>

          {/* Tabs Content */}
          <div className="tab-content" id="pills-tabContent">
            {categories.map((category) => (
              <div
                key={category._id}
                className={`tab-pane fade ${activeTab === category._id ? "show active" : ""}`}
                role="tabpanel"
              >
                <div className="row gy-4">
                  {category?.courseDetail.map((course) => (
                    <div
                      key={course._id}
                      className="col-lg-4 col-sm-6 wow fadeInUp"
                      data-aos="fade-up"
                      data-aos-duration={200}
                    >
                      <div className="course-item bg-white rounded-16 p-12 h-100 box-shadow-md">
                        <div className="course-item__thumb rounded-12 overflow-hidden position-relative">
                          <Link href={`/course-details/${course?.slug}`} className="w-100 h-100">
                            <img
                              src={course?.thumnailImage}
                              alt={course?.name}
                              className="course-item__img rounded-12 cover-img transition-2"
                            />
                          </Link>
                        </div>
                        <div className="course-item__content " >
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
                            // data-aos="fade-right"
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
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
      <ContactModal isButton={false}/>
 
    </>
  );
};

export default ExploreCourseOne;
