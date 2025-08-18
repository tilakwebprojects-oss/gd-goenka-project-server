'use client';

import Service from "@/services/contact";
import { useState } from "react";
import toast from "react-hot-toast";

const initialData = {
  name: "",
  phone: "",
  email: "",
  message: ""
};

function GetInTouch({isEnquiry}) {
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState(initialData);
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    let valid = true;
    const newErrors = { ...initialData };

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
      valid = false;
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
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

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
      valid = false;
    } else if (formData.message.length < 10) {
      newErrors.message = "Message should be at least 10 characters";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setIsLoading(true);

     const res = await Service.save(formData);
     if(res.success){
        setFormData(initialData);
        toast.success("Details submitted successfully");
     }
    } catch (error) {
      toast.error("Error occurred while submitting the form:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='p-24 bg-white rounded-12 box-shadow-md'>
      <div className='border border-neutral-30 rounded-8 bg-main-25 p-24'>
        <form id='commentForm' onSubmit={handleSubmit}>
          <h4 className='mb-0'>{isEnquiry ? "Enquire Now" : "Get In Touch"}</h4>
          <span className='d-block border border-neutral-30 my-24 border-dashed' />
          
          {/* Name Input */}
          <div className='mb-24'>
            <input
              required
              name="name"
              type='text'
              className={`common-input rounded-pill ${errors.name ? 'border-error' : 'border-transparent'} focus-border-main-600`}
              id='name'
              placeholder='Enter Name...'
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <p className="text-danger text-sm mt-1">{errors.name}</p>}
          </div>
          
          {/* Email Input */}
          <div className='mb-24'>
            <input
              required
              name="email"
              type='email'
              className={`common-input rounded-pill ${errors.email ? 'border-error' : 'border-transparent'} focus-border-main-600`}
              id='email'
              placeholder='Enter Email...'
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <p className="text-danger text-sm mt-1">{errors.email}</p>}
          </div>
          
          {/* Phone Input */}
          <div className='mb-24'>
            <input
              required
              name="phone"
              type='tel'
              className={`common-input rounded-pill ${errors.phone ? 'border-error' : 'border-transparent'} focus-border-main-600`}
              id='phone'
              placeholder='Enter Your Number...'
              value={formData.phone}
              onChange={handleChange}
            />
            {errors.phone && <p className="text-danger text-sm mt-1">{errors.phone}</p>}
          </div>
          
          {/* Message Input */}
          <div className='mb-24'>
            <textarea
              required
              name="message"
              id='desc'
              className={`common-input rounded-24 ${errors.message ? 'border-error' : 'border-transparent'} focus-border-main-600 h-110`}
              placeholder='Enter Your Message...'
              value={formData.message}
              onChange={handleChange}
            />
            {errors.message && <p className="text-danger text-sm mt-1">{errors.message}</p>}
          </div>
          
          {/* Submit Button */}
          <div className='mb-0'>
            <button
              type='submit'
              disabled={isLoading}
              className='btn btn-main rounded-pill flex-center gap-8 mt-40'
            >
              {isLoading ? "Submitting..." : "Send Message"}
              <i className='ph-bold ph-arrow-up-right d-flex text-lg' />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default GetInTouch;