/**
 * Created by - Ashlekh on 15-03-2025
 * Reason - To create Principal Desk page
 */

import { useEffect, useState, useContext } from "react";
import style from "./PrincipalDesk.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../context/Context";
import { getPrincipalDeskDetailsAPI } from "../../../Api/services";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";

const PrincipalDesk = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [principalDeskContent, setPrincipalDeskContent] = useState({});
  // Added by - Ashlekh on 15-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Principal Desk", path: "/principal_desk" },
    ]);
    window.scrollTo(0, 0);
    principalDeskDetails();
  }, []);
  // End of code - Ashlekh on 15-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 15-03-2025
  // Reason - To get details from backend
  const principalDeskDetails = async () => {
    try {
      const response = await getPrincipalDeskDetailsAPI();
      setPrincipalDeskContent(response?.principal_desk_details);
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
          {principalDeskContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + principalDeskContent?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {principalDeskContent?.description ||
          principalDeskContent?.description?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Principal's Desk</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {principalDeskContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(principalDeskContent?.description)}{" "}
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
export default PrincipalDesk;
