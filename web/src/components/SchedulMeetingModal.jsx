"use client";
import { useState, useRef, useEffect } from "react";
import Service from "@/services/contact";
// import bootstrap from "bootstrap/dist/js/bootstrap.bundle.min.js";

import toast from "react-hot-toast";
import MeetingService from "@/services/scheduleMeeting";

const initialState = {
  name: "",
  phone: "",
  email:"",
  profession:"",
  location:""
};


function ScheduleMeetingModal({ btnClassName,}) {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState(initialState);
  const [isLoading, setIsLoading] = useState(false);

  const modalRef = useRef(null);
  // let modalInstance = null;

  // useEffect(() => {
  //   if (modalRef.current) {
  //     modalInstance = new bootstrap.Modal(modalRef.current);
  //   }
  // }, []);

  const validateForm = () => {
    let valid = true;
    const newErrors = { ...initialState };

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
      valid = false;
    }

    // Phone validation
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
      valid = false;
    } else if (!/^[0-9]{10,15}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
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
   
  };
  

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setIsLoading(true);
      const res = await MeetingService.save(formData);
      if (res.success) {
        setFormData(initialState);
        toast.success("Details Submitted Successfully");

        //Close the modal programmatically
        // if (modalRef.current) {
        //   modalInstance = bootstrap.Modal.getInstance(modalRef.current);
        //   modalInstance?.hide();
        // }
        window.location.reload();
      }
    } catch (error) {
      console.error("Error occured while submitting the form:", error);
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };


  
  return (
    <>
        <button
          className={
            btnClassName || "btn btn-main text-nowrap flex-align gap-8"
          }
          data-aos="fade-right"
          data-bs-toggle="modal"
          data-bs-target="#myModal"
        >
          Schedule A Meeting
          <i className="ph-bold ph-arrow-up-right d-flex text-lg" />
        </button>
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
            <h5 className="modal-title w-100" style={{ color: "#B1A346" }} id="myModalLabel">
             Schedule A Meeting
            </h5>
            <button
              type="button"
              className="btn-close position-absolute end-0 top-0 m-2"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>

            <div className="modal-body">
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
                    name="email"
                    type="text"
                    className={`common-input rounded-pill  focus-border-main-600`}
                    id="email"
                    placeholder="Enter Your Email..."
                    value={formData.email}
                    onChange={handleChange}
                  />
                 
                </div>
                <div className="mb-10">
                  <input
                    required
                    name="profession"
                    type="text"
                    className={`common-input rounded-pill  focus-border-main-600`}
                    id="profession"
                    placeholder="Enter Your Profession..."
                    value={formData.profession}
                    onChange={handleChange}
                  />
                 
                </div>
                <div className="mb-10">
                  <input
                    required
                    name="location"
                    type="text"
                    className={`common-input rounded-pill  focus-border-main-600`}
                    id="location"
                    placeholder="Enter Your Location..."
                    value={formData.location}
                    onChange={handleChange}
                  />
                 
                </div>
               
              </form>
            </div>
            <div className="modal-footer">
              <button
                style={{background:"#B1A346"}}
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
                style={{backgroundColor:"#123985"}}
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

export default ScheduleMeetingModal;
