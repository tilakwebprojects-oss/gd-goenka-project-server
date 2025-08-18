"use client";
import Link from "next/link";
import { useState } from "react";
import ModalVideo from "react-modal-video";
const EventDetailsOne = () => {
  let [isOpen, setIsOpen] = useState(false);
  let [count, setCount] = useState(1);
  const [Person, setPerson] = useState([
    {
      img: "/assets/images/about/Shri-A-K-Goenka.jpg",

      name: "Shri A.K. Goenka",
      post: "Chairman, GD Goenka Group",
      title: "From The Chairman's Desk",
      isOpen: false,
      discription: [
        "At GD Goenka Group, we believe learning is the key to unlocking individual potential. Our commitment to excellence is seen in our state-of-the-art infrastructure, cutting-edge technology, and a highly qualified faculty devoted to holistic student development. Engaging activities ensure a therapeutic and beautiful learning experience.",
        "As our global students embark on the journey of self-discovery, they uncover roots connecting them to our rich cultural heritage. We blend traditional values with modern teaching methods, shaping global citizens who stand tall, live with courage, and excel wherever they go.",
        "As Chairman, I extend my heartfelt wishes for an academically fruitful year. Together, let’s continue striving for excellence and creating a community of lifelong learners.",
      ],
    },
    {
      img: "/assets/images/about/Mr-Nipun-Goenka.jpg",
      name: "Mr. Nipun Goenka",
      post: "Managing Director, GD Goenka Group",
      title: "From The Managing Director's Desk",
      isOpen: false,
      discription: [
        "Our Vision, Mission, and Values must be absorbed by each one of us. They should guide how we engage with students, collaborate with peers, and represent the institution to every parent we meet.",
      ],
    },
  ]);
  const handleReadMore = (id) => {
    const updatedPerson = [...Person];
    updatedPerson[id].isOpen = !updatedPerson[id].isOpen;
    setPerson(updatedPerson);
  };
  return (
    <section className="course-list-view pb-100 bg-white">
      <div className="container">
        <div className="py-30">
          <img
            src="assets/images/about/about-us-banner.jpg"
            alt=""
            className="rounded-12"
          />
        </div>
        <h1 className="display-6 mb-24 fw-semibold text-main">
          About GD Goenka Healthcare
        </h1>
        <p className="text-neutral-700">
          GD Goenka Healthcare is a premier healthcare education provider
          committed to producing highly skilled healthcare professionals
          equipped to meet industry demands. With over 30 years of excellence
          under the GD Goenka Group, the organization offers career-focused
          programs in paramedics and allied healthcare, adhering to both
          national and international standards. Our curriculum blends
          traditional and advanced classroom learning, lab simulations, and
          clinical internships, providing a comprehensive approach to healthcare
          education. Supported by strong industry partnerships and academic
          associations, GD Goenka Healthcare Academy ensures high employability
          rates for its skilled students. Additionally, the organization offers
          flexible financing options, including 0% interest EMIs, making
          healthcare education accessible to aspiring students across India.
        </p>
        <div className="row pt-90">
          <div className="col-lg-12">
            <div className="row">
              <div className="col-lg-6">
                <div className="row">
                  {Person.map((item, index) => (
                    <div key={index} className={`col-lg-6`}>
                      <div className="pb-40">
                        <img
                          src={item.img}
                          width={300}
                          height={300}
                          alt=""
                          className="w-100 rounded-12 border image-fit-value"
                        />
                        <div className=" mt-16">
                          <h3 className="title-ab">{item.name}</h3>
                          <p className="position-ab">{item.post}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-lg-6">
                <div className="quote-container">
                  <img
                    src="/assets/images/icons/quote.png"
                    alt=""
                    className="quote-icon"
                  />
                  <img
                    src="/assets/images/icons/quote.png"
                    alt=""
                    className="quote-icon end-quote"
                  />
                  <div className="quote-box">
                    <p className="para1">
                      "Greatness is not in where we stand but in what direction
                      we are moving. We must sail, sometimes with the wind and
                      sometimes against it—but sail we must, and not drift, nor
                      lie at anchor."
                    </p>
                    <p className="para2">Oliver Wendell Holmes</p>
                  </div>
                  <div>
                    <p className="para3">
                      Our Vision, Mission, and Values must be absorbed by each
                      one of us. They should guide how we engage with students,
                      collaborate with peers, and represent the institution to
                      every parent we meet.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* <div className="row">
                  <div className="col-md-6">
                    <div className="row">
                      <div className="   col-lg-4 p-20 d-flex justify-content-center align-items-center text-center">
                        <img
                          src="/shri-anjani-kumar-goenka.jpg"
                          width={300}
                          height={300}
                          alt=""
                        />
                      </div>
                      <div className="col-lg-8">
                        <h2 className="mb-16">From The Chairman's Desk</h2>
                        <ul className=" d-flex flex-column gap-8">
                          <li>
                            At GD Goenka Group, we believe learning is the key
                            to unlocking individual potential. Our commitment to
                            excellence is seen in our state-of-the-art
                            infrastructure, cutting-edge technology, and a
                            highly qualified faculty devoted to holistic student
                            development. Engaging activities ensure a
                            therapeutic and beautiful learning experience.
                          </li>
                          <li>
                            As our global students embark on the journey of
                            self-discovery, they uncover roots connecting them
                            to our rich cultural heritage. We blend traditional
                            values with modern teaching methods, shaping global
                            citizens who stand tall, live with courage, and
                            excel wherever they go.
                          </li>
                          <li>
                            As Chairman, I extend my heartfelt wishes for an
                            academically fruitful year. Together, let’s continue
                            striving for excellence and creating a community of
                            lifelong learners.
                          </li>
                          <li>Warm regards,</li>
                          <li style={{ fontWeight: "bold" }}>
                            Shri AK Goenka,
                          </li>
                          <li>Chairman, GD Goenka Group</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="row">
                      <div className="col-lg-4 p-20 d-flex justify-content-center align-items-center text-center">
                        <img
                          src="/nipun-goenka.jpg"
                          width={300}
                          height={300}
                          alt=""
                        />
                      </div>
                      <div className="  col-lg-8 d-flex flex-column gap-lg-5">
                        <h2 className="mb-16">
                          From The Managing Director's Desk
                        </h2>
                        <ul className=" d-flex flex-column gap-8">
                          <li>
                            Our Vision, Mission, and Values must be absorbed by
                            each one of us. They should guide how we engage with
                            students, collaborate with peers, and represent the
                            institution to every parent we meet.
                          </li>
                          <li>Warm regards,</li>
                          <li style={{ fontWeight: "bold" }}>
                            Shri Nipun Goenka,
                          </li>
                          <li>Managing Director, GD Goenka Group</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div> */}
            {/* <div className="row d-flex align-items-center flex-wrap">
                  <div className="col-lg-4 p-20 d-flex justify-content-center align-items-center text-center">
                    <img
                      src="/nipun-goenka.jpg"
                      width={300}
                      height={300}
                      alt=""
                    />
                  </div>
                  <div
                    className="col-lg-8 d-flex align-items-center justify-content-center justify-content-lg-start text-lg-start"
                    id="managingdirector"
                  >
                    <ul className="d-flex flex-column gap-8 text-center text-lg-start">
                      <li style={{ fontWeight: "bold" }}>Shri Nipun Goenka,</li>
                      <li>Managing Director, GD Goenka Group</li>
                    </ul>
                  </div>
                </div> */}

            <h3 className="mb-16 pt-60">
              Growing Need for Healthcare Professionals
            </h3>
            <ul className="list-dotted d-flex flex-column gap-8">
              <li>
                Advancements in medical technology leading to evolving
                healthcare needs.
              </li>
              <li>
                Increasing demand for skilled professionals in various
                healthcare fields.
              </li>
              <li>
                Vital contributions of Health & Safety, Emergency Support, and
                Corporate Welfare.
              </li>
              <li>
                Addressing the gap between workforce requirements and trained
                professionals.
              </li>
            </ul>
            {/* <p className='mt-16 text-neutral-700'>
                  These courses are commonly offered in both in-person and
                  online formats. Online courses often include video lectures,
                  interactive coding exercises, and discussion forums.
                </p> */}
            <div className="my-32">
              <div className="row gy-4">
                <div className="col-6">
                  <img
                    src="assets/images/about/image (1).png"
                    alt=""
                    className="rounded-16 w-100"
                  />
                </div>
                <div className="col-6">
                  <img
                    src="assets/images/about/image (3).png"
                    alt=""
                    className="rounded-16 w-100"
                  />
                </div>
              </div>
            </div>
            <h4 className="mb-16">
              Education and Training for Aspiring Professionals
            </h4>
            <ul className="list-dotted d-flex flex-column gap-8">
              <li>
                Providing structured learning programs for individuals pursuing
                healthcare careers.
              </li>
              <li>
                Delivering practical training to enhance professional
                capabilities.
              </li>
              <li>
                Designing courses that align with industry expectations and
                career growth.
              </li>
              <li>
                Preparing individuals to make meaningful contributions to
                healthcare.
              </li>
            </ul>
            {/* <p className='mt-16 text-neutral-700'>
                  Most Web Development Fundamentals courses do not have strict
                  prerequisites. They are often open to beginners, but having
                  some basic computer literacy and familiarity with web browsing
                  is beneficial
                </p> */}
            <span className="d-block border-bottom border-top-0 border-dashed border-main-100 my-32" />
            <h5 className="mb-16">
              Developing Skilled and Compassionate Professionals
            </h5>
            <ul className="list-dotted d-flex flex-column gap-8">
              <li>
                Strengthening technical expertise with a patient-centered
                approach.
              </li>
              <li>
                Instilling empathy and ethical principles in healthcare
                practices.
              </li>
              <li>
                Cultivating a workforce that blends knowledge with compassion.
              </li>
              <li>
                Enhancing communication and interpersonal skills for better
                patient care.
              </li>
            </ul>
            {/* <p className='mt-16 text-neutral-700'>
                  Web Development Fundamentals courses can vary in length,
                  ranging from a few weeks to a few months. It depends on the
                  depth of content covered and the pace of the course.
                </p> */}
            <div className="position-relative my-32">
              <img
                src={`https://img.youtube.com/vi/gAApx58uOII/hqdefault.jpg`}
                className="rounded-12 w-full"
                style={{ width: "100%" }}
                alt=""
              />
              <span
                onClick={() => setIsOpen(true)}
                className="play-button position-absolute start-50 top-50 translate-middle z-1 w-72 h-72 flex-center bg-main-two-600 text-white rounded-circle text-2xl"
              >
                <i className="ph-fill ph-play" />
              </span>
            </div>
            <h6 className="mb-16">Bridging the Gap in Healthcare Services</h6>
            <ul className="list-dotted d-flex flex-column gap-8">
              <li>
                Addressing the shortage of trained professionals in key areas.
              </li>
              <li>
                Upholding high standards in patient care and medical support.
              </li>
              <li>
                Partnering with institutions to ensure relevant and effective
                training.
              </li>
              <li>
                Contributing to the well-being of society through dedicated
                professionals.
              </li>
            </ul>
          </div>
          {/* <div className="col-lg-4">
                <div className="bg-white box-shadow-md rounded-12 p-12 d-flex flex-column gap-12 border border-neutral-30 mt--200px">
                  <div className="rounded-12 overflow-hidden">
                    <div className="position-relative">
                      <img
                        src="assets/images/thumbs/event-detail-img4.png"
                        className="rounded-12 cover-img"
                        alt=""
                      />
                      <span
                        onClick={() => setIsOpen(true)}
                        className="play-button position-absolute start-50 top-50 translate-middle z-1 w-72 h-72 flex-center bg-main-600 text-white rounded-circle text-2xl"
                      >
                        <i className="ph-fill ph-play" />
                      </span>
                      <h3 className="text-white bg-main-two-600 mb-0 px-32 py-16 rounded-top-start-8px position-absolute inset-inline-end-0 inset-block-end-0 fw-medium">
                        $199
                      </h3>
                    </div>
                  </div>
                  <div className="rounded-12 bg-main-25 p-24 ">
                    <div className=" flex-between flex-wrap gap-16 border-bottom border-dashed border-top-0 border-end-0 border-start-0 border-neutral-40 pb-16 mb-16">
                      <div className="flex-align gap-12">
                        <span className="text-neutral-700 text-2xl d-flex">
                          <i className="ph-bold ph-calendar-dot" />
                        </span>
                        <span className="text-neutral-700 text-lg fw-normal">
                          Start Date
                        </span>
                      </div>
                      <span className="text-lg fw-medium text-neutral-700">
                        12/05/24
                      </span>
                    </div>
                    <div className=" flex-between flex-wrap gap-16 border-bottom border-dashed border-top-0 border-end-0 border-start-0 border-neutral-40 pb-16 mb-16">
                      <div className="flex-align gap-12">
                        <span className="text-neutral-700 text-2xl d-flex">
                          {" "}
                          <i className="ph-bold ph-clock" />
                        </span>
                        <span className="text-neutral-700 text-lg fw-normal">
                          Start Time
                        </span>
                      </div>
                      <span className="text-lg fw-medium text-neutral-700">
                        05:00 PM
                      </span>
                    </div>
                    <div className=" flex-between flex-wrap gap-16 border-bottom border-dashed border-top-0 border-end-0 border-start-0 border-neutral-40 pb-16 mb-16">
                      <div className="flex-align gap-12">
                        <span className="text-neutral-700 text-2xl d-flex">
                          <i className="ph-bold ph-calendar-dot" />
                        </span>
                        <span className="text-neutral-700 text-lg fw-normal">
                          End Time
                        </span>
                      </div>
                      <span className="text-lg fw-medium text-neutral-700">
                        08:00 PM
                      </span>
                    </div>
                    <div className=" flex-between flex-wrap gap-16 border-bottom border-dashed border-top-0 border-end-0 border-start-0 border-neutral-40 pb-16 mb-16">
                      <div className="flex-align gap-12">
                        <span className="text-neutral-700 text-2xl d-flex">
                          {" "}
                          <i className="ph-bold ph-clock" />
                        </span>
                        <span className="text-neutral-700 text-lg fw-normal">
                          End Date
                        </span>
                      </div>
                      <span className="text-lg fw-medium text-neutral-700">
                        20/05/24
                      </span>
                    </div>
                    <div className=" flex-between flex-wrap gap-16 border-bottom border-dashed border-top-0 border-end-0 border-start-0 border-neutral-40 pb-16 mb-16">
                      <div className="flex-align gap-12">
                        <span className="text-neutral-700 text-2xl d-flex">
                          <i className="ph-bold ph-users-three" />
                        </span>
                        <span className="text-neutral-700 text-lg fw-normal">
                          Ongoing
                        </span>
                      </div>
                      <span className="text-lg fw-medium text-neutral-700">
                        5.5k
                      </span>
                    </div>
                    <div className=" flex-between flex-wrap gap-16">
                      <div className="flex-align gap-12">
                        <span className="text-neutral-700 text-2xl d-flex">
                          {" "}
                          <i className="ph-bold ph-map-pin-line" />{" "}
                        </span>
                        <span className="text-neutral-700 text-lg fw-normal">
                          Location
                        </span>
                      </div>
                      <span className="text-lg fw-medium text-neutral-700">
                        Coppell, Virginia
                      </span>
                    </div>
                  </div>
                  <div className="rounded-12 bg-main-25 p-24 ">
                    <div className=" flex-between flex-wrap gap-16 border-bottom border-dashed border-top-0 border-end-0 border-start-0 border-neutral-40 pb-16 mb-16">
                      <h2 className="mb-0">$199</h2>
                      <div className="border border-neutral-30 rounded-pill p-4 bg-white max-w-176 w-100 d-flex justify-content-between">
                        <button
                          onClick={() => setCount(count - 1)}
                          disabled={count === 1}
                          type="button"
                          className="quantity__minus item-active-effect transition-1 flex-shrink-0 text-main-600 text-xl hover-text-white w-44 h-44 rounded-circle bg-main-50 hover-bg-main-600 hover-border-main-600 hover-text-white flex-center"
                        >
                          <i className="ph-bold ph-minus" />
                        </button>
                        <input
                          type="text"
                          className="quantity__input flex-grow-1 common-input border-0 text-center text-32 fw-semibold text-neutral-700 p-0"
                          value={count}
                        />
                        <button
                          onClick={() => setCount(count + 1)}
                          type="button"
                          className="quantity__plus item-active-effect transition-1 flex-shrink-0 text-main-600 text-xl hover-text-white w-44 h-44 rounded-circle bg-main-50 hover-bg-main-600 hover-border-main-600 hover-text-white flex-center"
                        >
                          <i className="ph-bold ph-plus" />
                        </button>
                      </div>
                    </div>
                    <div className=" flex-between flex-wrap gap-16 border-bottom border-dashed border-top-0 border-end-0 border-start-0 border-neutral-40 pb-16 mb-16">
                      <div className="flex-align gap-12">
                        <span className="text-neutral-700 text-2xl d-flex">
                          <i className="ph-bold ph-file-text" />
                        </span>
                        <span className="text-neutral-700 text-lg fw-normal">
                          Total Quantity
                        </span>
                      </div>
                      <span className="text-lg fw-medium text-neutral-700">
                        01
                      </span>
                    </div>
                    <div className=" flex-between flex-wrap gap-16">
                      <div className="flex-align gap-12">
                        <span className="text-neutral-700 text-2xl d-flex">
                          {" "}
                          <i className="ph-bold ph-tag" />
                        </span>
                        <span className="text-neutral-700 text-lg fw-normal">
                          Total Price
                        </span>
                      </div>
                      <span className="text-lg fw-medium text-neutral-700">
                        $199
                      </span>
                    </div>
                  </div>
                  <span className="d-block border-bottom border-top-0 border-dashed border-main-100 my-32" />
                  <Link
                    href="/contact"
                    className="btn btn-main rounded-pill flex-center gap-8"
                  >
                    Join Now
                    <i className="ph-bold ph-arrow-up-right d-flex text-lg" />
                  </Link>
                  <ul className="social-list flex-center gap-8 mt-24">
                    <li className="social-list__item">
                      <a
                        href="https://www.facebook.com"
                        className="text-main-600 text-xl hover-text-white w-44 h-44 rounded-circle bg-main-50 hover-bg-main-600 hover-border-main-600 hover-text-white flex-center"
                      >
                        <i className="ph-bold ph-facebook-logo" />
                      </a>
                    </li>
                    <li className="social-list__item">
                      <a
                        href="https://www.twitter.com"
                        className="text-main-600 text-xl hover-text-white w-44 h-44 rounded-circle bg-main-50 hover-bg-main-600 hover-border-main-600 hover-text-white flex-center"
                      >
                        <i className="ph-bold ph-twitter-logo" />
                      </a>
                    </li>
                    <li className="social-list__item">
                      <a
                        href="https://www.linkedin.com"
                        className="text-main-600 text-xl hover-text-white w-44 h-44 rounded-circle bg-main-50 hover-bg-main-600 hover-border-main-600 hover-text-white flex-center"
                      >
                        <i className="ph-bold ph-instagram-logo" />
                      </a>
                    </li>
                    <li className="social-list__item">
                      <a
                        href="https://www.pinterest.com"
                        className="text-main-600 text-xl hover-text-white w-44 h-44 rounded-circle bg-main-50 hover-bg-main-600 hover-border-main-600 hover-text-white flex-center"
                      >
                        <i className="ph-bold ph-pinterest-logo" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div> */}
        </div>
      </div>
      <ModalVideo
        channel="youtube"
        autoplay
        isOpen={isOpen}
        videoId="gAApx58uOII"
        onClose={() => setIsOpen(false)}
        allowFullScreen
      />
    </section>
  );
};

export default EventDetailsOne;
