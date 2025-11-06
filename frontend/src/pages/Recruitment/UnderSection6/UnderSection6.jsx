/**
 * Created by - Ashlekh on 26-03-2025
 * Reason - To create Under Section 28 page
 */

import { useEffect, useState, useContext } from "react";
import style from "./UnderSection6.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../context/Context";
import { getUnderSection6DetailsAPI } from "../../../Api/services";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";

const UnderSection6 = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [underSection6Content, setUnderSection6Content] = useState({});
  // Added by - Ashlekh on 26-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Under Section 6", path: "/under_sec_6" },
    ]);
    window.scrollTo(0, 0);
    underSection6Details();
  }, []);
  // End of code - Ashlekh on 26-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 26-03-2025
  // Reason - To get details from backend
  const underSection6Details = async () => {
    try {
      const response = await getUnderSection6DetailsAPI();
      setUnderSection6Content(response?.under_section_6_details);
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
          {underSection6Content?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + underSection6Content?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {underSection6Content?.description ||
          underSection6Content?.description?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Under Section 6</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {underSection6Content?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(underSection6Content?.description)}{" "}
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
export default UnderSection6;
