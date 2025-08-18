"use client";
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

const AdmissionCallbackForm = ({
  isCenter = true,
  centerNameSelected = "",
  stateSelected = "",
  address,
}) => {
  const router = useRouter();

  const initialState = {
    name: "",
    email: "",
    phone: "",
    qualification: "",
    stateID: isCenter ? "" : "",
    state: isCenter ? stateSelected : "",
    centerName: isCenter ? centerNameSelected : "",
    courseCategoryID: "",
    courseCategory: "",
    course: "",
    type: isCenter ? "landing" : "admissions",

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
          const response = await CenterService.listForForm({
            stateId: formData.stateID,
          });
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
          const response = await CourseService.list({
            categoryIds: formData.courseCategoryID,
          });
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
      const selectedState = states.find(
        (state) => state.value === formData.stateID
      );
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
      const selectedCategory = courseCategory.find(
        (cat) => cat.value === formData.courseCategoryID
      );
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
    if (isCenter && (name === "stateID" || name === "centerName")) return;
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
      className="callback-form-wrapper relative position-relative mt-50"
      style={{
        backgroundImage: "url('/bgfooter.jpg')",
      }}
    >
      <div>
        <img className="footer-right" src={"/f-1.png"} />
        <img className="footer-left" src={"/f-2.png"} />
      </div>

      <div
        className="container py-5 "
        style={{ position: "relative", zIndex: 2, marginTop: "1rem" }}
      >
        <div className="published-header">
          <h2 className="why-us-heading" style={{ color: "#b1a346",fontWeight: "600" }}>
            Still in doubt?{" "}
            {/* <span className="fw-semibold" style={{ color: "#B1A346" }}>
              We’re hereto help!
            </span> */}
          </h2>
          {/* <p className="why-us-para text-center " style={{ color: "#fff" }}>
            Fill the form and feel free to send us your queries. We are always
            gratified to address your concerns and put your doubts to rest.
          </p> */}
        </div>

        <div className="form-container  mx-auto my-50 px-40">
          <img className="footer-center" src={"/f-3.png"} />

          <h5
            className="text-center mt-5 pb-5 fw-semibold geist-400"
            style={{ color: "#b1a346", lineHeight: "1.5" }}
          >
            Apply Now <br />Secure Your Growth: Join India's Paramedical Team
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
              </div>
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
              <div className="col-md-12">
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

              {/* Only show state/center selects if not isCenter */}
              {!isCenter && (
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
          <h4 className="text-white geist-500">
            Free <span className="">Consulting</span>
          </h4>

          <p className="mt-16 " style={{ color: "#fff" }}>
            {address?.ivrNumber && (
              <a href={`tel:${address.ivrNumber}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                <Phone size={18} style={{ verticalAlign: "middle" }} /> {address.ivrNumber}
              </a>
            )}
            &nbsp;&nbsp;
            {address?.email && (
              <a href={`mailto:${address.email}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                <Mail size={18} style={{ verticalAlign: "middle" }} /> {address.email}
              </a>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdmissionCallbackForm;
