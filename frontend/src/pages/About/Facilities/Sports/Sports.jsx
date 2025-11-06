/**
 * Created by - Ashlekh on 15-03-2025
 * Reason - To create Sports page
 */

import { useEffect, useState, useContext } from "react";
import style from "./Sports.module.css";
import parse from "html-react-parser";
import { getSportDetailsAPI } from "../../../../Api/services";
import config from "../../../../Api/config";
import NavigationPath from "../../../../components/NavigationPath/NavigationPath";
import { GlobalContext } from "../../../../context/Context";

const Sports = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [sportsContent, setSportsContent] = useState({});
  // Added by - Ashlekh on 15-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Sports", path: "/facilites/sports" },
    ]);
    window.scrollTo(0, 0);
    sportsDetail();
  }, []);
  // End of code - Ashlekh on 15-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 15-03-2025
  // Reason - To get details from backend
  const sportsDetail = async () => {
    try {
      const response = await getSportDetailsAPI();
      setSportsContent(response?.sport_details);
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
          {sportsContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + sportsContent?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {sportsContent?.description ||
          sportsContent?.description?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Sports</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {sportsContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(sportsContent?.description)}{" "}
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
export default Sports;
