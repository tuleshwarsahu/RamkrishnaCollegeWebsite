import React, { useContext, useEffect, useState } from "react";
import headerStyle from "./header.module.css";
import config from "../../Api/config";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { GlobalContext } from "../../context/Context";
import TopHeader from "./TopHeader";
import { GiHamburgerMenu } from "react-icons/gi";
import { Drawer } from "antd";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { MdDownload } from "react-icons/md";
import { MdArrowDropDown } from "react-icons/md";
import { MdArrowForward } from "react-icons/md";
// import topHeaderStyle from "../Header/topHeader.module.css";
import { FaMobileAlt } from "react-icons/fa";
// import { IoCall } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import { IoMdCall } from "react-icons/io";
import { IoCall } from "react-icons/io5";
import { IoCallOutline } from "react-icons/io5";
import { HiOutlineMail } from "react-icons/hi";
import { IoHome } from "react-icons/io5";
import { GrHomeRounded } from "react-icons/gr";
import Marquee from "react-fast-marquee";
import { CloseOutlined } from "@ant-design/icons";

const Header = () => {
  const { user, setUser, settingDetail } = useContext(GlobalContext);
  const [activeLink, setActiveLink] = useState("");

  const location = useLocation();
  const [currentPath, setCurrentPath] = useState("");

  const [isOpen, setIsOpen] = React.useState(false);

  const [showSubmenu1, setShowSubmenu1] = useState(false);
  const [showSubmenu2, setShowSubmenu2] = useState(false);
  const [showSubmenu3, setShowSubmenu3] = useState(false);
  const [showSubmenuAbout, setShowSubmenuAbout] = useState(false);
  const [showSubmenuAboutCollege, setShowSubmenuAboutCollege] = useState(false);
  const [showSubmenuFacilities, setShowSubmenuFacilities] = useState(false);
  const [showSubmenuAcademics, setShowSubmenuAcademics] = useState(false);
  const [showSubmenuFaculty, setShowSubmenuFaculty] = useState(false);
  const [showSubmenuRecruitment, setShowSubmenuRecruitment] = useState(false);
  const [showSubmenuIQAC, setShowSubmenuIQAC] = useState(false);
  const [showSubmenuEvents, setShowSubmenuEvents] = useState(false);
  const [showSubmenuNCTE, setShowSubmenuNCTE] = useState(false);
  const [showSubmenuGallery, setShowSubmenuGallery] = useState(false);
  const [showSubmenuOthers, setShowSubmenuOthers] = useState(false);
  const [showSubmenuCells, setShowSubmenuCells] = useState(false);
  const [showSubmenuAlumni, setShowSubmenuAlumni] = useState(false);
  // Added by - Ashlekh on 03-04-2025
  // Reason - useState for library menu
  const [showSubmenuLibrary, setShowSubmenuLibrary] = useState(false);
  // End of code - Ashlekh on 03-04-2025
  // Reason - useState for library menu
  // Added by - Ashlekh on 15-04-2025
  // Reason - useState for Library/Resource
  const [
    showSubmenuLibraryResourceCenter,
    setShowSubmenuLibraryResourceCenter,
  ] = useState(false);
  // End of code - Ashlekh on 15-04-2025
  // Reason - useState for Library/Resource
  const [logoHeight, setLogoHeight] = useState("14vh");
  const [logoWidth, setLogoWidth] = useState("7.5vw");
  const [headerBackgroundColor, setHeaderBackgroundColor] = useState(
    "rgba(229, 236, 232, 1)"
  );
  // const [headerBackgroundColor, setHeaderBackgroundColor] = useState(
  //   "#d3e5f3"
  // );
  useEffect(() => {
    setCurrentPath(location.pathname);
    setActiveLink(location.pathname);
  }, [location.pathname]);
  const [colorChange, setColorChange] = useState(" ");
  const [topHeaderVisibility, setTopHeaderVisibility] = useState(" ");
  useEffect(() => {
    const changeNavbarColor = () => {
      if (window.scrollY >= 30) {
        setColorChange("var(--header-background-image)");
        setTopHeaderVisibility("none");
        setLogoHeight("6.6vh");
        setLogoWidth("3.3vw");
        setHeaderBackgroundColor("rgba(229, 236, 232, 1)");
        // setHeaderBackgroundColor("#d3e5f3");
      } else {
        setColorChange("var(--transparent-background)");
        setTopHeaderVisibility("flex");
        setLogoHeight("14vh");
        setLogoWidth("7.5vw");
        setHeaderBackgroundColor("rgba(229, 236, 232, 1)");
        // setHeaderBackgroundColor("#d3e5f3");
      }
    };
    window.addEventListener("scroll", changeNavbarColor);
    return () => {
      window.removeEventListener("scroll", changeNavbarColor);
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    // getHeaderLogo();
  }, []);

  // const getHeaderLogo = async () => {};

  const closeDrawer = () => {
    setIsOpen((prevState) => !prevState);
    setShowSubmenu1(false);
    setShowSubmenu2(false);
    setShowSubmenu3(false);
  };

  return (
    <div className={`${headerStyle.header} `}>
      <div
        className={headerStyle.topHeaderContainer}
        style={
          currentPath == "/"
            ? { display: topHeaderVisibility }
            : { display: topHeaderVisibility }
        }
      >
        <TopHeader />
      </div>
      <div
        className={`${headerStyle.mainHeaderContainer}  `}
        style={{ background: headerBackgroundColor }}
      >
        <div className={`${headerStyle.iconContainer} `}>
          <GiHamburgerMenu
            onClick={closeDrawer}
            className={`${headerStyle.button}`}
          />
        </div>
        <Drawer
          headerStyle={{
            background: "rgba(229, 236, 232, 1)",
            // background: "#d3e5f3",
            display: "flex",
          }}
          open={isOpen}
          onClose={closeDrawer}
          placement="right"
          className={`${headerStyle.hamburgerDrawer}`}
          title="Ram krishna"
          width={280}
          closeIcon={
            <CloseOutlined style={{ color: "black", fontSize: "16px" }} />
          }
        >
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
            }}
            className={`${headerStyle.drawerMenu}}`}
          >
            <li className={headerStyle.li}>
              <Link onClick={closeDrawer} to="/" className={headerStyle.link}>
                Home
              </Link>
            </li>
            <hr className={`${headerStyle.horizontalLine}`} />
            <li className={headerStyle.li}>
              <Link
                onClick={() => setShowSubmenuAbout(!showSubmenuAbout)}
                style={{ textDecoration: "none", color: "black" }}
                className={headerStyle.link}
              >
                About
                {showSubmenuAbout ? (
                  <FaChevronUp className={headerStyle.icon} />
                ) : (
                  <FaChevronDown className={headerStyle.icon} />
                )}
              </Link>

              {showSubmenuAbout && (
                <div>
                  {/* About College Dropdown */}
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setShowSubmenuAboutCollege((prev) => !prev);
                        setShowSubmenuFacilities(false);
                      }}
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      About College
                      {showSubmenuAboutCollege ? (
                        <FaChevronUp className={headerStyle.icon} />
                      ) : (
                        <FaChevronDown className={headerStyle.icon} />
                      )}
                    </Link>
                    {showSubmenuAboutCollege && (
                      <div className={headerStyle.nestedSubmenu}>
                        <li className={headerStyle.submenuLi}>
                          <Link
                            onClick={closeDrawer}
                            to="/about_college/vision"
                            className={headerStyle.subLink}
                            style={{ padding: "9px 10px 9px 40px" }}
                          >
                            Vision
                          </Link>
                        </li>
                        <hr
                          className={headerStyle.dropdownElementsHorizontalLine}
                        />
                        <li className={headerStyle.submenuLi}>
                          <Link
                            onClick={closeDrawer}
                            to="/about_college/mission"
                            className={headerStyle.subLink}
                            style={{ padding: "9px 10px 9px 40px" }}
                          >
                            Mission
                          </Link>
                        </li>
                        <hr
                          className={headerStyle.dropdownElementsHorizontalLine}
                        />
                        <li className={headerStyle.submenuLi}>
                          <Link
                            onClick={closeDrawer}
                            to="/about_college/objectives"
                            className={headerStyle.subLink}
                            style={{ padding: "9px 10px 9px 40px" }}
                          >
                            Objectives
                          </Link>
                        </li>
                        <hr
                          className={headerStyle.dropdownElementsHorizontalLine}
                        />
                        <li className={headerStyle.submenuLi}>
                          <Link
                            onClick={closeDrawer}
                            to="/about_college/core_values"
                            className={headerStyle.subLink}
                            style={{ padding: "9px 10px 9px 40px" }}
                          >
                            Core Values
                          </Link>
                        </li>
                        <hr
                          className={headerStyle.dropdownElementsHorizontalLine}
                        />
                      </div>
                    )}
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setShowSubmenuFacilities((prev) => !prev);
                        setShowSubmenuAboutCollege(false);
                      }}
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Facilities
                      {showSubmenuFacilities ? (
                        <FaChevronUp className={headerStyle.icon} />
                      ) : (
                        <FaChevronDown className={headerStyle.icon} />
                      )}
                    </Link>
                    {showSubmenuFacilities && (
                      <div className={headerStyle.nestedSubmenu}>
                        <li className={headerStyle.submenuLi}>
                          <Link
                            onClick={closeDrawer}
                            to="/facilities/the_campus"
                            className={headerStyle.subLink}
                            style={{ padding: "9px 10px 9px 40px" }}
                          >
                            The Campus
                          </Link>
                        </li>
                        <hr
                          className={headerStyle.dropdownElementsHorizontalLine}
                        />
                        <li className={headerStyle.submenuLi}>
                          <Link
                            onClick={closeDrawer}
                            to="/facilities/seminar_hall"
                            className={headerStyle.subLink}
                            style={{ padding: "9px 10px 9px 40px" }}
                          >
                            Seminar Hall
                          </Link>
                        </li>
                        {/* <hr
                          className={headerStyle.dropdownElementsHorizontalLine}
                        />
                        <li className={headerStyle.submenuLi}>
                          <Link
                            onClick={closeDrawer}
                            to="/facilities/canteen"
                            className={headerStyle.subLink}
                            style={{ padding: "9px 10px 9px 40px" }}
                          >
                            Canteen/Cafe
                          </Link>
                        </li> */}
                        <hr
                          className={headerStyle.dropdownElementsHorizontalLine}
                        />
                        <li className={headerStyle.submenuLi}>
                          <Link
                            onClick={closeDrawer}
                            to="/facilities/sports"
                            className={headerStyle.subLink}
                            style={{ padding: "9px 10px 9px 40px" }}
                          >
                            Sports
                          </Link>
                        </li>
                      </div>
                    )}
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/principal_desk"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Principal's Desk
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/management"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Management
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/admin_staff"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Administrative Staff
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/other_staff"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Other Staff Members
                    </Link>
                  </li>
                </div>
              )}
            </li>
            <hr className={`${headerStyle.horizontalLine}`} />
            <li className={headerStyle.li}>
              <Link
                onClick={() => setShowSubmenuAcademics(!showSubmenuAcademics)}
                style={{ textDecoration: "none", color: "black" }}
                className={headerStyle.link}
              >
                Academics
                {showSubmenuAcademics ? (
                  <FaChevronUp className={headerStyle.icon} />
                ) : (
                  <FaChevronDown className={headerStyle.icon} />
                )}
              </Link>

              {showSubmenuAcademics && (
                <div>
                  {/* Faculty (Department wise) Dropdown */}
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setShowSubmenuFaculty((prev) => !prev);
                      }}
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Faculty (Department wise)
                      {showSubmenuFaculty ? (
                        <FaChevronUp className={headerStyle.icon} />
                      ) : (
                        <FaChevronDown className={headerStyle.icon} />
                      )}
                    </Link>
                    {showSubmenuFaculty && (
                      <div className={headerStyle.nestedSubmenu}>
                        <li className={headerStyle.submenuLi}>
                          <Link
                            onClick={closeDrawer}
                            to="/faculty/commerce"
                            className={headerStyle.subLink}
                            style={{ padding: "9px 10px 9px 40px" }}
                          >
                            Commerce
                          </Link>
                        </li>
                        <hr
                          className={headerStyle.dropdownElementsHorizontalLine}
                        />
                        <li className={headerStyle.submenuLi}>
                          <Link
                            onClick={closeDrawer}
                            to="/faculty/computers"
                            className={headerStyle.subLink}
                            style={{ padding: "9px 10px 9px 40px" }}
                          >
                            Computers
                          </Link>
                        </li>
                        <hr
                          className={headerStyle.dropdownElementsHorizontalLine}
                        />
                        <li className={headerStyle.submenuLi}>
                          <Link
                            onClick={closeDrawer}
                            to="/faculty/communication"
                            className={headerStyle.subLink}
                            style={{ padding: "9px 10px 9px 40px" }}
                          >
                            Communication
                          </Link>
                        </li>
                        <hr
                          className={headerStyle.dropdownElementsHorizontalLine}
                        />
                        <li className={headerStyle.submenuLi}>
                          <Link
                            onClick={closeDrawer}
                            to="/faculty/education"
                            className={headerStyle.subLink}
                            style={{ padding: "9px 10px 9px 40px" }}
                          >
                            Education
                          </Link>
                        </li>
                        <hr
                          className={headerStyle.dropdownElementsHorizontalLine}
                        />
                        <li className={headerStyle.submenuLi}>
                          <Link
                            onClick={closeDrawer}
                            to="/faculty/management"
                            className={headerStyle.subLink}
                            style={{ padding: "9px 10px 9px 40px" }}
                          >
                            Management
                          </Link>
                        </li>
                      </div>
                    )}
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />

                  {/* Other Academic Sections */}
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/courses_offered"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Courses Offered
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/admission_process"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Admission Process
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/rules_regulations"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Rules & Regulations
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/admission_enquiry_form"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Admission Enquiry Form
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/academic_calendars"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Academic Calendars (University)
                    </Link>
                  </li>
                </div>
              )}
            </li>
            {/* Added by - Ashlekh on 15-04-2025
            Reason - To add Library/Resource center */}
            <hr className={`${headerStyle.horizontalLine}`} />
            <li className={headerStyle.li}>
              <Link
                onClick={() =>
                  setShowSubmenuLibraryResourceCenter(
                    !showSubmenuLibraryResourceCenter
                  )
                }
                style={{ textDecoration: "none", color: "black" }}
                className={headerStyle.link}
              >
                Library/Resource Center
                {showSubmenuLibraryResourceCenter ? (
                  <FaChevronUp className={headerStyle.icon} />
                ) : (
                  <FaChevronDown className={headerStyle.icon} />
                )}
              </Link>

              {showSubmenuLibraryResourceCenter && (
                <div>
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/art_and_craft"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Art and craft
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/curriculum_development"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Curriculum Development
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/music"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Music
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/sport_club"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Sport Club
                    </Link>
                  </li>
                </div>
              )}
            </li>
            {/* End of code - Ashlekh on 15-04-2025
            Reason - To add Library/Resource center */}
            <hr className={`${headerStyle.horizontalLine}`} />
            <li className={headerStyle.li}>
              <Link
                onClick={() =>
                  setShowSubmenuRecruitment(!showSubmenuRecruitment)
                }
                style={{ textDecoration: "none", color: "black" }}
                className={headerStyle.link}
              >
                Recruitment
                {showSubmenuRecruitment ? (
                  <FaChevronUp className={headerStyle.icon} />
                ) : (
                  <FaChevronDown className={headerStyle.icon} />
                )}
              </Link>

              {showSubmenuRecruitment && (
                <div>
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/walk_in_advertisements"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Walk-in Advertisements
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  {/* <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/under_sec_28"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Under Sec-28
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} /> */}
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/under_sec_6"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Under Sec-6
                    </Link>
                  </li>
                  {/* <hr className={headerStyle.dropdownElementsHorizontalLine} /> */}
                  {/* <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/campus_placement"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Campus Placement
                    </Link>
                  </li> */}
                </div>
              )}
            </li>
            <hr className={`${headerStyle.horizontalLine}`} />
            <li className={headerStyle.li}>
              <Link
                onClick={() => setShowSubmenuLibrary(!showSubmenuLibrary)}
                style={{ textDecoration: "none", color: "black" }}
                className={headerStyle.link}
              >
                Library
                {showSubmenuLibrary ? (
                  <FaChevronUp className={headerStyle.icon} />
                ) : (
                  <FaChevronDown className={headerStyle.icon} />
                )}
              </Link>

              {showSubmenuLibrary && (
                <div>
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      // to="/book_catalog"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                      to={`${config.baseURL}${settingDetail?.library_file}`}
                    target="_blank"
                    >
                      Book Catalog
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/library_events"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Library Events
                    </Link>
                  </li>
                </div>
              )}
            </li>
            <hr className={`${headerStyle.horizontalLine}`} />
            <li className={headerStyle.li}>
              <Link
                onClick={() => setShowSubmenuIQAC(!showSubmenuIQAC)}
                style={{ textDecoration: "none", color: "black" }}
                className={headerStyle.link}
              >
                IQAC
                {showSubmenuIQAC ? (
                  <FaChevronUp className={headerStyle.icon} />
                ) : (
                  <FaChevronDown className={headerStyle.icon} />
                )}
              </Link>

              {showSubmenuIQAC && (
                <div>
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/iqac/strategies"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Strategies
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/iqac/composition"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Composition of IQAC
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/iqac/minutes-of-meetings"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Minutes of Meetings
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/iqac/action-taken-reports"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Action Taken Reports
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/iqac/ssr-and-iqac"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      SSR & IQAC
                    </Link>
                  </li>
                </div>
              )}
            </li>
            <hr className={`${headerStyle.horizontalLine}`} />
            <li className={headerStyle.li}>
              <Link
                onClick={() => setShowSubmenuEvents(!showSubmenuEvents)}
                style={{ textDecoration: "none", color: "black" }}
                className={headerStyle.link}
              >
                Events/Actvt.
                {showSubmenuEvents ? (
                  <FaChevronUp className={headerStyle.icon} />
                ) : (
                  <FaChevronDown className={headerStyle.icon} />
                )}
              </Link>

              {showSubmenuEvents && (
                <div>
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/events/independence_day_republic_day"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Independence Day & Republic Day
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/events/welcome-farewell"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Welcome & Farewell
                    </Link>
                  </li>
                  {/* <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/events/jazz-days"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Jazz Days
                    </Link>
                  </li> */}
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/events/sports-activities"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Sports Activities
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/events/annual-day"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Annual Day
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/events/trip-picnic"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Trip & Picnic
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/events/seminar-workshop"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Seminar & Workshop
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/events/extension-activities"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Extension Activities
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  {/* <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/campus_placement"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Campus Placement
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} /> */}
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/events/miscellaneous"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Miscellaneous
                    </Link>
                  </li>
                </div>
              )}
            </li>
            <hr className={`${headerStyle.horizontalLine}`} />
            {/* <li className={headerStyle.li}>
              <Link
                onClick={() => setShowSubmenuNCTE(!showSubmenuNCTE)}
                style={{ textDecoration: "none", color: "black" }}
                className={headerStyle.link}
              >
                NCTE
                {showSubmenuNCTE ? (
                  <FaChevronUp className={headerStyle.icon} />
                ) : (
                  <FaChevronDown className={headerStyle.icon} />
                )}
              </Link>

              {showSubmenuNCTE && (
                <div>
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/ncte/portal"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      NCTE Portal
                    </Link>
                  </li>
                </div>
              )}
            </li> */}
            <li className={headerStyle.li}>
              <Link
                onClick={closeDrawer}
                to="/ncte/portal"
                className={headerStyle.link}
              >
                NCTE Portal
              </Link>
            </li>
            <hr className={`${headerStyle.horizontalLine}`} />
            <li className={headerStyle.li}>
              <Link
                onClick={() => setShowSubmenuGallery(!showSubmenuGallery)}
                style={{ textDecoration: "none", color: "black" }}
                className={headerStyle.link}
              >
                Gallery
                {showSubmenuGallery ? (
                  <FaChevronUp className={headerStyle.icon} />
                ) : (
                  <FaChevronDown className={headerStyle.icon} />
                )}
              </Link>

              {showSubmenuGallery && (
                <div>
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/student_gallery"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Student Gallery
                    </Link>
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/management_gallery"
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Management Gallery
                    </Link>
                  </li>
                </div>
              )}
            </li>
            {/* <li className={headerStyle.li}>
              <Link
                onClick={closeDrawer}
                to="/gallery"
                className={headerStyle.link}
              >
                Gallery
              </Link>
            </li> */}
            <hr className={`${headerStyle.horizontalLine}`} />

            <li className={headerStyle.li}>
              <Link
                onClick={() => setShowSubmenuOthers(!showSubmenuOthers)}
                style={{ textDecoration: "none", color: "black" }}
                className={headerStyle.link}
              >
                Others
                {showSubmenuOthers ? (
                  <FaChevronUp className={headerStyle.icon} />
                ) : (
                  <FaChevronDown className={headerStyle.icon} />
                )}
              </Link>

              {showSubmenuOthers && (
                <div>
                  {/* Cells Section */}
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={() => setShowSubmenuCells(!showSubmenuCells)}
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Cells
                      {showSubmenuCells ? (
                        <FaChevronUp className={headerStyle.icon} />
                      ) : (
                        <FaChevronDown className={headerStyle.icon} />
                      )}
                    </Link>
                    {showSubmenuCells && (
                      // <div>
                      //   <li className={headerStyle.submenuLi}>
                      //     <Link
                      //       onClick={closeDrawer}
                      //       to="/cells/anti-ragging"
                      //       className={headerStyle.subLink}
                      //     >
                      //       Anti Ragging
                      //     </Link>
                      //   </li>
                      //   <li className={headerStyle.submenuLi}>
                      //     <Link
                      //       onClick={closeDrawer}
                      //       to="/cells/anti-sexual-harassment"
                      //       className={headerStyle.subLink}
                      //     >
                      //       Anti Sexual Harassment
                      //     </Link>
                      //   </li>
                      //   <li className={headerStyle.submenuLi}>
                      //     <Link
                      //       onClick={closeDrawer}
                      //       to="/cells/career-guidance-placement"
                      //       className={headerStyle.subLink}
                      //     >
                      //       Career Guidance & Placement
                      //     </Link>
                      //   </li>
                      //   <li className={headerStyle.submenuLi}>
                      //     <Link
                      //       onClick={closeDrawer}
                      //       to="/cells/research"
                      //       className={headerStyle.subLink}
                      //     >
                      //       Research
                      //     </Link>
                      //   </li>
                      //   <li className={headerStyle.submenuLi}>
                      //     <Link
                      //       onClick={closeDrawer}
                      //       to="/cells/science-club"
                      //       className={headerStyle.subLink}
                      //     >
                      //       Science Club
                      //     </Link>
                      //   </li>
                      //   <li className={headerStyle.submenuLi}>
                      //     <Link
                      //       onClick={closeDrawer}
                      //       to="/cells/community-service-lab"
                      //       className={headerStyle.subLink}
                      //     >
                      //       Community Service Club
                      //     </Link>
                      //   </li>
                      //   <li className={headerStyle.submenuLi}>
                      //     <Link
                      //       onClick={closeDrawer}
                      //       to="/cells/cultural-communities"
                      //       className={headerStyle.subLink}
                      //     >
                      //       Cultural Communities
                      //     </Link>
                      //   </li>
                      //   <li className={headerStyle.submenuLi}>
                      //     <Link
                      //       onClick={closeDrawer}
                      //       to="/cells/discipline"
                      //       className={headerStyle.subLink}
                      //     >
                      //       Discipline
                      //     </Link>
                      //   </li>
                      //   <li className={headerStyle.submenuLi}>
                      //     <Link
                      //       onClick={closeDrawer}
                      //       to="/cells/eco-club"
                      //       className={headerStyle.subLink}
                      //     >
                      //       Eco Club
                      //     </Link>
                      //   </li>
                      //   <li className={headerStyle.submenuLi}>
                      //     <Link
                      //       onClick={closeDrawer}
                      //       to="/cells/feedback"
                      //       className={headerStyle.subLink}
                      //     >
                      //       Feedback Cell
                      //     </Link>
                      //   </li>
                      //   <li className={headerStyle.submenuLi}>
                      //     <Link
                      //       onClick={closeDrawer}
                      //       to="/cells/ugc"
                      //       className={headerStyle.subLink}
                      //     >
                      //       UGC Cell
                      //     </Link>
                      //   </li>
                      //   <li className={headerStyle.submenuLi}>
                      //     <Link
                      //       onClick={closeDrawer}
                      //       to="/cells/composition"
                      //       className={headerStyle.subLink}
                      //     >
                      //       Composition of Cells
                      //     </Link>
                      //   </li>
                      // </div>
                      <div>
                        <li className={headerStyle.submenuLi}>
                          <Link
                            onClick={closeDrawer}
                            to="/cells/gravience"
                            className={headerStyle.subLink}
                          >
                            Gravience
                          </Link>
                        </li>
                        <li className={headerStyle.submenuLi}>
                          <Link
                            onClick={closeDrawer}
                            to="/cells/women-cell"
                            className={headerStyle.subLink}
                          >
                            Women Cell
                          </Link>
                        </li>
                        <li className={headerStyle.submenuLi}>
                          <Link
                            onClick={closeDrawer}
                            to="/alumni/association"
                            className={headerStyle.subLink}
                          >
                            Alumni Association
                          </Link>
                        </li>
                        <li className={headerStyle.submenuLi}>
                          <Link
                            onClick={closeDrawer}
                            to="/cells/scholarship"
                            className={headerStyle.subLink}
                          >
                            Scholarship
                          </Link>
                        </li>
                        <li className={headerStyle.submenuLi}>
                          <Link
                            onClick={closeDrawer}
                            to="/cells/anti-ragging"
                            className={headerStyle.subLink}
                          >
                            Anti Ragging
                          </Link>
                        </li>
                        <li className={headerStyle.submenuLi}>
                          <Link
                            onClick={closeDrawer}
                            to="/student-union"
                            className={headerStyle.subLink}
                          >
                            Student Union
                          </Link>
                        </li>
                        <li className={headerStyle.submenuLi}>
                          <Link
                            onClick={closeDrawer}
                            to="/cells/nss"
                            className={headerStyle.subLink}
                          >
                            NSS
                          </Link>
                        </li>
                        <li className={headerStyle.submenuLi}>
                          <Link
                            onClick={closeDrawer}
                            to="/cells/placement"
                            className={headerStyle.subLink}
                          >
                            Placement
                          </Link>
                        </li>
                      </div>
                    )}
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />

                  {/* Alumni Section */}
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={() => setShowSubmenuAlumni(!showSubmenuAlumni)}
                      className={headerStyle.subLink}
                      style={{ padding: "9px 10px 9px 25px", color: "black" }}
                    >
                      Alumni
                      {showSubmenuAlumni ? (
                        <FaChevronUp className={headerStyle.icon} />
                      ) : (
                        <FaChevronDown className={headerStyle.icon} />
                      )}
                    </Link>
                    {showSubmenuAlumni && (
                      <div>
                        <li className={headerStyle.submenuLi}>
                          <Link
                            onClick={closeDrawer}
                            to="/alumni/association"
                            className={headerStyle.subLink}
                          >
                            Alumni Association
                          </Link>
                        </li>
                        <li className={headerStyle.submenuLi}>
                          <Link
                            onClick={closeDrawer}
                            to="/alumni/registration"
                            className={headerStyle.subLink}
                          >
                            Alumni Registration
                          </Link>
                        </li>
                      </div>
                    )}
                  </li>
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />

                  {/* Other Links */}
                  {/* <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/student-union"
                      className={headerStyle.subLink}
                    >
                      Student Union
                    </Link>
                  </li> */}
                  <hr className={headerStyle.dropdownElementsHorizontalLine} />
                  <li className={headerStyle.submenuLi}>
                    <Link
                      onClick={closeDrawer}
                      to="/important-links"
                      className={headerStyle.subLink}
                    >
                      Important Links
                    </Link>
                  </li>
                </div>
              )}
            </li>
            <hr className={`${headerStyle.horizontalLine}`} />
            <li className={headerStyle.li}>
              <Link
                onClick={closeDrawer}
                to="/contact-us"
                className={headerStyle.link}
              >
                Contact Us
              </Link>
            </li>
            <hr className={`${headerStyle.horizontalLine}`} />
            {settingDetail?.brochure &&
              settingDetail?.brochure?.trim()?.length > 0 && (
                <li className={`${headerStyle.li}`}>
                  <Link
                    onClick={closeDrawer}
                    className={`${headerStyle.link}`}
                    to={`${config.baseURL}${settingDetail?.brochure}`}
                    target="_blank"
                  >
                    Download Brochure
                    <MdDownload
                      className={`${headerStyle.downloadBroucherIconForDrawer}`}
                      style={{ fontSize: "25px" }}
                    />
                  </Link>
                  <hr className={`${headerStyle.horizontalLine}`} />
                </li>
              )}
          </ul>
        </Drawer>
        <div className={`${headerStyle.contactContainer}`}>
          <Marquee>
            {settingDetail?.business_contact_number ? (
              <div className={headerStyle.contacts}>
                <IoMdCall className={headerStyle.callIcon} />
                <b
                  className={headerStyle.titleOfContacts}
                  style={{ fontWeight: "500" }}
                >
                  {/* For Business : */}
                  Contact Number
                </b>
                {/* <span>+91-{settingDetail?.business_contact_number}</span> */}
                <span>{settingDetail?.business_contact_number}</span>
              </div>
            ) : null}

            {settingDetail?.email || settingDetail?.second_email ? (
              <div className={headerStyle.contacts}>
                <MdEmail className={headerStyle.emailIcon} />
                <b
                  className={headerStyle.titleOfContacts}
                  style={{ fontWeight: "500" }}
                >
                  Email :
                </b>
                <span> {settingDetail?.email}</span>
                {settingDetail?.email ? <> || </> : null}
                <span> {settingDetail?.second_email}</span>
              </div>
            ) : null}
          </Marquee>
        </div>
        {/* <div className={`${headerStyle.navbar} `}>
          <div
            className={`${headerStyle.navbarItem} ${headerStyle.link} ${headerStyle.navbarFont}`}
          >
            <Link
              to="/"
              className={`${headerStyle.navbarItem} ${headerStyle.link} ${
                headerStyle.navbarFont
              }
              ${activeLink == "/" && headerStyle.active}`}
            >
              <IoHome style={{ height: "20px", width: "20px" }} />
            </Link>
          </div>
          <div
            className={`${headerStyle.navbarItem} ${headerStyle.link} ${
              headerStyle.navbarFont
            }
            ${activeLink.startsWith("/about") && headerStyle.active}`}
          >
            About
            <MdArrowDropDown style={{ height: 20, width: 20, marginLeft: 3 }} />
            <div className={`${headerStyle.dropdown}`}>
              <li className={`${headerStyle.dropdownItem}`}>
                <Link className={`${headerStyle.subLink}`}>About Uss</Link>
              </li>
              <li className={`${headerStyle.dropdownItem}`}>
                <Link
                  to="/about/mission-vision"
                  className={`${headerStyle.subLink}`}
                >
                  Mission Vision
                </Link>
              </li>
              <li className={`${headerStyle.dropdownItem}`}>
                <Link
                  to="/about/objective"
                  className={`${headerStyle.subLink}`}
                >
                  Objective
                </Link>
              </li>
            </div>
          </div>
          <div
            className={`${headerStyle.navbarItem} ${headerStyle.link} ${headerStyle.navbarFont}`}
            style={{ cursor: "pointer" }}
          >
            <Link
              to="/certificates"
              className={`${headerStyle.navbarItem} ${headerStyle.link} ${
                headerStyle.navbarFont
              }
              ${activeLink == "/certificates" && headerStyle.active}`}
            >
              Services and Certificates
            </Link>
          </div>
          <div
            className={`${headerStyle.navbarItem} ${headerStyle.link} ${headerStyle.navbarFont}`}
          >
            <Link
              to="/academic"
              className={`${headerStyle.navbarItem} ${headerStyle.link} ${
                headerStyle.navbarFont
              }
              ${activeLink == "/academic" && headerStyle.active}`}
            >
              Academic
            </Link>
          </div>
          {settingDetail?.logo?.length > 0 ? (
            <Link to="">
              <img
                src={config.baseURL + settingDetail?.logo}
                alt=""
                className={`${headerStyle.logo}`}
                style={{ height: logoHeight, width: logoWidth }}
              />
            </Link>
          ) : null}
          <div
            className={`${headerStyle.navbarItem} ${headerStyle.link} ${headerStyle.navbarFont}`}
            style={{ cursor: "pointer" }}
          >
            <Link
              to="/events"
              className={`${headerStyle.navbarItem} ${headerStyle.link} ${
                headerStyle.navbarFont
              }
              ${activeLink == "/events" && headerStyle.active}`}
            >
              Events
            </Link>
          </div>
          <div
            className={`${headerStyle.navbarItem} ${headerStyle.link} ${headerStyle.navbarFont}`}
            style={{ cursor: "pointer" }}
          >
            <Link
              to="/gallery"
              className={`${headerStyle.navbarItem} ${headerStyle.link} ${
                headerStyle.navbarFont
              }
              ${activeLink == "/gallery" && headerStyle.active}`}
            >
              Gallery
            </Link>
          </div>
          <div
            className={`${headerStyle.navbarItem} ${headerStyle.link} ${headerStyle.navbarFont}`}
            style={{ cursor: "pointer" }}
          >
            <Link
              to="/news"
              className={`${headerStyle.navbarItem} ${headerStyle.link} ${
                headerStyle.navbarFont
              }
              ${activeLink == "/news" && headerStyle.active}`}
            >
              News
            </Link>
          </div>
          <div
            className={`${headerStyle.navbarItem} ${headerStyle.link} ${headerStyle.navbarFont}`}
            style={{ cursor: "pointer" }}
          >
            <Link
              to="/contact"
              className={`${headerStyle.navbarItem} ${headerStyle.link} ${
                headerStyle.navbarFont
              } ${activeLink == "/contact" && headerStyle.active}`}
            >
              Contact Us
            </Link>
          </div>
          {settingDetail.brochure &&
            settingDetail.brochure?.trim()?.length > 0 && (
              <div className={`${headerStyle.downloadBrochure}`}>
                <Link
                  className={`${headerStyle.downloadBrochureButton}`}
                  to={`${config.baseURL}${settingDetail?.brochure}`}
                  target="_blank"
                >
                  <div className={`${headerStyle.downloadBroucherText}`}>
                    Download Brochure
                  </div>
                  <MdDownload
                    className={`${headerStyle.downloadBroucherIcon}`}
                    style={{ fontSize: "25px" }}
                  />
                </Link>
              </div>
            )}
        </div> */}
        <ul className={`${headerStyle.mainHeaderNavigations}`}>
          <Link
            className={`${headerStyle.navigationLink} ${headerStyle.homeNavigationMenu}`}
            to="/"
          >
            <li>Home</li>
          </Link>
          <li>
            <div className={`${headerStyle.aboutNavigationContainer}`}>
              About
              <MdArrowDropDown
                style={{ height: 20, width: 20, marginLeft: 3 }}
              />
            </div>
            <div className={`${headerStyle.dropDownOptions1}`}>
              <ul className={`${headerStyle.aboutNavigationSubContainer}`}>
                <li>
                  <div
                    className={`${headerStyle.aboutCollegeNavigationContainer}`}
                  >
                    About College
                    <MdArrowDropDown
                      style={{ height: 20, width: 20, marginLeft: 3 }}
                    />
                  </div>
                  <div className={`${headerStyle.dropDownSubOptions1}`}>
                    <ul className={`${headerStyle.dropDownSubOptions1List}`}>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/about_college/vision"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Vision
                        </li>
                      </Link>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/about_college/mission"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Mission
                        </li>
                      </Link>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/about_college/objectives"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Objectives
                        </li>
                      </Link>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/about_college/core_values"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Core Values
                        </li>
                      </Link>
                    </ul>
                  </div>
                </li>
                <li>
                  <div
                    className={`${headerStyle.facilitiesNavigationContainer}`}
                  >
                    Facilities
                    <MdArrowDropDown
                      style={{ height: 20, width: 20, marginLeft: 3 }}
                    />
                  </div>
                  <div className={`${headerStyle.dropDownSubOptions1}`}>
                    <ul className={`${headerStyle.dropDownSubOptions1List}`}>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/facilities/the_campus"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          The Campus
                        </li>
                      </Link>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/facilities/seminar_hall"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Seminar Hall
                        </li>
                      </Link>
                      {/* <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/facilities/canteen"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Canteen/Cafe
                        </li>
                      </Link> */}
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/facilities/sports"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Sports
                        </li>
                      </Link>
                    </ul>
                  </div>
                </li>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/principal_desk"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Principal's Desk
                  </li>
                </Link>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/management"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Management
                  </li>
                </Link>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/admin_staff"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Administrative Staff
                  </li>
                </Link>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/other_staff"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Other Staff Members
                  </li>
                </Link>
              </ul>
            </div>
          </li>
          <li>
            <div className={`${headerStyle.academicsNavigationContainer}`}>
              Academics
              <MdArrowDropDown
                style={{ height: 20, width: 20, marginLeft: 3 }}
              />
            </div>
            <div className={`${headerStyle.dropDownOptions1}`}>
              <ul>
                <li>
                  <div className={`${headerStyle.facultyNavigationContainer}`}>
                    Faculty (Department wise)
                    <MdArrowDropDown
                      style={{ height: 20, width: 20, marginLeft: 3 }}
                    />
                  </div>
                  <div className={`${headerStyle.dropDownSubOptions1}`}>
                    <ul className={`${headerStyle.dropDownSubOptions1List}`}>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/faculty/commerce"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Commerce
                        </li>
                      </Link>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/faculty/computers"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Computers
                        </li>
                      </Link>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/faculty/communication"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Communication
                        </li>
                      </Link>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/faculty/education"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Education
                        </li>
                      </Link>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/faculty/management"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Management
                        </li>
                      </Link>
                    </ul>
                  </div>
                </li>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/courses_offered"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Courses Offered
                  </li>
                </Link>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/admission_process"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Admission Process
                  </li>
                </Link>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/rules_regulations"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Rules & Regulations
                  </li>
                </Link>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/admission_enquiry_form"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Admission Enquiry Form
                  </li>
                </Link>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/academic_calendars"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Academic Calendars (University)
                  </li>
                </Link>
              </ul>
            </div>
          </li>
          {/* Added by - Ashlekh on 15-04-2025
          Reason - To add options for Library/Resource Center */}
          <li>
            <div
              className={`${headerStyle.libraryResourceNavigationContainer}`}
            >
              Library/Resource Center
              <MdArrowDropDown
                style={{ height: 20, width: 20, marginLeft: 3 }}
              />
            </div>
            <div className={`${headerStyle.dropDownOptions1}`}>
              <ul>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/art_and_craft"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Art and Craft
                  </li>
                </Link>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/curriculum_development"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Curriculum Development
                  </li>
                </Link>
                <Link className={`${headerStyle.navigationLink}`} to="/music">
                  <li className={`${headerStyle.subNavigationMenu}`}>Music</li>
                </Link>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/sport_club"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Sport Club
                  </li>
                </Link>
              </ul>
            </div>
          </li>
          {/* End of code - Ashlekh on 15-04-2025
          Reason - To add Library/Resource Center */}
          <li>
            <div className={`${headerStyle.recuritmentNavigationContainer}`}>
              Recruitment
              <MdArrowDropDown
                style={{ height: 20, width: 20, marginLeft: 3 }}
              />
            </div>
            <div className={`${headerStyle.dropDownOptions1}`}>
              <ul>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/walk_in_advertisements"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Walk-in Advertisements
                  </li>
                </Link>
                {/* <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/under_sec_28"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Under Sec-28
                  </li>
                </Link> */}
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/under_sec_6"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Under Sec-6
                  </li>
                </Link>
                {/* <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/campus_placement"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Campus Placement
                  </li>
                </Link> */}
              </ul>
            </div>
          </li>
          {/* Added by - Ashlekh on 03-04-2025
          Reason - To add options for Library */}
          <li>
            <div className={`${headerStyle.recuritmentNavigationContainer}`}>
              Library
              <MdArrowDropDown
                style={{ height: 20, width: 20, marginLeft: 3 }}
              />
            </div>
            <div className={`${headerStyle.dropDownOptions1}`}>
              <ul>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  // to="/book_catalog"
                  to={`${config.baseURL}${settingDetail?.library_file}`}
                    target="_blank"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Book Catalog
                  </li>
                </Link>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/library_events"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Library Events
                  </li>
                </Link>
              </ul>
            </div>
          </li>
          {/* End of code - Ashlekh on 03-04-2025
          Reason - To add options for Library */}
          <li>
            <div className={`${headerStyle.iqacNavigationContainer}`}>
              IQAC
              <MdArrowDropDown
                style={{ height: 20, width: 20, marginLeft: 3 }}
              />
            </div>
            <div className={`${headerStyle.dropDownOptions1}`}>
              <ul>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/strategies"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Strategies
                  </li>
                </Link>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/composition"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Composition of IQAC
                  </li>
                </Link>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/minutes-of-meetings"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Minutes of Meetings
                  </li>
                </Link>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/action-taken-reports"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Action Taken Reports
                  </li>
                </Link>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/ssr-and-iqac"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    SSR & IQAC
                  </li>
                </Link>
              </ul>
            </div>
          </li>
          <li>
            <div className={`${headerStyle.eventsNavigationContainer}`}>
              Events/Actvt.
              <MdArrowDropDown
                style={{ height: 20, width: 20, marginLeft: 3 }}
              />
            </div>
            <div className={`${headerStyle.dropDownOptions1}`}>
              <ul>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/events/independence_day_republic_day"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Independence Day & Republic Day
                  </li>
                </Link>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/events/welcome-farewell"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Welcome & Farewell
                  </li>
                </Link>
                {/* <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/events/jazz-days"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Jazz Days
                  </li>
                </Link> */}
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/events/sports-activities"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Sports Activities
                  </li>
                </Link>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/events/annual-day"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Annual Day
                  </li>
                </Link>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/events/trip-picnic"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Trip & Picnic
                  </li>
                </Link>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/events/seminar-workshop"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Seminar & Workshop
                  </li>
                </Link>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/events/extension-activities"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Extension Activities
                  </li>
                </Link>
                {/* <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/campus_placement"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Campus Placement
                  </li>
                </Link> */}
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/events/miscellaneous"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Miscellaneous
                  </li>
                </Link>
              </ul>
            </div>
          </li>
          {/* <li>
            <div className={`${headerStyle.ncteNavigationContainer}`}>
              NCTE
              <MdArrowDropDown
                style={{ height: 20, width: 20, marginLeft: 3 }}
              />
            </div>
            <div className={`${headerStyle.dropDownOptions1}`}>
              <ul>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/ncte/portal"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    NCTE Portal
                  </li>
                </Link>
              </ul>
            </div>
          </li> */}
          <Link className={`${headerStyle.navigationLink}`} to="/ncte/portal">
            <li className={`${headerStyle.subNavigationMenu}`}>NCTE Portal</li>
          </Link>
          <li>
            <div className={`${headerStyle.galleryNavigationContainer}`}>
              Gallery
              <MdArrowDropDown
                style={{ height: 20, width: 20, marginLeft: 3 }}
              />
            </div>
            <div className={`${headerStyle.dropDownOptions1}`}>
              <ul>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/student_gallery"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Student Gallery
                  </li>
                </Link>
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/management_gallery"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Management Gallery
                  </li>
                </Link>
              </ul>
            </div>
          </li>
          {/* <Link
            className={`${headerStyle.navigationLink} ${headerStyle.homeNavigationMenu}`}
            to="/gallery"
          >
            <li>Gallery</li>
          </Link> */}
          <li>
            <div className={`${headerStyle.otherNavigationContainer}`}>
              Others
              <MdArrowDropDown
                style={{ height: 20, width: 20, marginLeft: 3 }}
              />
            </div>
            <div className={`${headerStyle.dropDownOptions1}`}>
              <ul>
                <li>
                  <div className={`${headerStyle.cellsNavigationContainer}`}>
                    Cells
                    <MdArrowDropDown
                      style={{ height: 20, width: 20, marginLeft: 3 }}
                    />
                  </div>
                  <div className={`${headerStyle.dropDownSubOptions1}`}>
                    <ul className={`${headerStyle.dropDownSubOptions1List}`}>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/cells/gravience"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Gravience
                        </li>
                      </Link>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/cells/women-cell"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Women Cell
                        </li>
                      </Link>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/alumni/association"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Alumni Association
                        </li>
                      </Link>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/cells/scholarship"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Scholarship
                        </li>
                      </Link>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/cells/anti-ragging"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Anti Ragging
                        </li>
                      </Link>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/student-union"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Student Union
                        </li>
                      </Link>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/cells/nss"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          NSS
                        </li>
                      </Link>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/cells/placement"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Placement
                        </li>
                      </Link>
                      {/* <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/cells/science-club"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Science Club
                        </li>
                      </Link>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/cells/community-service-lab"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Community Service Lab
                        </li>
                      </Link>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/cells/cultural-communities"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Cultural Communities
                        </li>
                      </Link>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/cells/discipline"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Discipline
                        </li>
                      </Link>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/cells/eco-club"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Eco Club
                        </li>
                      </Link>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/cells/feedback-cell"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Feedback Cell
                        </li>
                      </Link>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/cells/ugc"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          UGC Cell
                        </li>
                      </Link>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/cells/composition"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Composition of Cells
                        </li>
                      </Link> */}
                    </ul>
                  </div>
                </li>
                <li>
                  <div className={`${headerStyle.alumniNavigationContainer}`}>
                    Alumni
                    <MdArrowDropDown
                      style={{ height: 20, width: 20, marginLeft: 3 }}
                    />
                  </div>
                  <div className={`${headerStyle.dropDownSubOptions1}`}>
                    <ul className={`${headerStyle.dropDownSubOptions1List}`}>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/alumni/association"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Alumni Association
                        </li>
                      </Link>
                      <Link
                        className={`${headerStyle.navigationLink}`}
                        to="/alumni/registration"
                      >
                        <li className={`${headerStyle.subNavigationMenu}`}>
                          Alumni Registration
                        </li>
                      </Link>
                    </ul>
                  </div>
                </li>
                {/* <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/student-union"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Student Union
                  </li>
                </Link> */}
                <Link
                  className={`${headerStyle.navigationLink}`}
                  to="/important-links"
                >
                  <li className={`${headerStyle.subNavigationMenu}`}>
                    Important Links
                  </li>
                </Link>
              </ul>
            </div>
          </li>
          <Link className={`${headerStyle.navigationLink}`} to="/contact-us">
            <li className={`${headerStyle.subNavigationMenu}`}>Contact Us</li>
          </Link>
        </ul>
      </div>
    </div>
  );
};

export default Header;
