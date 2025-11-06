/**
 * Created by - Ashlekh on 15-03-2025
 * Reason - To create CoreValue page
 */
import { useEffect, useState, useContext } from "react";
import style from "./CoreValue.module.css";
import parse from "html-react-parser";
import NavigationPath from "../../../../components/NavigationPath/NavigationPath";
import config from "../../../../Api/config";
import { getCoreValueDetailsAPI } from "../../../../Api/services";
import { GlobalContext } from "../../../../context/Context";

const CoreValue = () => {
    const { navigationPath, setNavigationPath } = useContext(GlobalContext);
    const [showContent, setShowContent] = useState(false);
    const [coreValueContent, setCoreValueContent] = useState({});
    // Added by - Ashlekh on 15-03-2025
    // Reason - This useEffect will execute when page loads
    useEffect(() => {
      setNavigationPath([
        { name: "Home", path: "/" },
        { name: "Core Values", path: "/about_college/core_values" },
      ]);
      window.scrollTo(0, 0);
      coreValueDetails();
    }, []);
    // End of code - Ashlekh on 15-03-2025
    // Reason - This useEffect will executes when page loads
  
    // Added by - Ashlekh on 15-03-2025
    // Reason - To get details from backend
    const coreValueDetails = async () => {
      try {
        const response = await getCoreValueDetailsAPI();
        setCoreValueContent(response?.core_value_details);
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
            {coreValueContent?.image ? (
              <div className={`${style.bannerImage}`}>
                <img
                  className={`${style.image}`}
                  src={config.baseURL + coreValueContent?.image}
                  alt=""
                />
              </div>
            ) : null}
            <NavigationPath navigationPathArray={navigationPath} />
            {coreValueContent?.description ||
            coreValueContent?.description?.length > 0 ? (
              <div className={`${style.pageTitle}`}>Core Values</div>
            ) : (
              <p className={style.noDetailsAvailableText}>No details available</p>
            )}
            {coreValueContent?.description ? (
              <div className={`${style.description}`}>
                {" "}
                {parse(coreValueContent?.description)}{" "}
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
  export default CoreValue;
  