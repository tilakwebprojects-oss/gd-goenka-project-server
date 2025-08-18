"use client";
import Link from "next/link";
import { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import ContactModal from "./ContactModal";

const CenterDetailsInner = ({ data }) => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
    <section className="py-120">
      <div className="container">
        <div className="row gy-4">
          <div className="col-xxl-6 col-lg-6">
            <div className="product-big-thumbs bg-main-25 rounded-12 border border-neutral-30 p-24">
              <Swiper
                modules={[Thumbs, Navigation]}
                thumbs={{ swiper: thumbsSwiper }}
                className="big-thumbs-slider"
                
              >
                {data?.banner?.map((item, index) => (
                  <SwiperSlide key={index} className="center_slides">
                    <img
                    
                      src={item || "/assets/images/thumbs/product-big-img1.png"}
                      alt={`Banner ${index + 1}`}
                      style={{width: "100%", height: "100%", objectFit: "cover"}}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <div className="mt-24">
              <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={10}
                slidesPerView={4}
                breakpoints={{
                  0: { slidesPerView: 2 },
                  425: { slidesPerView: 3 },
                  768: { slidesPerView: 4 },
                }}
                watchSlidesProgress
                className="product-small-thumbs small-thumbs-slider"
              >
                {data?.banner?.map((item, index) => (
                  <SwiperSlide key={index}>
                    <div style={{cursor:"pointer"}} className="bg-main-25 thumbnail_slider rounded-8 border border-neutral-30  d-flex justify-content-center align-items-center">
                      <img
                        src={item || "/assets/images/thumbs/product-small-img1.png"}
                        alt={`Small ${index + 1}`}
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

          <div className="col-xxl-1 d-xxl-block d-none" />
          <div className="col-xxl-5 col-lg-6">
            <div className="">
              <div className="d-flex flex-column gap-24 align-items-start">
                <h3 className="mb-0">{data?.name}</h3>
                <Link href={data?.location} target="_blank">
                  <span
                    className="text-uppercase text-md text-success-600 fw-semibold"
                    style={{ cursor: "pointer" }}
                  >
                    GET DIRECTION{" "}
                    <span>
                      <i className="ph-bold ph-arrow-up-right d-flex text-lg"></i>
                    </span>
                  </span>
                </Link>
                <p className="text-neutral-500">{data?.address}</p>
              </div>
              <span className="d-block border border-neutral-30 border-dashed my-32" />
              <p>{data?.aboutDescription}</p>
            </div>

            <span className="d-block border border-neutral-30 border-dashed my-32" />

            <div className="d-flex gap-24">
              <div className="flex-grow-1">
                <ContactModal
                  btnClassName={
                    "btn btn-main rounded-pill flex-align gap-8 w-100"
                  }
                />
              </div>
              <a
                className="flex-grow-1 btn btn-outline-main rounded-pill flex-align gap-8"
                href="/all-courses"
              >
                <i className="ph ph-graduation-cap d-sm-flex d-none"></i>Browse
                Course
              </a>
            </div>
          </div>
        </div>

        <div className="pt-120">
          <div className="border border-neutral-30 rounded-12 bg-main-25 p-32">
            <div className="d-flex align-items-center flex-wrap gap-32">
              <div
                style={{ width: "200px", height: "200px" }}
                className="rounded-12 overflow-hidden"
              >
                <img src={data?.thumnailImage} alt="" className="w-100 h-100" />
              </div>
              <div>
                <h3 className="mb-24">Overview</h3>
                <p className="text-neutral-500 max-w-454">
                  {data?.aboutDescription}
                </p>
              </div>
            </div>
            <span className="d-block border border-neutral-30 border-dashed mt-32" />
            <div className="html-text-content mt-20">
              <div
                dangerouslySetInnerHTML={{ __html: data?.description }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CenterDetailsInner;
