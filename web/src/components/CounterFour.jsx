"use client";
import CountUp from "react-countup";
import VisibilitySensor from "react-visibility-sensor";

const counterData = [
  {
    id: 1,
    count: 30,
    label: "Years of Legacy",
    duration: 200,
    symbol: "+",
  },
  {
    id: 2,
    count: 99,
    label: "Placement Success",
    duration: 400,
     symbol: "%",
  },
  {
    id: 3,
    count: 90,
    label: "Centers Across India",
    duration: 600,
    symbol: "+",
  },
  {
    id: 4,
    count: 500,
    label: "Placement Partners",
    duration: 800,
    symbol: "+",
  },
];

const CounterFour = () => {
  return (
    <section className='counter-three counter-section py-40 bg_blue px-0 overflow-hidden'>
      <div className='container container--md'>
        <div className=''>
          <div className='row gy-4'>
            {counterData.map((item) => (
              <div
                key={item.id}
                className='col-xl-3 col-sm-6 col-xs-6 col-6'
                data-aos='fade-up'
                data-aos-duration={item.duration}
              >
                <div
                  className={`counter-three-item  counter-item-border flex-column flex-wrap flex-lg-row animation-item h-100  d-flex align-items-center justify-content-center gap-5`}
                >
                  <VisibilitySensor partialVisibility offset={{ bottom: 100 }}>
                    {({ isVisible }) => (
                      <h2 className={`display-four mb-0 text-white counter fs-40 md:fs-45 lg:fs-50 xl:fs-55 fw-medium text-center`} style={{minWidth:'120px'}}>
                        {isVisible ? <CountUp end={item.count} /> : null}{item.symbol}
                      </h2>
                    )}
                  </VisibilitySensor>
                  <span
                    className={`text-white fw-semibold fs-14 lg:fs-16`}
                  >
                    {item.isWhite ? (
                      <>
                        {item.label.split(' ').map((word, i) => (
                          <span key={i}>
                            {word}
                            <br />
                          </span>
                        ))}
                      </>
                    ) : (
                      item.label
                    )}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CounterFour;