"use client";
import CountUp from "react-countup";
import VisibilitySensor from "react-visibility-sensor";

const CounterOne = () => {
  const stats = [
    {
      end: 30,
      suffix: "+",
      label: "Industry Experience",
      icon: "assets/images/icons/Vector.png",
      bgColor: "bg-main-25",
    },
    {
      end: 99,
      suffix: "%",
      label: "Placement Support",
      icon: "assets/images/icons/Vector (3).png",
      bgColor: "bg-main-two-25",
    },
    {
      end: 80,
      suffix: "+",
      label: "Academy PAN India",
      icon: "assets/images/icons/Group 7 (2).png",
      bgColor: "bg-main-25",
    },
    {
      end: 200,
      suffix: "+",
      label: "Industry Collaboration",
      icon: "assets/images/icons/Vector (1).png",
      bgColor: "bg-main-two-25",
    },
  ];

  return (
    <section className="counter py-60">
      <div className="container">
        <div className="row gy-4">
          {stats.map((item, index) => (
            <div
              key={index}
              className="col-xl-3 col-sm-6 col-xs-6"
              data-aos="fade-up"
              data-aos-duration={200 + index * 200}
            >
              <div className="position-relative text-center h-100">
                {/* Floating Icon */}
                <div className="z-1"
                style={{
                position: "absolute",
                top: "-45px",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 1
                }}
                >
                  <div style={{width:"100px",height:"100px"}} className="  d-flex align-items-center justify-content-center bg-white rounded-circle shadow">
                    <img
                      src={item.icon}
                      alt="Icon"
                      className="w-60 h-60 object-fit-contain"
                    />
                  </div>
                </div>

                {/* Card */}
                <div
                  className={`new-counter-item animation-item mt-48 px-16 rounded-12 border border-neutral-30 ${item.bgColor}`}
                >
                  <VisibilitySensor partialVisibility offset={{ bottom: 200 }}>
                    {({ isVisible }) => (
                      <h2 className="display-four mb-16 text-neutral-700 counter">
                        {isVisible ? <CountUp end={item.end} /> : null}
                        {item.suffix}
                      </h2>
                    )}
                  </VisibilitySensor>
                  <span className="text-neutral-500 text-lg pb-30">
                    {item.label}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CounterOne;
