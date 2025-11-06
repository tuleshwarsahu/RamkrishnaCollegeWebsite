/**
 * Created by - Ashlekh on 31-03-2025
 * Reason - To create Important Links page
 */

import { useEffect, useState, useContext } from "react";
import style from "./ImportantLinks.module.css";
import parse from "html-react-parser";
import { getImportantLinkDetailsAPI } from "../../../Api/services";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";
import { GlobalContext } from "../../../context/Context";
import { Link } from "react-router-dom";

const ImportantLinks = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [pageContent, setPageContent] = useState({});
  const [importantLinkTable, setImportantLinkTable] = useState([]);
  // Added by - Ashlekh on 31-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Important Links", path: "/important-links" },
    ]);
    window.scrollTo(0, 0);
    getImportantLinkDetails();
  }, []);
  // End of code - Ashlekh on 31-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 31-03-2025
  // Reason - To get details from backend
  const getImportantLinkDetails = async () => {
    try {
      const response = await getImportantLinkDetailsAPI();
      setPageContent(response?.important_link);
      setImportantLinkTable(response?.important_link_table);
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
          pageContent?.description?.length > 0 ||
          importantLinkTable?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Important Links</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {pageContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(pageContent?.description)}{" "}
            </div>
          ) : null}
          {importantLinkTable?.length > 0 && (
            <div>
              {pageContent?.description && (
                <div className={`${style.importantLinkTitle}`}>
                  Important Links
                </div>
              )}
              <div className={`${style.importantLinkTable}`}>
                <table className={`${style.tableHeading}`}>
                  <thead>
                    <tr>
                      <th className={style.tableHeader}>Title</th>
                      <th className={style.tableHeader}>URL</th>
                    </tr>
                  </thead>
                  <tbody>
                    {importantLinkTable?.map((item, index) => (
                      <tr key={index}>
                        <td className={style.tableCell}>{item.title}</td>
                        <td className={style.tableCell}>
                          <Link
                            to={`${item?.url}`}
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
export default ImportantLinks;
