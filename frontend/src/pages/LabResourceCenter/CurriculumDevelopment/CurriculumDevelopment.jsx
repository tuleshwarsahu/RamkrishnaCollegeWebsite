/**
 * Created by - tuleshwar on 16-04-2025
 * Reason - To create   CurriculumDevelopment  page
 */

import { useEffect, useState, useContext } from "react";
import style from "./CurriculumDevelopment.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../context/Context";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";
import { getCurriculumDevelopmentDetailsAPI } from "../../../Api/services";

const CurriculumDevelopment = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [pageContent, setPageContent] = useState({});
  // Added by - tuleshwar on 16-04-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Curriculum Development", path: "/curriculum_development" },
    ]);
    window.scrollTo(0, 0);
    getCurriculumDevelopmentDetails();
  }, []);
  // End of code - tuleshwar on 16-04-2025
  // Reason - This useEffect will executes when page loads

  // Added by - tuleshwar on 16-04-2025
  // Reason - To get details from backend
  const getCurriculumDevelopmentDetails = async () => {
    try {
      const response = await getCurriculumDevelopmentDetailsAPI();
      setPageContent(response?.curriculum_development_detail);
    } catch (error) {
      console.error("Error fetching details:", error);
    } finally {
      setShowContent(true);
    }
  };
  // End of code - tuleshwar on 16-04-2025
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
            <div className={`${style.pageTitle}`}>Curriculum Development</div>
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
export default CurriculumDevelopment;
