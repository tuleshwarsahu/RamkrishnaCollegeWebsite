//created by - tuleshwar 29-03-2025
// reason to have Science Club page

import { useEffect, useState, useContext } from "react";
import parse from "html-react-parser";
import style from "./ScienceClub.module.css";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";
import { GlobalContext } from "../../../context/Context";
import config from "../../../Api/config";
import { getScienceClubDetailsAPI } from "../../../Api/services";



const ScienceClub = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [pageContent, setPageContent] = useState({});
  
  // Added by - tuleshwar on 29-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Science Club", path: "/cells/science-club" },
    ]);
    window.scrollTo(0, 0);
    getScienceClubDetails();
  }, []);
  // End of code - tuleshwar on 29-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - tuleshwar on 29-03-2025
    // Reason - To get details from backend
    const getScienceClubDetails = async () => {
      try {
        const response = await getScienceClubDetailsAPI();
        setPageContent(response?.science_club_details);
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
              <div className={`${style.pageTitle}`}>Science Club</div>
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
  export default ScienceClub;
  