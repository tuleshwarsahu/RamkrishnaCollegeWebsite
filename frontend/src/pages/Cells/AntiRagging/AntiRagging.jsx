/**
 * Created by - Ashlekh on 25-03-2025
 * Reason - To create Anti Ragging page
 */

import { useEffect, useState, useContext } from "react";
import style from "./AntiRagging.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../context/Context";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";
import { getAntiRaggingDetailsAPI } from "../../../Api/services";

const AntiRagging = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [pageContent, setPageContent] = useState({});
  // Added by - Ashlekh on 25-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Anti Ragging", path: "/cells/anti-ragging" },
    ]);
    window.scrollTo(0, 0);
    getAntiRaggingDetails();
  }, []);
  // End of code - Ashlekh on 25-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 25-03-2025
  // Reason - To get details from backend
  const getAntiRaggingDetails = async () => {
    try {
      const response = await getAntiRaggingDetailsAPI();
      setPageContent(response?.anti_ragging_details);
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
          pageContent?.description?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Anti Ragging</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {pageContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(pageContent?.description)}{" "}
            </div>
          ) : null}
        </div>
      ) : (
        <div className={style.loaderContent}>
          <img style={{ height: "30vh" }} src="/adyant_loader.gif" />
        </div>
      )}
    </div>
  );
};
export default AntiRagging;
