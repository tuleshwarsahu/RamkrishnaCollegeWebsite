/**
 * Created by - Ashlekh on 25-03-2025
 * Reason - To create Rules and regulations page
 */
import { useEffect, useState, useContext } from "react";
import style from "./RulesAndRegulations.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../context/Context";
import { getRulesAndRegulationsDetailsAPI } from "../../../Api/services";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";

const RulesAndRegulations = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [rulesAndRegulationsContent, setRulesAndRegulationsContent] = useState({});
  // Added by - Ashlekh on 25-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Rules And Regulation", path: "/rules_regulations" },
    ]);
    window.scrollTo(0, 0);
    rulesAndRegulationDetails();
  }, []);
  // End of code - Ashlekh on 25-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 25-03-2025
  // Reason - To get details from backend
  const rulesAndRegulationDetails = async () => {
    try {
      const response = await getRulesAndRegulationsDetailsAPI();
      setRulesAndRegulationsContent(response?.rules_and_regulation_details);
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
          {rulesAndRegulationsContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + rulesAndRegulationsContent?.image}
                alt=""
              />
            </div>
          ) : null}
          <NavigationPath navigationPathArray={navigationPath} />
          {rulesAndRegulationsContent?.description ||
          rulesAndRegulationsContent?.description?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Rules And Regulations</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {rulesAndRegulationsContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(rulesAndRegulationsContent?.description)}{" "}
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
export default RulesAndRegulations;
