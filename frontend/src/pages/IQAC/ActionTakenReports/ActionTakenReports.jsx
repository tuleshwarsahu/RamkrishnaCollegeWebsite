/**
 * Created by - Ashlekh on 26-03-2025
 * Reason - To create Action Taken Reports page
 */

import { useEffect, useState, useContext } from "react";
import style from "./ActionTakenReports.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../context/Context";
import { getActionTakenReportDetailsAPI } from "../../../Api/services";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";

const ActionTakenReports = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [actionTakenReportsContent, setActionTakenReportsContent] = useState({});
  // Added by - Ashlekh on 26-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Action Taken Reports", path: "/action-taken-reports" },
    ]);
    window.scrollTo(0, 0);
    actionTakenReportsDetails();
  }, []);
  // End of code - Ashlekh on 26-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 26-03-2025
  // Reason - To get details from backend
  const actionTakenReportsDetails = async () => {
    try {
      const response = await getActionTakenReportDetailsAPI();
      setActionTakenReportsContent(response?.action_taken_report_details);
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
          {actionTakenReportsContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + actionTakenReportsContent?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {actionTakenReportsContent?.description ||
          actionTakenReportsContent?.description?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Action Taken Reports</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {actionTakenReportsContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(actionTakenReportsContent?.description)}{" "}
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
export default ActionTakenReports;
