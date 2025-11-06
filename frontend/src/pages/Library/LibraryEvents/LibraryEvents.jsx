/**
 * Created by - Ashlekh on 03-04-2025
 * Reason - To have Library Event page
 */

import { useEffect, useState, useContext } from "react";
import style from "./LibraryEvents.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../context/Context";
import { getLibraryEventDetailsAPI } from "../../../Api/services";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";
import config from "../../../Api/config";

const LibraryEvents = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [pageContent, setPageContent] = useState({});
  // Added by - Ashlekh on 03-04-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Library Events", path: "/library_events" },
    ]);
    window.scrollTo(0, 0);
    getLibraryEventsDetails();
  }, []);
  // End of code - Ashlekh on 03-04-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 03-04-2025
  // Reason - To get details from backend
  const getLibraryEventsDetails = async () => {
    try {
      const response = await getLibraryEventDetailsAPI();
      setPageContent(response?.library_event_detail);
    } catch (error) {
      console.error("Error fetching details:", error);
    } finally {
      setShowContent(true);
    }
  };
  // End of code - Ashlekh on 03-04-2025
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
            <div className={`${style.pageTitle}`}>Library Events</div>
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
export default LibraryEvents;
