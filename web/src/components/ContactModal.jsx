"use client";
import { useState, useRef, useEffect } from "react";
import Service from "@/services/contact";
// import bootstrap from "bootstrap/dist/js/bootstrap.bundle.min.js";
import toast from "react-hot-toast";
import StateCityService from "@/services/StateCityService";
import CenterService from "@/services/center";
import CourseService from "@/services/course";
import { usePathname } from "next/navigation";

const initialState = {
  name: "",
  phone: "",
  stateID: "",
  state: "",
  centerName: "",
  qualification: "",
  courseCategoryID: "",
  courseCategory: "",
  course: "",
};


const initialServiceState = {
  name: "",
  phone: "",
  email: "",
  companyName: "",
};



function ContactModal({
  isCenter = true,
  stateSelected,
  centerNameSelected,
  btnClassName,
  isService,
  isButton = true,
  btnText = "Enquire Now",
  type = "web",
}) {
  const [formData, setFormData] = useState(
    isService
      ? initialServiceState
      : { ...initialState, centerName: `${isCenter ? ""  : centerNameSelected}` ,state: `${isCenter ? "" : stateSelected}`, type: type }
  );

  // console.log(isCenter, "isCenter", formData, centerNameSelected, stateSelected);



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

  const validateForm = () => {
    let valid = true;
    const newErrors = isService
      ? { ...initialServiceState }
      : { ...initialState };

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
      valid = false;
    }

    // Email validation
    if (!formData?.email?.trim()) {
      newErrors.email = "Email is required";
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
      valid = false;
    }

    // Phone validation
    if (!formData?.phone?.trim()) {
      newErrors.phone = "Phone number is required";
      valid = false;
    } else if (!/^[0-9]{10,15}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
      valid = false;
    }
    // company Name Validation
    if (!formData?.companyName?.trim()) {
      newErrors.name = "Company name is required";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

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

    // console.log("Submitting form data:", formData);

    try {
      setIsLoading(true);
      const res = await Service.save(formData);
      if (res.success) {
        console.log("Form submitted successfully:", res);
        setFormData(isService ? initialServiceState : initialState);
        toast.success("Details Submitted Successfully");
        window.location.href = "/thank-you";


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
    if (formData.stateID || !isCenter) {
      const selectedCourse = courseCategory.find(
        (state) => state.value === formData.courseCategoryID
      );

      // console.log(selectedCourse,"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa")

      if (selectedCourse) {
        setFormData((prev) => ({    
          ...prev,
          courseCategory: selectedCourse?.label,
        }));
      }
    }
  }, [formData.courseCategoryID, courseCategory]);

  // console.log(formData, "formData");

  return (
    <>
      {isButton && (
        <button
          className={
            btnClassName || "btn btn-main rounded-pill flex-align gap-8"
          }
          data-aos="fade-right"
          data-bs-toggle="modal"
          data-bs-target="#myModal"
        >
          {btnText}
          <i className="ph-bold ph-arrow-up-right d-flex text-lg" />
        </button>
      )}
      <div
        className="modal fade"
        id="myModal"
        tabIndex={-1}
        aria-labelledby="myModal"
        aria-hidden="true"
        ref={modalRef}
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header flex-column text-center">
              <h5
                className="modal-title w-100"
                style={{ color: "#B1A346" }}
                id="myModalLabel"
              >
                Apply Now
              </h5>
              <p
                className="mb-0"
                style={{
                  fontSize: "15px",
                  color: "#123985",
                  fontWeight: "500",
                }}
              >
                Secure Your Growth: Join India's Paramedical Team
              </p>
              <button
                type="button"
                className="btn-close position-absolute end-0 top-0 m-2"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>

            <div className="modal-body">
              {isService ? (
                <form id="serviceForm">
                  {/* Name Input */}
                  <div className="mb-10">
                    <input
                      required
                      name="name"
                      type="text"
                      className={`common-input rounded-pill bg-light ${
                        errors.name ? "border-error" : ""
                      } focus-border-main-600`}
                      id="name"
                      placeholder="Enter Name..."
                      value={formData.name}
                      onChange={handleChange}
                    />
                    {errors.name && (
                      <p className="text-danger text-sm mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Phone Input */}
                  <div className="mb-10">
                    <input
                      required
                      name="phone"
                      type="number"
                      className={`common-input rounded-pill ${
                        errors.phone ? "border-error" : ""
                      } focus-border-main-600`}
                      id="phone"
                      placeholder="Enter Your Number..."
                      value={formData.phone}
                      onChange={handleChange}
                    />
                    {errors.phone && (
                      <p className="text-danger text-sm mt-1">{errors.phone}</p>
                    )}
                  </div>
                  {/* Email Input */}
                  <div className="mb-10">
                    <input
                      required
                      name="email"
                      type="email"
                      className={`common-input rounded-pill bg-light ${
                        errors.email ? "border-error" : ""
                      } focus-border-main-600`}
                      id="email"
                      placeholder="Enter Your Email..."
                      value={formData.email}
                      onChange={handleChange}
                    />
                    {errors.email && (
                      <p className="text-danger text-sm mt-1">{errors.email}</p>
                    )}
                  </div>
                  {/* Company Name Input */}
                  <div className="mb-10">
                    <input
                      required
                      name="companyName"
                      type="text"
                      className={`common-input rounded-pill bg-light ${
                        errors.companyName ? "border-error" : ""
                      } focus-border-main-600`}
                      id="name"
                      placeholder="Enter Company Name..."
                      value={formData?.companyName}
                      onChange={handleChange}
                    />
                    {errors.companyName && (
                      <p className="text-danger text-sm mt-1">
                        {errors.companyName}
                      </p>
                    )}
                  </div>
                </form>
              ) : (
                <form id="commentForm">
                  {/* Name Input */}
                  <div className="mb-10">
                    <input
                      required
                      name="name"
                      type="text"
                      className={`common-input rounded-pill bg-light ${
                        errors.name ? "border-error" : ""
                      } focus-border-main-600`}
                      id="name"
                      placeholder="Enter Name..."
                      value={formData.name}
                      onChange={handleChange}
                    />
                    {errors.name && (
                      <p className="text-danger text-sm mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Phone Input */}
                  <div className="mb-10">
                    <input
                      required
                      name="phone"
                      type="number"
                      className={`common-input rounded-pill ${
                        errors.phone ? "border-error" : ""
                      } focus-border-main-600`}
                      id="phone"
                      placeholder="Enter Your Number..."
                      value={formData.phone}
                      onChange={handleChange}
                    />
                    {errors.phone && (
                      <p className="text-danger text-sm mt-1">{errors.phone}</p>
                    )}
                  </div>
                  <div className="mb-10">
                    <input
                      required
                      name="qualification"
                      type="text"
                      className={`common-input rounded-pill  focus-border-main-600`}
                      id="phone"
                      placeholder="Enter Your Qualification..."
                      value={formData.qualification}
                      onChange={handleChange}
                    />
                  </div>

                  {isCenter && (
                    <>
                      <div className="mb-10 position-relative">
                        <select
                          name="stateID"
                          className="common-input rounded-pill select_option"
                          value={formData.stateID}
                          onChange={handleChange}
                          style={{
                            color: formData.stateID === "" ? "#5B6477" : "#000",
                            appearance: "none",
                            WebkitAppearance: "none",
                            MozAppearance: "none",
                            background: "none",
                          }}
                        >
                          <option value="">Select State</option>
                          {states?.map((state) => (
                            <option key={state.value} value={state.value}>
                              {state.label}
                            </option>
                          ))}
                        </select>
                        <span
                          className="position-absolute top-50  translate-middle-y ps-3"
                          style={{ right: "30px" }}
                        >
                          <i className="ph-bold ph-caret-down"></i>
                        </span>
                      </div>
                      <div className="mb-10 position-relative">
                        <select
                          name="centerName"
                          className="common-input rounded-pill"
                          value={formData.centerName}
                          onChange={handleChange}
                          disabled={!formData.stateID}
                          style={{
                            border: "1px solid #EBECEF",
                            color:
                              formData.centerName === "" ? "#5B6477" : "#000",
                            appearance: "none",
                            WebkitAppearance: "none",
                            MozAppearance: "none",
                            background: "none",
                          }}
                        >
                          <option value="">Select Center</option>
                          {centerName?.map((center) => (
                            <option key={center.value} value={center.value}>
                              {center.label}
                            </option>
                          ))}
                        </select>
                        <span
                          className="position-absolute top-50  translate-middle-y ps-3"
                          style={{ right: "30px" }}
                        >
                          <i className="ph-bold ph-caret-down"></i>
                        </span>
                      </div>
                    </>
                  )}
                  <div className="mb-10 position-relative">
                    <select
                      name="courseCategoryID"
                      className="common-input rounded-pill"
                      value={formData.courseCategoryID}
                      onChange={handleChange}
                      style={{
                        color:
                          formData.courseCategoryID === "" ? "#5B6477" : "#000",
                        appearance: "none",
                        WebkitAppearance: "none",
                        MozAppearance: "none",
                        background: "none",
                      }}
                    >
                      <option value="">Select Course Category</option>
                      {courseCategory?.map((state) => (
                        <option key={state.value} value={state.value}>
                          {state.label}
                        </option>
                      ))}
                    </select>
                    <span
                      className="position-absolute top-50  translate-middle-y ps-3"
                      style={{ right: "30px" }}
                    >
                      <i className="ph-bold ph-caret-down"></i>
                    </span>
                  </div>

                  <div className=" position-relative">
                    <select
                      name="course"
                      className="common-input rounded-pill"
                      value={formData.course}
                      onChange={handleChange}
                      // disabled={!formData.courseCategory}
                      style={{
                        border: "1px solid #EBECEF",
                        color: formData.course === "" ? "#5B6477" : "#000",
                        appearance: "none",
                        WebkitAppearance: "none",
                        MozAppearance: "none",
                        background: "none",
                      }}
                    >
                      <option value="">Select Course</option>
                      {course?.map((center) => (
                        <option key={center.value} value={center.value}>
                          {center.label}
                        </option>
                      ))}
                    </select>
                    <span
                      className="position-absolute top-50  translate-middle-y ps-3"
                      style={{ right: "30px" }}
                    >
                      <i className="ph-bold ph-caret-down"></i>
                    </span>
                  </div>
                </form>
              )}
            </div>
            <div className="modal-footer">
              <button
                style={{ background: "#B1A346" }}
                type="button"
                className="btn  rounded-pill"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn  rounded-pill icon-link"
                onClick={handleSubmit}
                style={{ backgroundColor: "#123985" }}
              >
                {isLoading ? "Submitting..." : "Send Message"}
                <i className="ph-bold ph-arrow-up-right d-flex text-lg" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ContactModal;
