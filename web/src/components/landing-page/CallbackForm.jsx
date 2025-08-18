'use client'
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Phone, Mail } from "lucide-react";
import StateCityService from "@/services/StateCityService";
import CenterService from "@/services/center";
import CourseService from "@/services/course";
import Service from "@/services/contact";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import NotFound from "@/app/not-found";



const CallbackForm = ({address, isCenter, centerNameSelected, stateSelected}) => {

  const router = useRouter();

  const initialState = {
  name: "",
  email: "",
  phone: "",
  qualification: "",
  stateID: "",
  state: stateSelected ||"",
  centerName: centerNameSelected || "",
  courseCategoryID: "",
  courseCategory: "",
  course: "",
  type: "landing"
};
  const [formData, setFormData] = useState(initialState);
  const [isLoading, setIsLoading] = useState(false);
  const [states, setStates] = useState([]);
  const [centerName, setCenterName] = useState([]);
  const [courseCategory, setCourseCategory] = useState([]);
  const [course, setCourse] = useState([]);

  // Fetch states and course categories on mount
  useEffect(() => {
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

    const fetchCourseCategories = async () => {
      try {
        const response = await CourseService.categoryList();
        setCourseCategory(
          response?.data?.map((val) => ({
            label: val.title,
            value: val._id,
          }))
        );
      } catch (error) {
        console.error("Error fetching course categories:", error);
      }
    };

    fetchStates();
    fetchCourseCategories();
  }, []);

  // Fetch centers when state changes
  useEffect(() => {
    const fetchCenters = async () => {
      if (formData.stateID) {
        try {
          const response = await CenterService.listForForm({ stateId: formData.stateID });
          setCenterName(
            response?.data?.map((val) => ({
              label: val.name,
              value: val.name,
            }))
          );
        } catch (error) {
          console.error("Error fetching centers:", error);
        }
      } else {
        setCenterName([]);
      }
    };
    fetchCenters();
  }, [formData.stateID]);

  // Fetch courses when course category changes
  useEffect(() => {
    const fetchCourses = async () => {
      if (formData.courseCategoryID) {
        try {
          const response = await CourseService.list({ categoryIds: formData.courseCategoryID });
          setCourse(
            response?.data?.map((val) => ({
              label: val.name,
              value: val.name,
            }))
          );
        } catch (error) {
          console.error("Error fetching courses:", error);
        }
      } else {
        setCourse([]);
      }
    };
    fetchCourses();
  }, [formData.courseCategoryID]);

  // Set state and course category label in formData
  useEffect(() => {
    if (formData.stateID) {
      const selectedState = states.find((state) => state.value === formData.stateID);
      if (selectedState) {
        setFormData((prev) => ({
          ...prev,
          state: selectedState.label,
        }));
      }
    }
  }, [formData.stateID, states]);

  useEffect(() => {
    if (formData.courseCategoryID) {
      const selectedCategory = courseCategory.find((cat) => cat.value === formData.courseCategoryID);
      if (selectedCategory) {
        setFormData((prev) => ({
          ...prev,
          courseCategory: selectedCategory.label,
        }));
      }
    }
  }, [formData.courseCategoryID, courseCategory]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Reset dependent fields
    if (name === "stateID") {
      setFormData((prev) => ({
        ...prev,
        centerName: "",
      }));
    }
    if (name === "courseCategoryID") {
      setFormData((prev) => ({
        ...prev,
        course: "",
      }));
    }
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      const res = await Service.save(formData);
      if (res.success) {
        setFormData(initialState);
        toast.success("Details Submitted Successfully");
        router.push("/thank-you");
      }
    } catch (error) {
      toast.error(error.message || "Submission failed");
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div
      className="callback-form-wrapper position-relative mt-50"
      style={{
        backgroundImage: "url('/assets/images/landing-page/callbackbg.jpg')",
      }}
    >
      {/* Blue overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#D9E6FF",
          opacity: 0.85,
          zIndex: 1,
          pointerEvents: "none",
        }}
      />
      <div
        className="position-absolute bottom-0 start-0 d-none d-md-block"
        style={{ zIndex: 2 }}
      >
        <Image
          src="/assets/images/landing-page/left.svg"
          alt="Left Illustration"
          width={200}
          height={400}
          className="img-fluid"
          style={{ width: "auto", height: "auto" }}
        />
      </div>
      <div
        className="position-absolute bottom-0 end-0 d-none d-md-block"
        style={{ zIndex: 2 }}
      >
        <Image
          src="/assets/images/landing-page/right.svg"
          alt="Right Illustration"
          width={200}
          height={400}
          className="img-fluid"
          style={{ width: "auto", height: "auto" }}
        />
      </div>

      <div
        className="container py-5 "
        style={{ position: "relative", zIndex: 2, marginTop: "1rem" }}
      >
        <h2 className="main-heading">
          Still In <span className="bold-orange">Doubt ?</span>
        </h2>

        <div className={` my-50 mx-auto shadow ${isCenter ? "form-container" : "form-container-center"}`}style={{}}>
          <h5 className="text-center mt-5 pb-5 fw-semibold">
            Book a Free Counselling Session ?
          </h5>
          <form className="mt-5" onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-12">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              {isCenter && (
              <div className="col-md-6">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Your Email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>)}
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your Phone Number"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={`col-md-${isCenter ? "12" : "6"}`}>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your Qualification"
                  name="qualification"
                  value={formData.qualification}
                  onChange={handleChange}
                  required
                />
              </div>
              {isCenter &&  (

                <>
                
              <div className="col-md-6">
                <select
                  className="form-select"
                  name="stateID"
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
              </div>
              <div className="col-md-6">
                <select
                  className="form-select"
                  name="centerName"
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
                </>
            
            )}
              <div className="col-md-6">
                <select
                  className="form-select"
                  name="courseCategoryID"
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
              </div>
              <div className="col-md-6">
                <select
                  className="form-select"
                  name="course"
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
              <div className="col-12 text-center">
                <button
                  type="submit"
                  className="btn btn-primary px-4 w-100 w-md-auto"
                  style={{ maxWidth: "220px", width: "100%" }}
                  disabled={isLoading}
                >
                  SUBMIT
                </button>
              </div>
            </div>
          </form>
        </div>

        <div className="text-center mt-5 d-flex flex-column justify-content-between">
          <h4 className="main-heading">
            Free <span className="bold-blue">Consulting</span>
          </h4>
          <p className="text-center mb-4  mx-auto callback-text">
            Our platform is built on the principles of innovation, quality, and inclusivity, aiming to provide a seamless learning.
          </p>

          <p className="mt-16" style={{ color: "#000" }}>
            <Phone size={18} style={{ verticalAlign: "middle" }} /> {address.phoneNumber} &nbsp;&nbsp;
            <Mail size={18} style={{ verticalAlign: "middle" }} />{" "}
            {address.email}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CallbackForm;