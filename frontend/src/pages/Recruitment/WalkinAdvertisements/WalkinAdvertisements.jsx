/**
 * Created by - Ashlekh on 25-03-2025
 * Reason - To create Vision page
 */

import { useEffect, useState, useContext } from "react";
import style from "./WalkinAdvertisements.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../context/Context";
import { getWalkinAdvertisementDetailsAPI } from "../../../Api/services";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";

const WalkinAdvertisements = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [walkinAdvertisementsContent, setWalkinAdvertisementsContent] = useState({});
  // Added by - Ashlekh on 25-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Walk-in Advertisement", path: "/walk_in_Advertisements" },
    ]);
    window.scrollTo(0, 0);
    walkinAdvertisementsDetails();
  }, []);
  // End of code - Ashlekh on 25-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 25-03-2025
  // Reason - To get details from backend
  const walkinAdvertisementsDetails = async () => {
    try {
      const response = await getWalkinAdvertisementDetailsAPI();
      setWalkinAdvertisementsContent(response?.walkin_advertisement_details);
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
          {walkinAdvertisementsContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + walkinAdvertisementsContent?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {walkinAdvertisementsContent?.description ||
          walkinAdvertisementsContent?.description?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Walk-in Advertisements</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {walkinAdvertisementsContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(walkinAdvertisementsContent?.description)}{" "}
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
export default WalkinAdvertisements;
