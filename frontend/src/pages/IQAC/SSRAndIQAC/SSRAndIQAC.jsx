/**
 * Created by - Ashlekh on 26-03-2025
 * Reason - To create SSRANDIQAC page
 */

import { useEffect, useState, useContext } from "react";
import style from "./SSRAndIQAC.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../context/Context";
import { getSSRAndIQACDetailsAPI } from "../../../Api/services";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";
import { Link } from "react-router-dom";

const SSRAndIQAC = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [ssrAndIQACContent, setSSRAndIQACContent] = useState({});
  // Added by - Ashlekh on 11-04-2025
  // Reason - To store SSRAndIQAC document details
  const [documentDetails, setDocumentDetails] = useState([]);
  // End of code - Ashlekh on 11-04-2025
  // Reason - To store SSRAndIQAC document details
  // Added by - Ashlekh on 26-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "SSR And IQAC", path: "/ssr-and-iqac" },
    ]);
    window.scrollTo(0, 0);
    ssrAndIQACDetails();
  }, []);
  // End of code - Ashlekh on 26-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 26-03-2025
  // Reason - To get details from backend
  const ssrAndIQACDetails = async () => {
    try {
      const response = await getSSRAndIQACDetailsAPI();
      setSSRAndIQACContent(response?.ssr_and_iqac_details);
      setDocumentDetails(response?.ssr_and_iqac_document_details);
    } catch (error) {
      console.error("Error fetching details:", error);
    } finally {
      setShowContent(true);
    }
  };
  // End of code - Ashlekh on 26-03-2025
  // Reason - To get details from backend
  return (
    <div>
      {showContent ? (
        <div className={`${style.mainContainer}`}>
          {ssrAndIQACContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + ssrAndIQACContent?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {ssrAndIQACContent?.description ||
          ssrAndIQACContent?.description?.length > 0 ||
          documentDetails?.length > 0 ? (
            <div className={`${style.pageTitle}`}>SSR And IQAC</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {ssrAndIQACContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(ssrAndIQACContent?.description)}{" "}
            </div>
          ) : null}
          {/* Added by - Ashlekh on 11-04-2025
          Reason - To show details in table */}
          {documentDetails?.length > 0 && (
            <div>
              {ssrAndIQACContent?.description && (
                <div className={`${style.documentDetailsTableTitle}`}>
                  Documents
                </div>
              )}
              <div className={`${style.documentDetails}`}>
                <table className={`${style.tableHeading}`}>
                  <thead>
                    <tr>
                      <th className={style.tableHeader}>Title</th>
                      <th className={style.tableHeader}>File</th>
                    </tr>
                  </thead>
                  <tbody>
                    {documentDetails?.map((item, index) => (
                      <tr key={index}>
                        <td className={style.tableCell}>{item?.title}</td>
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
          {/* End of code - Ashlekh on 11-04-2025
          Reason - To show details in table */}
        </div>
      ) : (
        <div className={style.loaderContent}>
          <img style={{ height: "30vh" }} src="/adyant_loader.gif" />
        </div>
      )}
    </div>
  );
};
export default SSRAndIQAC;
