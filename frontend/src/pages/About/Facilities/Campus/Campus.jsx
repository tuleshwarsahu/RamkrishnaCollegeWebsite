/**
 * Created by - Ashlekh on 15-03-2025
 * Reason - To create Campus page
 */

import { useEffect, useState, useContext } from "react";
import style from "./Campus.module.css";
import parse from "html-react-parser";
import { getCampusDetailsAPI } from "../../../../Api/services";
import NavigationPath from "../../../../components/NavigationPath/NavigationPath";
import { GlobalContext } from "../../../../context/Context";
import config from "../../../../Api/config";

const Campus = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [campusContent, setCampusContent] = useState({});
  // Added by - Ashlekh on 15-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Campus", path: "/facilites/the_campus" },
    ]);
    window.scrollTo(0, 0);
    campusDetails();
  }, []);
  // End of code - Ashlekh on 15-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 15-03-2025
  // Reason - To get details from backend
  const campusDetails = async () => {
    try {
      const response = await getCampusDetailsAPI();
      setCampusContent(response?.campus_details);
    } catch (error) {
      console.error("Error fetching about us details:", error);
    } finally {
      setShowContent(true);
    }
  };
  // End of code - Ashlekh on 15-03-2025
  // Reason - To get details from backend
  return (
    <div>
      {showContent ? (
        <div className={`${style.mainContainer}`}>
          {campusContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + campusContent?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {campusContent?.description ||
          campusContent?.description?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Campus</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {campusContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(campusContent?.description)}{" "}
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
export default Campus;
