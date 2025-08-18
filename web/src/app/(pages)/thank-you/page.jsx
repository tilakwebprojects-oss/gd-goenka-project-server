"use client";
import Image from "next/image";
import Link from "next/link";

export default function ThankYouPage() {


  return (
    <section className='not_found'>
      <div className='container'>
        <div className='row'>
          <div className='col-12 text-center'>
            <Image
              src="/assets/images/landing-page/thank-you.avif"
              alt="Thank You"
              width={220}
              height={220}
              style={{ marginBottom: "2rem" }}
            />
            <h2>Thank You!</h2>
            <p>
              We have received your request.<br />
              Our team will get in touch with you soon.
            </p>

            <button onClick={()=>history.back()} className='btn btn-main mt-30'>
              Back 
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
