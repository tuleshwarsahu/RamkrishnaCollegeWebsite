// created by tuleshwar 28-03-2025
// reason to have AntiSexualHarrasment page

import { useEffect, useState, useContext } from "react";
import parse from "html-react-parser";
import style from "./AntiSexualHarrasment.module.css";
import { getAntiSexualHarrasmentDetailsAPI } from "../../../Api/services";
import { GlobalContext } from "../../../context/Context";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";


const AntiSexualHarrasment = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [pageContent, setPageContent] = useState({});
  // Added by - tuleshwar on 28-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Anti Sexual Harrasment", path: "/cells/anti-sexual-harassment" },
    ]);
    window.scrollTo(0, 0);
    getAntiSexualHarrasmentDetails();
  }, []);
  // End of code - tuleshwar on 28-03-2025
  // Reason - This useEffect will executes when page loads
  // Added by - tuleshwar on 28-03-2025
  // Reason - To get details from backend
  const getAntiSexualHarrasmentDetails = async () => {
    try {
      const response = await getAntiSexualHarrasmentDetailsAPI();
      setPageContent(response?.anti_sexual_harrasment_details);
    } catch (error) {
      console.error("Error fetching details:", error);
    } finally {
      setShowContent(true);
    }
  };
  // End of code - tuleshwar on 28-03-2025
  // Reason - To get details from backend
  return (
    <div>
      {showContent ? (
        <div className={`${style.mainContainer}`}>
          {pageContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + pageContent?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {pageContent?.description ||
          pageContent?.description?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Anti Sexual Harrasment</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {pageContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(pageContent?.description)}{" "}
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
export default AntiSexualHarrasment;
