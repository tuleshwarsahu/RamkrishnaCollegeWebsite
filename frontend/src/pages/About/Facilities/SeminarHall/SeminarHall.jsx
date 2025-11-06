/**
 * Created by - Ashlekh on 15-03-2025
 * Reason - To create Seminar Hall page
 */

import { useEffect, useState, useContext } from "react";
import style from "./SeminarHall.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../../context/Context";
import { getSeminarHallDetailsAPI } from "../../../../Api/services";
import config from "../../../../Api/config";
import NavigationPath from "../../../../components/NavigationPath/NavigationPath";

const SeminarHall = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [seminarHallContent, setSeminarHallContent] = useState({});
  // Added by - Ashlekh on 15-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Seminar Hall", path: "/facilites/seminar_hall" },
    ]);
    window.scrollTo(0, 0);
    seminarHall();
  }, []);
  // End of code - Ashlekh on 15-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 15-03-2025
  // Reason - To get details from backend
  const seminarHall = async () => {
    try {
      const response = await getSeminarHallDetailsAPI();
      setSeminarHallContent(response?.seminar_hall_details);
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
          {seminarHallContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + seminarHallContent?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {seminarHallContent?.description ||
          seminarHallContent?.description?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Seminar Hall</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {seminarHallContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(seminarHallContent?.description)}{" "}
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
export default SeminarHall;
