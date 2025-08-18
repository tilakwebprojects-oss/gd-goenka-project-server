import ContactModal from "./ContactModal";

const   CertificateFive = () => {
  return (
    <div className='certificate overflow-hidden'>
        <div className='certificate-box px-16 bg_blue'>
      <div className='container container--lg'>
          <div className='container'>
            <div className='position-relative py-60'>
              <div className='row align-items-center'>
                <div className='col-xl-7'>
                  <div className='certificate__content'>
                    <div className='flex-align gap-8 mb-16 wow bounceInDown'>
                      <h4 className='text_highlight mb-0 fs-22 fw-medium'> Limited Seats Available!</h4>
                    </div>
                    <h2 className='text-white mb-40 fs-24 sm:fs-26 xl:fs-36 xxl:fs-40 fw-semibold wow bounceIn'>
                    Book your free counseling session at GD Goenka Healthcare Academy.
                    </h2>
                    <ContactModal btnText="Book Now" btnClassName={"px-40 rounded-4 btn btn-outline-white fw-semibold   flex-align d-inline-flex gap-8 hover_bg_highlight  wow bounceInUp "}  />
                  </div>
                </div>
                <div className='col-xl-5 d-xl-block d-none'>
                  <div className='certificate__thumb' data-aos='fade-up-left'>
                    <img
                      src='/assets/images/thumbs/FOOTER-IMAGE-1-1.png'
                      alt=''
                      data-tilt=''
                      data-tilt-max={8}
                      data-tilt-speed={500}
                      data-tilt-perspective={5000}
                      data-tilt-full-page-listening=''
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificateFive;