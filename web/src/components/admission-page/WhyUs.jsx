// import Heading from "@/components/reusable/heading";
// import Container from "@/components/ui/container";
import Image from "next/image";
import React from "react";
// import ButtonOne from "../../reusable/button-one";

const WhyUs = () => {
  return (
      <div
        className="why-us-container"
      >
        {/* Image grid on the left */}
        <div className="image-grid">
            {/* First image: spans two rows, first column */}
            <div
              className="item-1"
            >
              <Image
                alt="bjp"
                src="/assets/images/admission-page/3930a4e3-3a6b-4cd8-a3a0-13928e71f921.jpg"
                width={1000}
                height={1000}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "12px",
                }}
              />
            </div>
            {/* Second image: row 1, column 2 */}
            <div
              className="item-2"
            >
              <Image
                alt="bjp"
                src="/assets/images/admission-page/09a2fc6a-91e8-4b93-93e7-3d0f7e1f23a8.jpg"
                width={1000}
                height={1000}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "12px",
                }}
              />
            </div>
            {/* Third image: row 2, column 2 */}
            <div
              className="item-3"
            >
              <Image
                alt="bjp"
                src="/assets/images/admission-page/6ddf7d9e-1990-4691-bef3-cc6f95e50849.jpg"
                width={1000}
                height={1000}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "12px",
                }}
              />
          </div>
        </div>
        {/* Text content on the right */}
        <div className="text-content">
          {/* <h4 className="why-us-subheading" style={{color: "#B1A346", fontWeight: "500"}} >WHY US?</h4> */}

          <h2 className="why-us-heading">
            Why{" "}
            <span
              
              style={{ color: "#123884", fontWeight: "600", fontSize: "2.5rem" }}
            >
              GD Goenka Healthcare
            </span>
          </h2>
          <p
            className="why-us-para"
          >
            The foundation for your healthcare career journey starts with GD Goenka Healthcare, a hub for paramedical aspirants destined for an established career in the healthcare industry.
          </p>
          <ul
            className="why-us-list"
            style={{
              // listStyleType: "disc",
              // paddingLeft: "",
              marginBottom: 0,
            //   gap: "1rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "start",
            }}
          >
            <div
              className="d-flex justify-content-start align-items-center"
              style={{ gap: "0.875rem" }}
            >
              <img src="/assets/images/admission-page/target.svg" alt="" />
              <li className="text-start">
                30 successful years of shaping futures in education as the GD Goenka brand.
              </li>
            </div>
            <div
              className="d-flex justify-content-start align-items-center"
              style={{ gap: "0.875rem" }}
            >
              <img src="/assets/images/admission-page/target.svg" alt="" />
              <li className="text-start" >
                Training by experts in tech-enabled classrooms and labs under experienced healthcare professionals.
              </li>
            </div>
            <div
              className="d-flex justify-content-start align-items-center"
              style={{ gap: "0.875rem" }}
            >
              <img src="/assets/images/admission-page/target.svg" alt="" />
              <li className="text-start">
                Fully equipped labs & 100% placement support to build your career in the healthcare world.
              </li>
            </div>
          </ul>
          <a href="/" className="why-us-btn mt-sm-2 mt-lg-4">
            Read More
          </a>
        </div>
      </div>
  );
};

export default WhyUs;
