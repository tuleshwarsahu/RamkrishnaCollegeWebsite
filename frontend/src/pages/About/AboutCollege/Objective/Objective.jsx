/**
 * Created by - Ashlekh on 15-03-2025
 * Reason - To create Objective page
 */
import { useEffect, useState, useContext } from "react";
import style from "./Objective.module.css";
import parse from "html-react-parser";
import { getObjectiveDetailsAPI } from "../../../../Api/services";
import { GlobalContext } from "../../../../context/Context";
import config from "../../../../Api/config";
import NavigationPath from "../../../../components/NavigationPath/NavigationPath";

const Objective = () => {
    const { navigationPath, setNavigationPath } = useContext(GlobalContext);
    const [showContent, setShowContent] = useState(false);
    const [objectiveContent, setObjectiveContent] = useState({});
    // Added by - Ashlekh on 15-03-2025
    // Reason - This useEffect will execute when page loads
    useEffect(() => {
      setNavigationPath([
        { name: "Home", path: "/" },
        { name: "Objectives", path: "/about_college/objective" },
      ]);
      window.scrollTo(0, 0);
      objectiveDetails();
    }, []);
    // End of code - Ashlekh on 15-03-2025
    // Reason - This useEffect will executes when page loads
  
    // Added by - Ashlekh on 15-03-2025
    // Reason - To get details from backend
    const objectiveDetails = async () => {
      try {
        const response = await getObjectiveDetailsAPI();
        setObjectiveContent(response?.objective_details);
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
            {objectiveContent?.image ? (
              <div className={`${style.bannerImage}`}>
                <img
                  className={`${style.image}`}
                  src={config.baseURL + objectiveContent?.image}
                  alt=""
                />
              </div>
            ) : null}
            <NavigationPath navigationPathArray={navigationPath} />
            {objectiveContent?.description ||
            objectiveContent?.description?.length > 0 ? (
              <div className={`${style.pageTitle}`}>Objective</div>
            ) : (
              <p className={style.noDetailsAvailableText}>No details available</p>
            )}
            {objectiveContent?.description ? (
              <div className={`${style.description}`}>
                {" "}
                {parse(objectiveContent?.description)}{" "}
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
  export default Objective;
  