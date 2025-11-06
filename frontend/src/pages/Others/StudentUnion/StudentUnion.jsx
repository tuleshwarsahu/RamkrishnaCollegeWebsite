/**
 * Created by - Ashlekh on 31-03-2025
 * Reason - To create Student Union page
 */

import { useEffect, useState, useContext } from "react";
import style from "./StudentUnion.module.css";
import parse from "html-react-parser";
import { Link } from "react-router-dom";
import { GlobalContext } from "../../../context/Context";
import { getStudentUnionDetailsAPI } from "../../../Api/services";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";

const StudentUnion = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [pageContent, setPageContent] = useState({});
  const [studentUnionTable, setStudentUnionTable] = useState([]);
  // Added by - Ashlekh on 31-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Student Union", path: "/student-union" },
    ]);
    window.scrollTo(0, 0);
    getStudentUnionDetails();
  }, []);
  // End of code - Ashlekh on 31-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 31-03-2025
  // Reason - To get details from backend
  const getStudentUnionDetails = async () => {
    try {
      const response = await getStudentUnionDetailsAPI();
      setPageContent(response?.student_union);
      setStudentUnionTable(response?.student_union_details);
    } catch (error) {
      console.error("Error fetching details:", error);
    } finally {
      setShowContent(true);
    }
  };
  // End of code - Ashlekh on 31-03-2025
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
          {pageContent?.description ||
          pageContent?.description?.length ||
          studentUnionTable?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Student Union</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {pageContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(pageContent?.description)}{" "}
            </div>
          ) : null}
          {studentUnionTable?.length > 0 && (
            <div>
              {pageContent?.description && (
                <div className={`${style.studentUnionLinkTitle}`}>
                  Year wise Student Union Details
                </div>
              )}
              <div className={`${style.studentUnionTable}`}>
                <table className={`${style.tableHeading}`}>
                  <thead>
                    <tr>
                      <th className={style.tableHeader}>Year</th>
                      <th className={style.tableHeader}>Link</th>
                    </tr>
                  </thead>
                  <tbody>
                    {studentUnionTable?.map((item, index) => (
                      <tr key={index}>
                        <td className={style.tableCell}>{item.year}</td>
                        <td className={style.tableCell}>
                          <Link
                            to={`${config.baseURL}${item?.file}`}
                            className={style.link}
                            target="_blank"
                          >
                            View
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
export default StudentUnion;
