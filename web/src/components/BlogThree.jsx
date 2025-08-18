import Image from "next/image";
import Link from "next/link";

const BlogThree = ({ blogList }) => {

  return (
    <section className="blog   pb-80 pt-80 mash-bg-main mash-bg-main-two position-relative overflow-hidden">
      <img
        src="assets/images/shapes/shape2.png"
        alt=""
        className="shape two animation-scalation"
      />
      <img
        src="assets/images/shapes/shape6.png"
        alt=""
        className="shape four animation-scalation"
      />
      <div className="container container--md">
        <div className="section-heading text-center mb-0">
          <h2 className="mb-32 wow bounceIn text_heading fs-26 sm:fs-28 md:fs-32 xl:fs-36 xxl:fs-40 fw-semibold">Industry Updates</h2>
        </div>
        <div className="row gy-4 flex-row flex-nowrap overflow-auto">
          {blogList?.map((item, idx) => (
            <div
              className="col-lg-4 col-sm-6"
              data-aos="fade-up"
              data-aos-duration={200}
              key={idx}
            >
              <div className="blog-item scale-hover-item bg-main-25 rounded-16 py-20 px-18 h-100 border border-neutral-30">
                <div className="rounded-12 overflow-hidden position-relative">
                  <Link href={`/blog-details/${item.slug}`} className="w-100 h-100">
                    <Image
                      // src="assets/images/thumbs/blog-img1.png"
                      src={item.thumbnailImgUrl}
                      alt="Blog Image"
                      width={392}
                      height={306}
                      className="scale-hover-item__img rounded-12 cover-img transition-2"
                    />
                  </Link>
                </div>
                <div className="pt-28">
                  <div className="">
                    <h4 className="mb-20 fw-semibold text_heading " style={{height: '48px'}}>
                      <Link href={`/blog-details/${item.slug}`} className="link text-line-2 fs-18 md:fs-18 lg:fs-20">
                        {/* The Importance of Diversity in Higher Education */}
                        {item.title}
                      </Link>
                    </h4>
                  
                    <p className=" text-line-3 text-black">
                     {item.shortDescription}
                    </p>
                  </div>
                  <div className="pt-20 border-top border-neutral-50 mt-20 border-solid border-0">
                    <Link
                      href={`/blog-details/${item.slug}`}
                      className="flex-align gap-8 text_heading   fs-18 md:fs-16 lg:fs-18  hover-text-decoration-underline transition-1 fw-semibold"
                      tabIndex={0}
                    >
                      Read More
                     
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogThree;