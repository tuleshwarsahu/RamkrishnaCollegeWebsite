/**
 * Created by - tuleshwar on 16-04-2025
 * Reason - To create   Sport Club  page
 */

import { useEffect, useState, useContext } from "react";
import style from "./SportClub.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../context/Context";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";
import { getSportsClubDetailsAPI } from "../../../Api/services";

const SportsClub = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [pageContent, setPageContent] = useState({});
  // Added by - tuleshwar on 16-04-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Sport Club ", path: "/sport_club" },
    ]);
    window.scrollTo(0, 0);
    getSportsClubDetails();
  }, []);
  // End of code - tuleshwar on 16-04-2025
  // Reason - This useEffect will executes when page loads

  // Added by - tuleshwar on 16-04-2025
  // Reason - To get details from backend
  const getSportsClubDetails = async () => {
    try {
      const response = await getSportsClubDetailsAPI();
      setPageContent(response?.sport_club_detail);
    } catch (error) {
      console.error("Error fetching details:", error);
    } finally {
      setShowContent(true);
    }
  };
  // End of code - tuleshwar on 16-04-2025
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
            <div className={`${style.pageTitle}`}>Sports Club</div>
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
export default SportsClub;
