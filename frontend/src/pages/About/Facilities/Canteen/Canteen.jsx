/**
 * Created by - Ashlekh on 15-03-2025
 * Reason - To create Canteen page
 */

import { useEffect, useState, useContext } from "react";
import style from "./Canteen.module.css";
import parse from "html-react-parser";
import { getCanteenDetailsAPI } from "../../../../Api/services";
import NavigationPath from "../../../../components/NavigationPath/NavigationPath";
import { GlobalContext } from "../../../../context/Context";
import config from "../../../../Api/config";

const Canteen = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [canteenContent, setCanteenContent] = useState({});
  // Added by - Ashlekh on 15-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Canteen", path: "/facilites/canteen" },
    ]);
    window.scrollTo(0, 0);
    canteenDetails();
  }, []);
  // End of code - Ashlekh on 15-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 15-03-2025
  // Reason - To get details from backend
  const canteenDetails = async () => {
    try {
      const response = await getCanteenDetailsAPI();
      setCanteenContent(response?.canteen_details);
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
          {canteenContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + canteenContent?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {canteenContent?.description ||
          canteenContent?.description?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Canteen</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {canteenContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(canteenContent?.description)}{" "}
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
export default Canteen;
