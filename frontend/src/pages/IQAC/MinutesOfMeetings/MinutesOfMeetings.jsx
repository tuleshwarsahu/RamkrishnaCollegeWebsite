/**
 * Created by - Ashlekh on 26-03-2025
 * Reason - To create Minutes Of Meetings page
 */

import { useEffect, useState, useContext } from "react";
import style from "./MinutesOfMeetings.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../context/Context";
import { getMinutesOfMeetingDetailsAPI } from "../../../Api/services";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";

const MinutesOfMeetings = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [minutesOfMeetingsContent, setMinutesOfMeetingsContent] = useState({});
  // Added by - Ashlekh on 26-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Minutes Of Meetings", path: "/minutes-of-meetings" },
    ]);
    window.scrollTo(0, 0);
    minutesOfMeetingsDetails();
  }, []);
  // End of code - Ashlekh on 26-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 26-03-2025
  // Reason - To get details from backend
  const minutesOfMeetingsDetails = async () => {
    try {
      const response = await getMinutesOfMeetingDetailsAPI();
      setMinutesOfMeetingsContent(response?.minutes_of_meeting_details);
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
          {minutesOfMeetingsContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + minutesOfMeetingsContent?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {minutesOfMeetingsContent?.description ||
          minutesOfMeetingsContent?.description?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Minutes Of Meetings</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {minutesOfMeetingsContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(minutesOfMeetingsContent?.description)}{" "}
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
export default MinutesOfMeetings;
