"use client";
import Link from "next/link";
import { useActionState, useState } from "react";
import ModalVideo from "react-modal-video";
import GetInTouch from "./GetInTouch";
const CustomCourseDetail = ({data}) => {
  let [isOpen, setIsOpen] = useState(false);
  let [count, setCount] = useState(1);


  return (
    <section className='course-list-view py-120 bg-white'>
      <div className='container container--lg'>
        <img
          // src='assets/images/thumbs/event-details-img.png'
          src={data?.featureImage}
          alt=''
          className='rounded-12 feature-image w-full object-contain'
        />
        <div className='container'>
          <div className='mt-60'>
            <div className='row gy-4'>
              <div className='col-lg-8'>
                <h1 className='display-4 mb-24 fw-semibold'>
                 {data?.name}
                </h1>
                <p className='text-neutral-700'>
                  {data?.subHeading}
                  {/* Navigating the path to a successful career can be challenging,
                  but our Career Guidance Workshops are here to help. Designed
                  for high school and college students, these workshops provide
                  invaluable insights into various career paths, equip students
                  with essential skills, and connect them with industry
                  professionals. */}
                </p>
                <span className='d-block border-bottom border-top-0 border-dashed border-main-100 my-32' />
                <h2 className='mb-16'>Introduction to Career Planning</h2>
                <ul className='list-dotted d-flex flex-column gap-8'>
                  {data?.courseCoverpoints.map((item,idx)=>(
                    <li key={idx}>{item.point}</li>
                  ))}
                  {/* <li>Understanding the importance of career planning</li>
                  <li>Assessing personal strengths, interests, and values</li>
                  <li>Setting short-term and long-term career goals</li> */}
                </ul>
                <span className='d-block border-bottom border-top-0 border-dashed border-main-100 my-32' />
                <h3 className='mb-16'>
                  {/* Exploring Career Options */}Scope
                  </h3>
                  <p className="mt-16 text-neutral-700">
                  {data?.scopesDescription}
                  </p>
                <ul className='list-dotted d-flex flex-column gap-8 mt-16'>
                  {
                    data?.scopesPoints.map((item,idx)=>(
                      <li key={idx}>
                        <span style={{fontWeight:"600"}}>{item?.title}: </span>
                        <span>{" "}{item?.description}</span>
                      </li>
                    ))
                  }
                  {/* <li>
                    Overview of different career fields (e.g., STEM, arts,
                    business, healthcare)
                  </li>
                  <li>Detailed sessions on specific professions</li>
                  <li>Guest speakers from various industries</li> */}
                </ul>
                {/* <p className='mt-16 text-neutral-700'>
                  These courses are commonly offered in both in-person and
                  online formats. Online courses often include video lectures,
                  interactive coding exercises, and discussion forums.
                </p> */}
                <div className='my-32'>
                  <div className='row gy-4'>
                    <div className='col-6'>
                      <img
                      //  style={{height:"306px",width:"392px",objectFit:"cover"}}
                        // src='/assets/images/thumbs/event-detail-img1.png'
                        src={data?.courseImgOne}
                        alt=''
                        className='rounded-16'
                      />
                    </div>
                    <div className='col-6'>
                      <img
                      // style={{height:"306px",width:"392px",objectFit:"cover"}}
                        // src='/assets/images/thumbs/event-detail-img2.png'
                        src={data?.courseImgTwo}
                        alt=''
                        className='rounded-16'
                      />
                    </div>
                  </div>
                </div>
                {/* <h4 className='mb-16'>Skills Development</h4>
                <ul className='list-dotted d-flex flex-column gap-8'>
                  <li>Resume writing and cover letter preparation</li>
                  <li>Interview techniques and practice sessions</li>
                  <li>Networking skills and using LinkedIn effectively</li>
                </ul>
                <p className='mt-16 text-neutral-700'>
                  Most Web Development Fundamentals courses do not have strict
                  prerequisites. They are often open to beginners, but having
                  some basic computer literacy and familiarity with web browsing
                  is beneficial
                </p> */}
                <span className='d-block border-bottom border-top-0 border-dashed border-main-100 my-32' />
                <h5 className='mb-16'>Course Highlights:</h5>
                <ul className='list-dotted d-flex flex-column gap-8 mt-16'>
                  {data?.coursehighlights.map((item,idx)=>(
                    <li key={idx}>
                      <span style={{fontWeight:"600"}}>{item.title}:</span>
                      <span>{item.description}</span>
                    </li>
                  ))}
                  {/* <li>Choosing the right college or university</li> */}
                  {/* <li>
                    Understanding different degree programs and certifications
                  </li>
                  <li>
                    Exploring scholarships, internships, and apprenticeship
                    opportunities
                  </li> */}
                </ul>
                {/* <p className='mt-16 text-neutral-700'>
                  Web Development Fundamentals courses can vary in length,
                  ranging from a few weeks to a few months. It depends on the
                  depth of content covered and the pace of the course.
                </p> */}
                <div className='position-relative my-32'>
                  <img
                   style={{width:"web-kit-fill-available",height:"auto"}}
                    src={`https://img.youtube.com/vi/${data?.videoId}/hqdefault.jpg`}
                    className='rounded-12 cover-img object-fit-cover '
                    alt=''
                  />
                  <span
                    onClick={() => setIsOpen(true)}
                    className='play-button position-absolute start-50 top-50 translate-middle z-1 w-72 h-72 flex-center bg-main-two-600 text-white rounded-circle text-2xl'
                  >
                    <i className='ph-fill ph-play' />
                  </span>
                </div>
                {/* <h6 className='mb-16'>Benefits</h6>
                <ul className='list-dotted d-flex flex-column gap-8'>
                  <li>
                    Personalized Guidance: Tailored advice based on individual
                    interests and strengths
                  </li>
                  <li>
                    Industry Connections: Direct interaction with professionals
                    and potential mentors
                  </li>
                  <li>
                    Skill Enhancement: Development of critical career skills
                    such as resume writing and interviewing
                  </li>
                  <li>
                    Informed Decisions: Better understanding of various career
                    paths and educational requirements
                  </li>
                  <li>
                    Confidence Building: Increased confidence in career planning
                    and decision-making
                  </li>
                </ul>
                <p className='mt-16 text-neutral-700'>
                  Students can register for the workshops through the EduAll
                  platform. Limited seats are available, so early registration
                  is recommended.
                </p> */}
              </div>
              <div className='col-lg-4'>
                <div className="sticky-top" style={{ top: "101px",zIndex:0}}>
                <GetInTouch isEnquiry={true} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ModalVideo
        channel='youtube'
        autoplay
        isOpen={isOpen}
        videoId={data?.videoId}
        onClose={() => setIsOpen(false)}
        allowFullScreen
      />
    </section>
  );
};

