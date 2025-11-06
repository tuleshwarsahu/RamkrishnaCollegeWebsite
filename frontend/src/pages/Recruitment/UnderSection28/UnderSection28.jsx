/**
 * Created by - Ashlekh on 26-03-2025
 * Reason - To create Under Section 28 page
 */

import { useEffect, useState, useContext } from "react";
import style from "./UnderSection28.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../context/Context";
import { getUnderSection28DetailsAPI } from "../../../Api/services";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";

const UnderSection28 = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [underSection28Content, setUnderSection28Content] = useState({});
  // Added by - Ashlekh on 26-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Under Section 28", path: "/under_sec_28" },
    ]);
    window.scrollTo(0, 0);
    underSection28Details();
  }, []);
  // End of code - Ashlekh on 26-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 26-03-2025
  // Reason - To get details from backend
  const underSection28Details = async () => {
    try {
      const response = await getUnderSection28DetailsAPI();
      setUnderSection28Content(response?.under_section_28_details);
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
          {underSection28Content?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + underSection28Content?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {underSection28Content?.description ||
          underSection28Content?.description?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Under Section 28</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {underSection28Content?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(underSection28Content?.description)}{" "}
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
export default UnderSection28;
