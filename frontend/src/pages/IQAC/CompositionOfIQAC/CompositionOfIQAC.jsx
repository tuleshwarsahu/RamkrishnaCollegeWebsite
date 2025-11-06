/**
 * Created by - Ashlekh on 26-03-2025
 * Reason - To create Strategies page
 */

import { useEffect, useState, useContext } from "react";
import style from "./CompositionOfIQAC.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../context/Context";
import { getCompositionOfIQACDetailsAPI } from "../../../Api/services";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";

const CompositionOfIQAC = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [compositionOfIQACContent, setCompositionOfIQACContent] = useState({});
  // Added by - Ashlekh on 26-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Composition Of IQAC", path: "/composition" },
    ]);
    window.scrollTo(0, 0);
    compositionOfIQACDetails();
  }, []);
  // End of code - Ashlekh on 26-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 26-03-2025
  // Reason - To get details from backend
  const compositionOfIQACDetails = async () => {
    try {
      const response = await getCompositionOfIQACDetailsAPI();
      setCompositionOfIQACContent(response?.composition_of_iqac_details);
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
          {compositionOfIQACContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + compositionOfIQACContent?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {compositionOfIQACContent?.description ||
          compositionOfIQACContent?.description?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Composition Of IQAC</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {compositionOfIQACContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(compositionOfIQACContent?.description)}{" "}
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
export default CompositionOfIQAC;
