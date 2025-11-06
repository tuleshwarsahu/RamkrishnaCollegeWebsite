/**
 * Created by - Ashlekh on 26-03-2025
 * Reason - To create Under Section 28 page
 */

import { useEffect, useState, useContext } from "react";
import style from "./CampusPlacement.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../context/Context";
import { getCampusPlacementDetailsAPI } from "../../../Api/services";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";

const CampusPlacement = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [campusPlacementContent, setCampusPlacementContent] = useState({});
  // Added by - Ashlekh on 26-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Campus Placement", path: "/campus_placement" },
    ]);
    window.scrollTo(0, 0);
    campusPlacementDetails();
  }, []);
  // End of code - Ashlekh on 26-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 26-03-2025
  // Reason - To get details from backend
  const campusPlacementDetails = async () => {
    try {
      const response = await getCampusPlacementDetailsAPI();
      setCampusPlacementContent(response?.campus_placement_details);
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
          {campusPlacementContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + campusPlacementContent?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {campusPlacementContent?.description ||
          campusPlacementContent?.description?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Campus Placement</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {campusPlacementContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(campusPlacementContent?.description)}{" "}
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
export default CampusPlacement;
