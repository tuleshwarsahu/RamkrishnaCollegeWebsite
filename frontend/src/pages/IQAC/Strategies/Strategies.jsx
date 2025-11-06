/**
 * Created by - Ashlekh on 25-03-2025
 * Reason - To create Strategies page
 */

import { useEffect, useState, useContext } from "react";
import style from "./Strategies.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../context/Context";
import { getStrategiesDetailsAPI } from "../../../Api/services";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";

const Strategies = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [strategiesContent, setStrategiesContent] = useState({});
  // Added by - Ashlekh on 25-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Strategies", path: "/strategies" },
    ]);
    window.scrollTo(0, 0);
    strategiesDetails();
  }, []);
  // End of code - Ashlekh on 25-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 25-03-2025
  // Reason - To get details from backend
  const strategiesDetails = async () => {
    try {
      const response = await getStrategiesDetailsAPI();
      setStrategiesContent(response?.strategies_details);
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
          {strategiesContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + strategiesContent?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {strategiesContent?.description ||
          strategiesContent?.description?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Strategies</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {strategiesContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(strategiesContent?.description)}{" "}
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
export default Strategies;
