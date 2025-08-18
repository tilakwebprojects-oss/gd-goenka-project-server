"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import Service from "@/services/contact";
// import bootstrap from "bootstrap/dist/js/bootstrap.bundle.min.js";
import toast from "react-hot-toast";
import StateCityService from "@/services/StateCityService";
import CenterService from "@/services/center";
import CourseService from "@/services/course";
import { useRouter } from "next/navigation";

// import { ChevronLeft, ChevronRight,  } from "lucide-react";
const desktopSlides = [
  "/assets/images/admission-page/banner (1).jpg",
  "/assets/images/admission-page/banner (2).jpg",
  "/assets/images/admission-page/banner (3).jpg",
  "/assets/images/admission-page/banner (4).png",
  "/assets/images/admission-page/placement-new.png",
];

const mobileSlides = [
  "/assets/images/admission-page/Mobile1.jpg",
    "/assets/images/admission-page/Mobile2.jpg",
  "/assets/images/admission-page/Mobile3.jpg",
  "/assets/images/admission-page/Mobile4.jpg",
  "/assets/images/admission-page/Mobile5.jpg",

];

export default function HeroSection({
  isService,
  isCenter = true,
  centerNameSelected = "",
  stateSelected = "",
}) {
  const router = useRouter();

  const initialState = {
    name: "",
    phone: "",
    stateID: isCenter ? "" : "",
    state: isCenter ? stateSelected : "",
    centerName: isCenter ? centerNameSelected : "",
    qualification: "",
    courseCategoryID: "",
    courseCategory: "",
    course: "",
    type: isCenter ? "landing" : "admissions",
  };
  const initialServiceState = {
    name: "",
    phone: "",
    email: "",
    companyName: "",
  };
  const swiperRef = useRef(null);

  const [formData, setFormData] = useState(
    isService ? initialServiceState : initialState
  );
  const [errors, setErrors] = useState(
    isService ? initialServiceState : initialState
  );
  const [isLoading, setIsLoading] = useState(false);
  const [states, setStates] = useState([]);
  const [courseCategory, setCourseCategory] = useState([]);
  const [course, setCourse] = useState([]);
  const [centerName, setCenterName] = useState([]);

  const modalRef = useRef(null);
  let modalInstance = null;

  // useEffect(() => {
  //   if (modalRef.current) {
  //     modalInstance = new bootstrap.Modal(modalRef.current);
  //   }
  // }, []);

  // const validateForm = () => {
  //   let valid = true;
  //   const newErrors = isService
  //     ? { ...initialServiceState }
  //     : { ...initialState };

  //   // Name validation
  //   if (!formData.name.trim()) {
  //     newErrors.name = "Name is required";
  //     valid = false;
  //   }

  //   // Email validation
  //   if (!formData?.email?.trim()) {
  //     newErrors.email = "Email is required";
  //     valid = false;
  //   } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
  //     newErrors.email = "Please enter a valid email";
  //     valid = false;
  //   }

  //   // Phone validation
  //   if (!formData?.phone?.trim()) {
  //     newErrors.phone = "Phone number is required";
  //     valid = false;
  //   } else if (!/^[0-9]{10,15}$/.test(formData.phone)) {
  //     newErrors.phone = "Please enter a valid phone number";
  //     valid = false;
  //   }
  //   // company Name Validation
  //   if (!formData?.companyName?.trim()) {
  //     newErrors.name = "Company name is required";
  //     valid = false;
  //   }

  //   setErrors(newErrors);
  //   return valid;
  // };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (isCenter && (name === "stateID" || name === "centerName")) return;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    if (name === "state") {
      setFormData((prev) => ({
        ...prev,
        centerName: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // if (!validateForm()) {
    //   return;
    // }

    console.log("Submitting form data:", formData);

    try {
      setIsLoading(true);
      const res = await Service.save(formData);
      if (res.success) {
        console.log("Form submitted successfully:", res);
        setFormData(isService ? initialServiceState : initialState);
        toast.success("Details Submitted Successfully");
        router.push(`/thank-you?from=${encodeURIComponent("nw")}`);

        // Close the modal programmatically
        // if (modalRef.current) {
        //   modalInstance = bootstrap.Modal.getInstance(modalRef.current);
        //   modalInstance?.hide();
        // }
        // window.location.reload();
      }
    } catch (error) {
      console.error("Error occurred while submitting the form:", error);
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchStates = async () => {
    try {
      const response = await StateCityService.stateList();
      setStates(
        response?.data?.map((val) => ({
          label: val.name,
          value: val._id,
        }))
      );
    } catch (error) {
      console.error("Error fetching states:", error);
    }
  };

  const fetchCenterName = async (stateId) => {
    try {
      const response = await CenterService.listForForm({ stateId });
      setCenterName(
        response?.data?.map((val) => ({
          label: val.name,
          value: val.name,
        }))
      );
    } catch (error) {
      console.error("Error fetching centers:", error);
    }
  };

  const fethcCouseCategory = async () => {
    try {
      const response = await CourseService.categoryList();
      setCourseCategory(
        response?.data?.map((val) => ({
          label: val.title,
          value: val._id,
        }))
      );
      console.log(response?.data, "categoyr-course");
    } catch (error) {
      console.error("Error fetching states:", error);
    }
  };

  const fetchCourse = async (categoryIds) => {
    try {
      const response = await CourseService.list({ categoryIds });
      setCourse(
        response?.data?.map((val) => ({
          label: val.name,
          value: val.name,
        }))
      );
      console.log(response?.data, "course");
    } catch (error) {
      console.error("Error fetching centers:", error);
    }
  };

  // Fetch s
  useEffect(() => {
    fetchStates();
    fethcCouseCategory();
  }, []);

  useEffect(() => {
    if (formData.stateID) {
      fetchCenterName(formData.stateID);
    } else {
      setCenterName([]);
    }
  }, [formData.stateID]);

  useEffect(() => {
    if (formData.courseCategoryID) {
      fetchCourse(formData.courseCategoryID);
    } else {
      setCourse([]);
    }
  }, [formData.courseCategoryID]);

  useEffect(() => {
    if (formData.stateID) {
      const selectedState = states.find(
        (state) => state.value === formData.stateID
      );
      console.log(selectedState, "selectedState");
      if (selectedState) {
        setFormData((prev) => ({
          ...prev,
          state: selectedState?.label,
        }));
      }
    }
  }, [formData.stateID, states]);

  useEffect(() => {
    if (formData.courseCategoryID) {
      const selectedCourse = courseCategory.find(
        (cat) => cat.value === formData.courseCategoryID
      );
      if (selectedCourse) {
        setFormData((prev) => ({
          ...prev,
          courseCategory: selectedCourse?.label,
        }));
      }
    }
  }, [formData.courseCategoryID, courseCategory]);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 576);
    };

    handleResize(); // Set initial value
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const slidesToRender = isMobile ? mobileSlides : desktopSlides;

  // console.log(formData, "formData");

  return (
    <>
      <section className="hero-section position-relative">
        <Swiper
          modules={[Autoplay, EffectFade]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop={true}
          className="w-full h-full"
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
        >
          {slidesToRender.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="hero-slide" style={{ height: "100%" }}>
              <img
                src={slide}
                alt={`slide-${index}`}
                width={1920}
                height={1080}
                className="hero-bg-img"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </SwiperSlide>
        ))}
        </Swiper>
        <div className="d-xl-flex d-none form_banner_Container   ">
          <div className="hero-form-col">
            <form className="hero-form position" onSubmit={handleSubmit}>
              <h3 className="hero-form-title">Want a call back?</h3>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                className="hero-form-input"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Your Phone Number"
                className="hero-form-input"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="qualification"
                placeholder="Your Qualification"
                className="hero-form-input"
                value={formData.qualification}
                onChange={handleChange}
                required
              />
              {/* Only show state/center selects if not isCenter */}
              {!isCenter && (
                <div className="hero-form-row">
                  <select
                    name="stateID"
                    className="hero-form-select"
                    value={formData.stateID}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select State</option>
                    {states.map((state) => (
                      <option key={state.value} value={state.value}>
                        {state.label}
                      </option>
                    ))}
                  </select>
                  <select
                    name="centerName"
                    className="hero-form-select"
                    value={formData.centerName}
                    onChange={handleChange}
                    disabled={!formData.stateID}
                    required
                  >
                    <option value="">Select Center</option>
                    {centerName.map((center) => (
                      <option key={center.value} value={center.value}>
                        {center.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div className="hero-form-row">
                <select
                  name="courseCategoryID"
                  className="hero-form-select"
                  value={formData.courseCategoryID}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Course Category</option>
                  {courseCategory.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
                <select
                  name="course"
                  className="hero-form-select"
                  value={formData.course}
                  onChange={handleChange}
                  disabled={!formData.courseCategoryID}
                  required
                >
                  <option value="">Select Course</option>
                  {course.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
              <button
                className="hero-form-btn"
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? "Submitting..." : "Submit"}
              </button>
            </form>
          </div>
          {/* </div> */}
        </div>
      </section>
      <div
        className="hero-form-col d-xl-none "
        style={{ marginTop: "2rem" }}
      >
        <form className="hero-form " onSubmit={handleSubmit}>
          <h3 className="hero-form-title">Book a Free Counselling Session ?</h3>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            className="hero-form-input"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Your Phone Number"
            className="hero-form-input"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="qualification"
            placeholder="Your Qualification"
            className="hero-form-input"
            value={formData.qualification}
            onChange={handleChange}
            required
          />
            {/* Only show state/center selects if not isCenter */}
            {!isCenter && (
              <div className="hero-form-row">
                <select
                  name="stateID"
                  className="hero-form-select"
                  value={formData.stateID}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select State</option>
                  {states.map((state) => (
                    <option key={state.value} value={state.value}>
                      {state.label}
                    </option>
                  ))}
                </select>
                <select
                  name="centerName"
                  className="hero-form-select"
                  value={formData.centerName}
                  onChange={handleChange}
                  disabled={!formData.stateID}
                  required
                >
                  <option value="">Select Center</option>
                  {centerName.map((center) => (
                    <option key={center.value} value={center.value}>
                      {center.label}
                    </option>
                  ))}
                </select>
              </div>
            )}
          <div className="hero-form-row">
            <select
              name="courseCategoryID"
              className="hero-form-select"
              value={formData.courseCategoryID}
              onChange={handleChange}
              required
            >
              <option value="">Select Course Category</option>
              {courseCategory.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
            <select
              name="course"
              className="hero-form-select"
              value={formData.course}
              onChange={handleChange}
              disabled={!formData.courseCategoryID}
              required
            >
              <option value="">Select Course</option>
              {course.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <button className="hero-form-btn" type="submit" disabled={isLoading}>
            {isLoading ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </>
  );
}
