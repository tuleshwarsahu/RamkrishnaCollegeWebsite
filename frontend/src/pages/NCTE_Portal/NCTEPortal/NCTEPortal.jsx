/**
 * Created by - Ashlekh on 25-03-2025
 * Reason - To create Vision page
 */

import { useEffect, useState, useContext } from "react";
import style from "./NCTEPortal.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../context/Context";
import { getNCTEPortalDetailsAPI } from "../../../Api/services";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";

const NCTEPortal = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [nctePortalContent, setNctePortalContent] = useState({});
  // Added by - Ashlekh on 25-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "NCTE Portal", path: "/ncte_portal" },
    ]);
    window.scrollTo(0, 0);
    nctePortalDetails();
  }, []);
  // End of code - Ashlekh on 25-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 25-03-2025
  // Reason - To get details from backend
  const nctePortalDetails = async () => {
    try {
      const response = await getNCTEPortalDetailsAPI();
      setNctePortalContent(response?.ncte_portal_details);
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
          {nctePortalContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + nctePortalContent?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {nctePortalContent?.description ||
          nctePortalContent?.description?.length > 0 ? (
            <div className={`${style.pageTitle}`}>NCTE Portal</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {nctePortalContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(nctePortalContent?.description)}{" "}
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
export default NCTEPortal;
