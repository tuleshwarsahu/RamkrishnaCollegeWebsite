/**
 * Created by - tuleshwar on 16-04-2025
 * Reason - To create Women Cell page
 */

import { useEffect, useState, useContext } from "react";
import style from "./WomenCell.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../context/Context";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";
import { getWomenCellDetailsAPI } from "../../../Api/services";


const WomenCell = () => {
    const { navigationPath, setNavigationPath } = useContext(GlobalContext);
    const [showContent, setShowContent] = useState(false);
    const [pageContent, setPageContent] = useState({});
    // Added by - tuleshwar on 16-04-2025
    // Reason - This useEffect will execute when page loads
    useEffect(() => {
      setNavigationPath([
        { name: "Home", path: "/" },
        { name: "Women Cell", path: "/cells/women-cell" },
      ]);
      window.scrollTo(0, 0);
      getWomenCellDetails();
    }, []);
    // End of code - tuleshwar on 16-04-2025
    // Reason - This useEffect will executes when page loads
  
    // Added by - tuleshwar on 16-04-2025
    // Reason - To get details from backend
    const getWomenCellDetails = async () => {
      try {
        const response = await getWomenCellDetailsAPI();
        setPageContent(response?.women_cell_detail);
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
              <div className={`${style.pageTitle}`}>Women Cell</div>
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
  export default WomenCell;
  