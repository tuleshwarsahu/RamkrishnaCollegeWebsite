//created by - tuleshwar 29-03-2025
// reason to have Feedback Cell page

import { useEffect, useState, useContext } from "react";
import parse from "html-react-parser";
import style from "./FeedBackCell.module.css";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";
import { GlobalContext } from "../../../context/Context";
import config from "../../../Api/config";
import { getFeedBackCellDetailsAPI } from "../../../Api/services";



const FeedBackCell = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [pageContent, setPageContent] = useState({});
  
  // Added by - tuleshwar on 29-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Feedback Cell", path: "/cells/feedback-cell" },
    ]);
    window.scrollTo(0, 0);
    getFeedBackCellDetails();
  }, []);
  // End of code - tuleshwar on 29-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - tuleshwar on 29-03-2025
    // Reason - To get details from backend
    const getFeedBackCellDetails = async () => {
      try {
        const response = await getFeedBackCellDetailsAPI();
        setPageContent(response?.feedback_cell_details);
      } catch (error) {
        console.error("Error fetching details:", error);
      } finally {
        setShowContent(true);
      }
    };
    // End of code - tuleshwar on 29-03-2025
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
              <div className={`${style.pageTitle}`}>Feedback Cell</div>
            ) : (
              <p className={style.noDetailsAvailableText}>No details Available</p>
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
  export default FeedBackCell;
  