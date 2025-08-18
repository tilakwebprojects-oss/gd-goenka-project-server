import Image from "next/image";
import Link from "next/link";

const BlogOne = ({ blogList }) => {

  return (
    <section className="blog py-120 mash-bg-main mash-bg-main-two position-relative">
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
      <div className="container">
        <div className="section-heading text-center">
          <h2 className="mb-24 wow bounceIn">Industry Updates</h2>
          <p className="wow bounceInUp">
            Stay informed with the latest healthcare sector insights, trends,
            and innovations through recent articles presented by GD Goenka
            Healthcare.
          </p>
        </div>
        <div className="row gy-4">
          {blogList?.map((item, idx) => (
            <div
              className="col-lg-4 col-sm-6"
              data-aos="fade-up"
              data-aos-duration={200}
              key={idx}
            >
              <div className="blog-item scale-hover-item bg-main-25 rounded-16 p-12 h-100 border border-neutral-30">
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
                <div className="p-24 pt-32">
                  <div className="">
                    {/* <span className="px-20 py-8 bg-main-two-600 rounded-8 text-white fw-medium mb-20">
                      Student life
                    </span> */}
                    <h4 className="mb-28" style={{height:"60px"}}>
                      <Link href={`/blog-details/${item.slug}`} className="link text-line-2">
                        {/* The Importance of Diversity in Higher Education */}
                        {item.title}
                      </Link>
                    </h4>
                    <div className="flex-align gap-14 flex-wrap ">
                      {/* <div className="flex-align gap-8">
                        <span className="text-neutral-500 text-2xl d-flex">
                          <i className="ph ph-user-circle" />
                        </span>
                        <span className="text-neutral-500 text-lg">{item.authorDetails.name}</span>
                      </div>
                      <span className="w-8 h-8 bg-neutral-100 rounded-circle" />
                      <div className="flex-align gap-8">
                        <span className="text-neutral-500 text-2xl d-flex">
                          <i className="ph ph-calendar-dot" />
                        </span>
                        <span className="text-neutral-500 text-lg">
                          {item.date.split("T")[0]}
                        </span>
                      </div> */}
                      {/* <span className="w-8 h-8 bg-neutral-100 rounded-circle" /> */}
                      {/* <div className="flex-align gap-8">
                        <span className="text-neutral-500 text-2xl d-flex">
                          <i className="ph ph-chat-dots" />
                        </span>
                        <span className="text-neutral-500 text-lg">24</span>
                      </div> */}
                    </div>
                    <p className="text-neutral-500 text-line-2">
                     {item.shortDescription}
                    </p>
                  </div>
                  <div className="pt-24 border-top border-neutral-50 mt-28 border-dashed border-0">
                    <Link
                      href={`/blog-details/${item.slug}`}
                      className="flex-align gap-8 text-main-600 hover-text-decoration-underline transition-1 fw-semibold"
                      tabIndex={0}
                    >
                      Read More
                      <i className="ph ph-arrow-right" />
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

export default BlogOne;
