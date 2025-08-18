"use client";

import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import CourseService from "@/services/course";
import Link from "next/link";
import "./header.scss";
import Image from "next/image";
const MenuItems = [
  {
    name: "About Us",
    hasSubmenu: false,
    href: "/about",
    submenu: [
      { name: "Our Story", href: "#" },
      { name: "Mission & Vision", href: "#" },
    ],
  },
  {
    name: "Our Centers",
    hasSubmenu: false,
    href: "/center",
    submenu: [
      {
        name: "Nawada (Uttam Nagar)",
        href: "/center/nawada-uttam-nagar-new-delhi",
      },
      { name: "Nangloi", href: "/center/nangloi" },
      { name: "Purnia", href: "/center/purnia" },
    ],
  },
  {
    name: "Courses",
    hasSubmenu: true,
  },
  {
    name: "Services",
    hasSubmenu: true,
    submenu: [
      { name: "Health & Safety Training", href: "/services/health-safety" },
      { name: "Ambulance Service", href: "/services/ambulance-service" },
      // { name: "Emergency Response", href: "/services/emergency-response" },
      // { name: "First Aid Training", href: "/services/first-aid-training" },
    ],
  },
  {
    name: "Become Our Partner",
    hasSubmenu: false,
    href: "/become-our-partner",
  },
  {
    name: "Student Testimonial",
    hasSubmenu: false,
    href: "/testimonial",
  },
];
export default function HeaderThree() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isOffCanvasOpen, setIsOffCanvasOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [courseCategory, setCourseCategory] = useState([]);
  const [menuItems, setMenuItems] = useState(MenuItems);
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await CourseService.categoryList();
        const result = response.data;
        if (result?.length > 0) {
          const subMenu = result.map((item) => {
            return {
              label: item.title,
              href: `/course?name=${item.title}&category=${item._id}`,
            };
          });
          const menu = [...menuItems];
          menu[2].submenu = subMenu.map((item) => {
            return { name: item.label, href: item.href };
          });
          console.log("menu", menu);
          setMenuItems(menu);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);
  const toggleOffCanvas = () => {
    setIsOffCanvasOpen(!isOffCanvasOpen);
    setActiveSubmenu(null); // Reset submenu when closing
  };

  const toggleSubmenu = (menuName) => {
    setActiveSubmenu(activeSubmenu === menuName ? null : menuName);
  };

  return (
    <header className="header-three overflow-hidden">
      <div className="container">
        {/* Logo Section */}
        {/* <div className="logo">
          <div className="logo-icon">
            <span className="gd-text">GD</span>
            <span className="y-symbol">Y</span>
            <span className="goenka-text">GOENKA</span>
          </div>
          <div className="healthcare-text">HEALTHCARE</div>
        </div> */}
        <div className="logo py-2">
          <Link href="/">
            <Image
              src="/assets/images/logo/logo.png"
              alt="Logo"
              width={207}
              height={75}
            />
          </Link>
        </div>
        {/* Main Navigation */}
        <div className="main-nav-wrapper">
          <nav className={`main-nav ${isMobileMenuOpen ? "mobile-open" : ""}`}>
            <div className="nav-links d-flex align-items-center">
              <Link href="/about" className="nav-link">
                About Us
              </Link>
              <Link href="/center" className="nav-link">
                Our Centers
              </Link>
              <Link href="/become-our-partner" className="nav-link">
                Become Our Partner
              </Link>
              <Link href="/testimonial" className="nav-link">
                Student Testimonial
              </Link>
            </div>
            {/* Mobile Action Buttons */}
            <div className="mobile-actions">
              <Link className="apply-btn" href="/about">
                Apply Now
              </Link>
              <Link
                className="pay-btn"
                href="https://www.eduqfix.com/gdgoenka/"
                target="_blank"
              >
                Pay Fee
              </Link>
            </div>
            {/* Action Buttons */}
            <div className="action-buttons ms-auto">
              <Link className="apply-btn" href="/about">
                Apply Now
              </Link>
              <Link
                className="pay-btn"
                href="https://www.eduqfix.com/gdgoenka/"
                target="_blank"
              >
                Pay Fee
              </Link>
            </div>
          </nav>
          {/* Secondary Navigation */}
          <div className="secondary-nav">
            <div className="d-flex justify-content-xl-end justify-content-end align-items-center">
              <div className="course-nav">
                {menuItems[2]?.submenu?.map((item, index) => (
                  <Link key={index} href={item.href} className="course-link">
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="service-nav">
                <Link href="/services/health-safety" className="service-link">
                  Health & Safety
                </Link>
                <Link
                  href="/services/ambulance-service"
                  className="service-link"
                >
                  Ambulance Service
                </Link>
              </div>
              <button className="hamburger-btn" onClick={toggleOffCanvas}>
                <Menu size={30} />
              </button>
            </div>
          </div>
        </div>
        {/* Mobile Menu Button */}
        <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-overlay" onClick={toggleMobileMenu}></div>
      )}

      {/* Off-Canvas Menu */}
      <div className={`off-canvas ${isOffCanvasOpen ? "open" : ""}`}>
        <div className="off-canvas-header">
          <h3>Menu</h3>
          <button className="close-btn" onClick={toggleOffCanvas}>
            <X size={24} />
          </button>
        </div>

        <div className="off-canvas-content">
          <nav className="off-canvas-nav">
            {menuItems.map((item, index) => (
              <div key={index} className={`nav-item`}>
                {item.hasSubmenu ? (
                  <>
                    <button
                      className={`nav-button ${
                        activeSubmenu === item.name ? "active" : ""
                      }`}
                      onClick={() => toggleSubmenu(item.name)}
                    >
                      <span>{item.name}</span>
                      {activeSubmenu === item.name ? (
                        <ChevronDown size={16} />
                      ) : (
                        <ChevronRight size={16} />
                      )}
                    </button>
                    <div
                      className={`submenu ${
                        activeSubmenu === item.name ? "open" : ""
                      }`}
                    >
                      {item.submenu?.map((subItem, subIndex) => (
                        <a
                          key={subIndex}
                          href={subItem.href}
                          className="submenu-link"
                        >
                          {subItem.name}
                        </a>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link href={item.href} className="nav-link-simple">
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          <div className="off-canvas-actions">
            <button
              className="apply-btn"
              //open modal
              data-bs-toggle="modal"
              data-bs-target="#myModal"
              onClick={toggleOffCanvas}
            >
              Apply Now
            </button>
            <Link
              className="pay-btn text-center"
              href="https://www.eduqfix.com/gdgoenka/"
              target="_blank"
            >
              Pay Fee
            </Link>
          </div>
        </div>
      </div>

      {/* Off-Canvas Overlay */}
      {isOffCanvasOpen && (
        <div className="off-canvas-overlay" onClick={toggleOffCanvas}></div>
      )}
    </header>
  );
}
