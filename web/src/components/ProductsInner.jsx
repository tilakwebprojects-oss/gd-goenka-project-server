"use client";
import Link from "next/link";
import { useState } from "react";
import ReactSlider from "react-slider";

const ProductsInner = () => {
  const [values, setValues] = useState([100, 1000]);
  let [sidebarActive, setSidebarActive] = useState(false);
  let sidebarControl = () => {
    setSidebarActive(!sidebarActive);
  };
  return (
    <section
      className='course-list-view py-120 background-img bg-img'
      data-background-image='assets/images/bg/gradient-bg.png'
    >
      <div className={`side-overlay ${sidebarActive ? "show" : ""}`}></div>
      <div className='container'>
        <div className='row'>

          <div className='col-lg-12'>
            <div className='flex-between gap-16 flex-wrap mb-40'>
              <span className='text-neutral-500'>
                Showing 9 of 600 Results{" "}
              </span>
              <div className='flex-align gap-16'>
                <div className='flex-align gap-8'>
                  <span className='text-neutral-500 flex-shrink-0'>
                    Sort By :
                  </span>
                  <select className='form-select ps-20 pe-28 py-8 fw-medium rounded-pill bg-main-25 border border-neutral-30 text-neutral-700'>
                    <option value={1}>Newest</option>
                    <option value={1}>Trending</option>
                    <option value={1}>Popular</option>
                  </select>
                </div>
                <button
                  type='button'
                  onClick={sidebarControl}
                  className='list-bar-btn text-xl w-40 h-40 bg-main-600 text-white rounded-8 flex-center d-lg-none'
                >
                  <i className='ph-bold ph-funnel' />
                </button>
              </div>
            </div>
            <div className='row gy-4'>
              <div className='col-md-4 col-sm-6 col-xs-6'>
                <div className='scale-hover-item bg-white rounded-16 p-12 h-100 box-shadow-md'>
                  <div className='course-item__thumb rounded-12 bg-main-25 overflow-hidden position-relative max-h-unset min-h-252'>
                    <Link
                      href='/center-details'
                      className='w-100 h-100 d-flex justify-content-center align-items-center min-h-inherit'
                    >
                      <img
                        src='assets/images/thumbs/product-img1.png'
                        alt='Course Image'
                        className='scale-hover-item__img rounded-12 transition-2'
                      />
                    </Link>

                  </div>
                  <div className='pt-32 pb-24 px-16 position-relative'>
                    <div className=''>
                      <div className='d-flex align-items-center justify-content-between mb-16'>
                        <h5 className='mb-0'>
                          <Link
                            href='/center-details'
                            className='link text-line-1'
                          >
                            Nike Air Force
                          </Link>
                        </h5>

                      </div>

                    </div>
                  </div>
                </div>
              </div>

            </div>
            {/* <ul className='pagination mt-40 flex-align gap-12 flex-wrap justify-content-center'>
              <li className='page-item'>
                <a
                  className='page-link text-neutral-700 fw-semibold w-40 h-40 bg-main-25 rounded-circle hover-bg-main-600 border-neutral-30 hover-border-main-600 hover-text-white flex-center p-0'
                  href='#'
                >
                  <i className='ph-bold ph-caret-left' />
                </a>
              </li>
              <li className='page-item'>
                <a
                  className='page-link text-neutral-700 fw-semibold w-40 h-40 bg-main-25 rounded-circle hover-bg-main-600 border-neutral-30 hover-border-main-600 hover-text-white flex-center p-0'
                  href='#'
                >
                  1
                </a>
              </li>
              <li className='page-item'>
                <a
                  className='page-link text-neutral-700 fw-semibold w-40 h-40 bg-main-25 rounded-circle hover-bg-main-600 border-neutral-30 hover-border-main-600 hover-text-white flex-center p-0'
                  href='#'
                >
                  2
                </a>
              </li>
              <li className='page-item'>
                <a
                  className='page-link text-neutral-700 fw-semibold w-40 h-40 bg-main-25 rounded-circle hover-bg-main-600 border-neutral-30 hover-border-main-600 hover-text-white flex-center p-0'
                  href='#'
                >
                  3
                </a>
              </li>
              <li className='page-item'>
                <a
                  className='page-link text-neutral-700 fw-semibold w-40 h-40 bg-main-25 rounded-circle hover-bg-main-600 border-neutral-30 hover-border-main-600 hover-text-white flex-center p-0'
                  href='#'
                >
                  ...
                </a>
              </li>
              <li className='page-item'>
                <a
                  className='page-link text-neutral-700 fw-semibold w-40 h-40 bg-main-25 rounded-circle hover-bg-main-600 border-neutral-30 hover-border-main-600 hover-text-white flex-center p-0'
                  href='#'
                >
                  <i className='ph-bold ph-caret-right' />
                </a>
              </li>
            </ul> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsInner;
