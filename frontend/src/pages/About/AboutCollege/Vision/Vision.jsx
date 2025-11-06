/**
 * Created by - Ashlekh on 15-03-2025
 * Reason - To create Vision page
 */

import { useEffect, useState, useContext } from "react";
import style from "./Vision.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../../context/Context";
import NavigationPath from "../../../../components/NavigationPath/NavigationPath";
import { getVisionDetailsAPI } from "../../../../Api/services";
import config from "../../../../Api/config";

const Vision = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [visionContent, setVisionContent] = useState({});
  // Added by - Ashlekh on 15-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Vision", path: "/about_college/vision" },
    ]);
    window.scrollTo(0, 0);
    visionDetails();
  }, []);
  // End of code - Ashlekh on 15-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 15-03-2025
  // Reason - To get details from backend
  const visionDetails = async () => {
    try {
      const response = await getVisionDetailsAPI();
      setVisionContent(response?.vision_details);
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
          {visionContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + visionContent?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {visionContent?.description ||
          visionContent?.description?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Vision</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {visionContent?.description ? (
            <div className={`${style.description}`}>
              {parse(visionContent?.description)}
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
export default Vision;
