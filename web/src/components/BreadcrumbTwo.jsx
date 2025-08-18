import Link from "next/link";

const BreadcrumbTwo = ({ title }) => {
  return (
    <section className='breadcrumb py-80 bg_blue position-relative z-1 overflow-hidden mb-0'>
    
      <div className='container'>
        <div className='row justify-content-center'>
          <div className='col-lg-8'>
            <div className='breadcrumb__wrapper'>
              <h1 className='breadcrumb__title fs-24 lg:fs-28 xl:fs-32 xxl:fs-40 fw-semibold text-center text-white'>
                {" "}
                {title}
              </h1>
             
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BreadcrumbTwo;
