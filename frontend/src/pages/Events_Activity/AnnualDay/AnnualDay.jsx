/**
 * Created by - Ashlekh on 26-03-2025
 * Reason - To create Annual Day page
 */

import { useEffect, useState, useContext } from "react";
import style from "./AnnualDay.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../context/Context";
import { getAnnualDayDetailsAPI } from "../../../Api/services";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";

const AnnualDay = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [pageContent, setPageContent] = useState({});
  // Added by - Ashlekh on 26-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Annual Day", path: "/events/annual-day" },
    ]);
    window.scrollTo(0, 0);
    annualDayDetails();
  }, []);
  // End of code - Ashlekh on 26-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 26-03-2025
  // Reason - To get details from backend
  const annualDayDetails = async () => {
    try {
      const response = await getAnnualDayDetailsAPI();
      setPageContent(response?.annual_day_details);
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
            <div className={`${style.pageTitle}`}>Annual Day</div>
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
export default AnnualDay;
