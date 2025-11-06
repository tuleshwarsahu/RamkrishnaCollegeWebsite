/**
 * Created by - Ashlekh on 29-03-2025
 * Reason - To create Academic Calendar page
 */

import { useEffect, useState, useContext } from "react";
import style from "./AcademicCalendar.module.css";
import parse from "html-react-parser";
import { getAcademicCalendarDetailsAPI } from "../../../Api/services";
import config from "../../../Api/config";
import { GlobalContext } from "../../../context/Context";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";
import { Link } from "react-router-dom";

const AcademicCalendar = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [pageContent, setPageContent] = useState({});
  const [academicCalendars, setAcademicCalendars] = useState([]);
  // Added by - Ashlekh on 29-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Academic Calendars", path: "/academic_calendars" },
    ]);
    window.scrollTo(0, 0);
    getAcademicCalendarDetails();
  }, []);
  // End of code - Ashlekh on 29-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 29-03-2025
  // Reason - To get details from backend
  const getAcademicCalendarDetails = async () => {
    try {
      const response = await getAcademicCalendarDetailsAPI();
      setPageContent(response?.academic_calendar_details);
      setAcademicCalendars(response?.academic_session_details);
    } catch (error) {
      console.error("Error fetching details:", error);
    } finally {
      setShowContent(true);
    }
  };
  // End of code - Ashlekh on 29-03-2025
  // Reason - To get details from backend
  return (
    <div>
      {showContent ? (
        <div className={`${style.mainContainer}`}>
          {pageContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + pageContent?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {pageContent?.description || pageContent?.description?.length > 0 || academicCalendars?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Academic Calendars</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {pageContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(pageContent?.description)}{" "}
            </div>
          ) : null}
          {academicCalendars?.length > 0 && (
            <div>
              {pageContent?.description && (
                <div className={`${style.academicCalendarTitle}`}>
                  Academic Calendars (University)
                </div>
              )}
              <div className={`${style.academicCalendarTable}`}>
                <table className={`${style.tableHeading}`}>
                  <thead>
                    <tr>
                      <th className={style.tableHeader}>Session</th>
                      <th className={style.tableHeader}>Link</th>
                    </tr>
                  </thead>
                  <tbody>
                    {academicCalendars?.map((item, index) => (
                      <tr key={index}>
                        <td className={style.tableCell}>{item.session}</td>
                        <td className={style.tableCell}>
                          <Link
                            to={`${config.baseURL}${item?.academic_calendar}`}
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
        </div>
      ) : (
        <div className={style.loaderContent}>
          <img style={{ height: "30vh" }} src="/adyant_loader.gif" />
        </div>
      )}
    </div>
  );
};
export default AcademicCalendar;
