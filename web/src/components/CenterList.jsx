"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import CenterService from "@/services/center";
import Service from "@/services/locations";

const CenterList = () => {
  const [sidebarActive, setSidebarActive] = useState(false);
  const [centers, setCenters] = useState({
    nowOpen: [],
    openShortly: [],
    comingSoon: [],
  });
  const [states, setStates] = useState([]);
  const [selectedState, setSelectedState] = useState("");

  const [showMore, setShowMore] = useState({
    nowOpen: false,
    openShortly: false,
    comingSoon: false,
  });

  useEffect(() => {
    const fetchCenters = async () => {
      try {
        const response = await CenterService.list();
        const data = response?.data || {};
        setCenters(data);
      } catch (error) {
        console.error("Error fetching centers:", error);
      }
    };

    const fetchStates = async () => {
      try {
        const response = await Service.listState();
        const data = response?.data || [];
        setStates(data);
      } catch (error) {
        console.error("Error fetching states:", error);
      }
    };

    fetchCenters();
    fetchStates();
  }, []);

  const filterByState = (list) =>
    selectedState ? list.filter((c) => c.stateId === selectedState) : list;

  const filtered = {
    nowOpen: filterByState(centers.nowOpen),
    openShortly: filterByState(centers.openShortly),
    comingSoon: filterByState(centers.comingSoon),
  };

  const renderCenterCard = (center, listKey) => {
    const shouldLink = listKey === "nowOpen";
    const linkHref = `/center/${center?.slug}`;
    // nowOpen 
    // comingSoon
    // openShortly
    return (
      <div key={center?._id} className="col-md-4 col-sm-6 col-xs-6">
        <div className="scale-hover-item bg-white rounded-16 p-12 h-100 box-shadow-md">
          <div className="course-item__thumb rounded-12 bg-main-25 overflow-hidden position-relative max-h-unset min-h-252">
          {shouldLink ? (
            <Link
              href={linkHref}
              className="w-100 h-100 d-flex justify-content-center align-items-center min-h-inherit"
            >
              <img
                src={center?.thumnailImage}
                alt={center?.name}
                className="scale-hover-item__img rounded-12 transition-2"
              />
            </Link>
          ) : (
            <div className="w-100 h-100 d-flex justify-content-center align-items-center min-h-inherit">
              <img
                src={center?.thumnailImage}
                alt={center?.name}
                className="scale-hover-item__img rounded-12 transition-2"
              />
            </div>
          )}
          </div>
          <div className="pt-32 pb-24 px-16 position-relative">
            <div className="d-flex align-items-center justify-content-between mb-16">
              <h5 className="mb-0">
              {shouldLink ? (
                <Link href={linkHref} className="link text-line-1">
                  {center.name}
                </Link>
              ) : (
                <span className="text-line-1">{center?.name}</span>
              )}
              </h5>
            </div>
            <p className="text-muted">
              {center?.stateDetail?.name || "Unknown Location"}
            </p>
          </div>
        </div>
      </div>
    );
  };

  const renderSection = (title, listKey) => {
    const list = filtered[listKey];
    const visibleList = showMore[listKey] ? list : list.slice(0, 3);

    return (
      <div className="mb-40">
        <h3 className="mb-3 text-center ">{title}</h3>
        <div className="row gy-4 mt-10">
          {list.length > 0 ? (
            visibleList.map((center) => renderCenterCard(center, listKey))
          ) : (
            <p className="text-center w-100">No centers found</p>
          )}
        </div>
        {list.length > 3 && (
          <div className="text-end mt-32">
            <button
              className="btn btn-main rounded-pill "
              onClick={() =>
                setShowMore((prev) => ({
                  ...prev,
                  [listKey]: !prev[listKey],
                }))
              }
              style={{ fontSize: "16px" }}
            >
              {showMore[listKey] ? "See Less" : "See More..."}
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <section
      className="course-list-view py-120 background-img bg-img"
      data-background-image="/assets/images/bg/gradient-bg.png"
    >
      <div className={`side-overlay ${sidebarActive ? "show" : ""}`}></div>
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="flex-between gap-16 flex-wrap mb-40">
              {/* <span className="text-neutral-500">
                Showing results based on selected filters
              </span> */}
              <span></span>
              <div className="flex-align gap-8 mb-4">
                <span className="text-neutral-500 flex-shrink-0">
                  Filter By State:
                </span>
                <select
                  className="form-select ps-20 pe-28 py-8 fw-semibold rounded-pill bg-main-25 border border-neutral-30 text-neutral-700"
                  onChange={(e) => setSelectedState(e.target.value)}
                >
                  <option value="">All States</option>
                  {states.map((state) => (
                    <option key={state?._id} value={state?._id}>
                      {state?.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {renderSection("Now Open", "nowOpen")}
            {renderSection("Opening Shortly", "openShortly")}
            {renderSection("Coming Soon", "comingSoon")}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CenterList;
