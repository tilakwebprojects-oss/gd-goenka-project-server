import Image from "next/image";

export default function Advantages() {
  return (
    <div className="text-center pt-48 overflow-hidden d-flex flex-column align-items-center">
      <h2 className="main-heading">
        GD Goenka Healthcare <span className="bold-orange">Academy Advantages</span>
      </h2>
      {/* <p className="text-muted mx-auto pt-15" style={{ maxWidth: "800px" }}>
        Lorem ipsum is simply dummy text of the printing and typesetting
        industry. Lorem ipsum has been the industry's standard dummy text ever
        since the 1500s...
      </p> */}

      <div className="container row overflow-hidden pt-50">
        <div className="col-lg-8">
          <div className="row">
            {/* Card 1 */}
            <div className="col-md-6 p-0">
              <div
                id=""
                className="p-4 card-white advantages-card"
                style={{
                  minHeight: "208px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-evenly",
                  alignItems: "center",
                  textAlign: "center",
                  position: "relative",
                  borderTopLeftRadius: "10px",
                }}
              >
                
                <img src="/assets/images/landing-page/medical-industry-recognition.png" alt="hatIcon" width={'34px'} height={'27px'} />
                <h5 style={{ fontSize: "20px", color: "#000000", fontWeight: 400 }}>
                  Medical <span style={{color: "#B1A346"}}>Industry</span> Recognition
                </h5>
                <p className="text-muted mb-0" style={{ fontSize: "13px", fontWeight: 400 }}>
                  GD Goenka Healthcare is celebrated by leading medical bodies for excellence and setting benchmarks in healthcare education.
                </p>
              </div>
            </div>
            {/* Card 2 */}
            <div className="col-md-6 p-0">
              <div
                id=""
                className="p-4 card-blue advantages-card"
                style={{
                  minHeight: "208px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-evenly",
                  alignItems: "center",
                  textAlign: "center",
                  position: "relative",
                  borderTopRightRadius: "10px",
                }}
              >
                <img src="/assets/images/landing-page/upgraded-curriculum.png" alt="hatIcon"  width={'34px'} height={'27px'}/>
                <h5 style={{ fontSize: "20px", color: "#000000", fontWeight: 400 }}>
                  Upgraded <span style={{color: "#123985"}}>{" "}Curriculum</span>
                </h5>
                <p className="text-muted mb-0" style={{ fontSize: "13px", fontWeight: 400 }}>
                  Latest study materials, techniques and programs of GD Goenka Healthcare matches worldwide healthcare standards.
                </p>
              </div>
            </div>
            {/* Card 3 */}
            <div className="col-md-6 p-0">
              <div
                id=""
                className="p-4 card-white advantages-card"
                style={{
                  minHeight: "208px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-evenly",
                  alignItems: "center",
                  textAlign: "center",
                  position: "relative",
                }}
              >
                
                <img src="/assets/images/landing-page/real-world-learning.png" alt="hatIcon"  width={'34px'} height={'27px'} />
                <h5 style={{ fontSize: "20px", color: "#000000", fontWeight: 400 }}>
                  Real-World <span style={{color: "#B1A346"}}>{" "}Learning</span>
                </h5>
                <p className="text-muted mb-0" style={{ fontSize: "13px", fontWeight: 400 }}>
                  Practical training sessions at GD Goenka Healthcare provide actual hospital and clinical environments.
                </p>
              </div>
            </div>
            {/* Card 4 */}
            <div className="col-md-6 p-0">
              <div
                id=""
                className="p-4 card-blue advantages-card"
                style={{
                  minHeight: "208px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-evenly",
                  alignItems: "center",
                  textAlign: "center",
                  position: "relative",
                }}
              >
              
                <img src="/assets/images/landing-page/employment-support.png" alt="hatIcon"  width={'34px'} height={'27px'}/>
                <h5 style={{ fontSize: "20px", color: "#000000", fontWeight: 400 }}>
                  Emloyment <span style={{color: "#123985"}}>{" "}Support</span>
                </h5>
                <p className="text-muted mb-0" style={{ fontSize: "13px", fontWeight: 400 }}>
                  Strong partnerships with India’s top hospitals and healthcare firms offer genuine, rewarding careers for GD Goenka Healthcare graduates.
                </p>
              </div>
            </div>
            {/* Card 5 */}
            <div className="col-md-6 p-0">
              <div
                id=""
                className="p-4 card-white advantages-card"
                style={{
                  minHeight: "208px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-evenly",
                  alignItems: "center",
                  textAlign: "center",
                  position: "relative",
                  borderBottomLeftRadius: "10px",
                }}
              >
                <img src="/assets/images/landing-page/brand-legacy.png" alt="hatIcon"  width={'34px'} height={'27px'}/>
                <h5 style={{ fontSize: "20px", color: "#000000", fontWeight: 400 }}>
                  Brand <span style={{color: "#B1A346"}}>{" "}Legacy</span>
                </h5>
                <p className="text-muted mb-0" style={{ fontSize: "13px", fontWeight: 400 }}>
                  Three decades of pioneering education and leadership defining GD Goenka's trusted legacy.
                </p>
              </div>
            </div>
            {/* Card 6 */}
            <div className="col-md-6 p-0">
              <div
                id=""
                className="p-4 card-blue advantages-card"
                style={{
                  minHeight: "208px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-evenly",
                  alignItems: "center",
                  textAlign: "center",
                  position: "relative",
                  borderBottomRightRadius: "10px",
                }}
              >
              
                <img src="/assets/images/landing-page/top-tier-runners.png" alt="hatIcon"  width={'34px'} height={'27px'}/>
                <h5 style={{ fontSize: "20px", color: "#000000", fontWeight: 400 }}>
                  Top-Tier <span style={{color: "#123985"}}>{" "}Runners</span>
                </h5>
                <p className="text-muted mb-0" style={{ fontSize: "13px", fontWeight: 400 }}>
                  Learn from renowned experts of GD Goenka Healthcare working to shape the future of healthcare.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-4 d-flex justify-content-center align-items-center mt-4 mt-lg-0">
          <Image
            src="/assets/images/landing-page/doctor.png"
            alt="doctor"
            width={384}
            height={622}
            className="img-fluid align-self-end"
          />
        </div>
      </div>
    </div>
  );
}