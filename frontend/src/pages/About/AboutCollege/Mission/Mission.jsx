/**
 * Created by - Ashlekh on 15-03-2025
 * Reason - To create Mission page
 */

import { useEffect, useState, useContext } from "react";
import style from "./Mission.module.css";
import { getMissionDetailsAPI } from "../../../../Api/services";
import NavigationPath from "../../../../components/NavigationPath/NavigationPath";
import config from "../../../../Api/config";
import parse from "html-react-parser";
import { GlobalContext } from "../../../../context/Context";

const Mission = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [missionContent, setMissionContent] = useState({});
  // Added by - Ashlekh on 15-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Mission", path: "/about_college/mission" },
    ]);
    window.scrollTo(0, 0);
    missionDetails();
  }, []);
  // End of code - Ashlekh on 15-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 15-03-2025
  // Reason - To get details from backend
  const missionDetails = async () => {
    try {
      const response = await getMissionDetailsAPI();
      setMissionContent(response?.mission_details);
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
          {missionContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + missionContent?.image}
                alt=""
              />
            </div>
          ) : null}
          <NavigationPath navigationPathArray={navigationPath} />
          {missionContent?.description ||
          missionContent?.description?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Mission</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {missionContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(missionContent?.description)}{" "}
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
export default Mission;