export default CustomCourseDetail;





// function GetInTouch() {
//   const handleSubmit = async (prevState, formData) => {
//     try {
//       const submitData = {
//         name: formData.get("name"),
//         email: formData.get("email"),
//         phone: formData.get("phone"),
//         message: formData.get("message")
//       };

//       // Here you would typically send data to your API
//       // const response = await fetch('/api/contact', { method: 'POST', body: JSON.stringify(submitData) });
//       // if (!response.ok) throw new Error('Submission failed');
      
//       // Simulate API call delay
//       await new Promise(resolve => setTimeout(resolve, 1000));
      
//       return { success: true, message: 'Message sent successfully!' };
//     } catch (error) {
//       return { error: error.message || 'Failed to send message' };
//     }
//   };

//   const initialState = { success: false, error: null, message: '' };
//   const [state, formAction, isPending] = useActionState(handleSubmit, initialState);

//   return (
//     <div className='p-24 bg-white rounded-12 box-shadow-md'>
//       <div className='border border-neutral-30 rounded-8 bg-main-25 p-24'>
//         <form action={formAction} id='commentForm'>
//           <h4 className='mb-0'>Get In Touch</h4>
//           <span className='d-block border border-neutral-30 my-24 border-dashed' />
          
//           {/* Name Input */}
//           <div className='mb-24'>
//             <input
//               required
//               name="name" // Added name attribute
//               type='text'
//               className='common-input rounded-pill border-transparent focus-border-main-600'
//               id='name'
//               placeholder='Enter Name...'
//             />
//           </div>
          
//           {/* Email Input */}
//           <div className='mb-24'>
//             <input
//               required
//               name="email" // Added name attribute
//               type='email'
//               className='common-input rounded-pill border-transparent focus-border-main-600'
//               id='email'
//               placeholder='Enter Email...'
//             />
//           </div>
          
//           {/* Phone Input */}
//           <div className='mb-24'>
//             <input
//               required
//               name="phone" // Added name attribute
//               type='tel'
//               className='common-input rounded-pill border-transparent focus-border-main-600'
//               id='phone'
//               placeholder='Enter Your Number...'
//             />
//           </div>
          
//           {/* Message Input */}
//           <div className='mb-24'>
//             <textarea
//               required
//               name="message" // Added name attribute
//               id='desc'
//               className='common-input rounded-24 border-transparent focus-border-main-600 h-110'
//               placeholder='Enter Your Message...'
//               defaultValue={""}
//             />
//           </div>
          
//           {/* Status Messages */}
//           {state.error && (
//             <div className="text-red-500 mb-24">{state.error}</div>
//           )}
//           {state.success && (
//             <div className="text-green-500 mb-24">{state.message}</div>
//           )}
          
//           {/* Submit Button */}
//           <div className='mb-0'>
//             <button
//               type='submit'
//               disabled={isPending}
//               className='btn btn-main rounded-pill flex-center gap-8 mt-40'
//             >
//               {isPending ? "Submitting..." : "Send Message"}
//               <i className='ph-bold ph-arrow-up-right d-flex text-lg' />
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default GetInTouch;
