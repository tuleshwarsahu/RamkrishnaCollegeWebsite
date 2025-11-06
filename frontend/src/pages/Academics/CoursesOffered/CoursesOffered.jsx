/**
 * Created by - Ashlekh on 25-03-2025
 * Reason - To create Courses Offered page
 */
import { useEffect, useState, useContext } from "react";
import style from "./CoursesOffered.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../context/Context";
import { getCoursesOfferedDetailsAPI } from "../../../Api/services";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";
import { Link } from "react-router-dom";

const CoursesOffered = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [coursesOfferedContent, setCoursesOfferedContent] = useState({});
  // Added by - Ashlekh on 29-03-2025
  // Reason - This useState is used for displaying course details
  const [courseDetails, setCourseDetails] = useState([]);
  // End of code - Ashlekh on 29-03-2025
  // Reason - This useState is used for displaying course details
  // Added by - Ashlekh on 25-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Courses Offered", path: "/courses_offered" },
    ]);
    window.scrollTo(0, 0);
    coursesOfferedDetails();
  }, []);
  // End of code - Ashlekh on 25-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 25-03-2025
  // Reason - To get details from backend
  const coursesOfferedDetails = async () => {
    try {
      const response = await getCoursesOfferedDetailsAPI();
      setCoursesOfferedContent(response?.courses_offered_details);
      setCourseDetails(response?.course);
    } catch (error) {
      console.error("Error fetching details:", error);
    } finally {
      setShowContent(true);
    }
  };
  // End of code - Ashlekh on 25-03-2025
  // Reason - To get details from backend
  return (
    <div>
      {showContent ? (
        <div className={`${style.mainContainer}`}>
          {coursesOfferedContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + coursesOfferedContent?.image}
                alt=""
              />
            </div>
          ) : null}
          <NavigationPath navigationPathArray={navigationPath} />
          {coursesOfferedContent?.description ||
          coursesOfferedContent?.description?.length > 0 ||
          // Added by - Ashlekh on 18-04-2025
          // Reason - To check condition using course details
          courseDetails?.length > 0 ? (
            // End of code - Ashlekh on 18-04-2025
            // Reason - To check condition using course details
            <div className={`${style.pageTitle}`}>Courses Offered</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {coursesOfferedContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(coursesOfferedContent?.description)}{" "}
            </div>
          ) : null}
          {/* Added by - Ashlekh on 29-03-2025
          Reason - To display different courses in tabular form */}
          {courseDetails?.length > 0 && (
            <div>
              {coursesOfferedContent?.description && (
                <div className={`${style.courseTitle}`}>Courses Offered</div>
              )}
              <div className={`${style.coursesTable}`}>
                <table className={`${style.tableHeading}`}>
                  <thead>
                    <tr>
                      <th
                        className={`${style.tableHeader} ${style.courseHeading}`}
                      >
                        Course
                      </th>
                      <th
                        className={`${style.tableHeader} ${style.degreeHeading}`}
                      >
                        Degree
                      </th>
                      <th
                        className={`${style.tableHeader} ${style.yearHeading}`}
                      >
                        Year
                      </th>
                      <th
                        className={`${style.tableHeader} ${style.seatsAllocatedHeading}`}
                      >
                        Seats Alloted
                      </th>
                      <th
                        className={`${style.tableHeader} ${style.downloadHeading}`}
                      >
                        Download
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {courseDetails?.map((item, index) => (
                      <tr key={index}>
                        <td
                          className={`${style.tableCell} ${style.courseData}`}
                        >
                          {item.course}
                        </td>
                        <td
                          className={`${style.tableCell} ${style.degreeData}`}
                        >
                          {item.degree}
                        </td>
                        <td className={`${style.tableCell} ${style.yearData}`}>
                          {item.year}
                        </td>
                        <td
                          className={`${style.tableCell} ${style.seatsAllocatedData}`}
                        >
                          {item.seats_alloted}
                        </td>
                        <td className={style.tableCell}>
                          <Link
                            to={`${config.baseURL}${item?.curriculum}`}
                            className={style.link}
                            target="_blank"
                          >
                            View/Download
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {/* End of code - Ashlekh on 29-03-2025
          Reason - To display different courses in tabular form */}
        </div>
      ) : (
        <div className={style.loaderContent}>
          <img style={{ height: "30vh" }} src="/adyant_loader.gif" />
        </div>
      )}
    </div>
  );
};
export default CoursesOffered;
