/**
 * Created by - Ashlekh on 17-04-2025
 * Reason - Page for Miscellaneous Detail
 */

import { useEffect, useState, useContext } from "react";
import style from "./MiscellaneousDetail.module.css";
import parse from "html-react-parser";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";
import { GlobalContext } from "../../../context/Context";
import { useLocation } from "react-router-dom";
import { getMiscellaneousImagesAPI } from "../../../Api/services";
import config from "../../../Api/config";

const MiscellaneousDetail = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [miscellaneousImages, setMiscellaneousImages] = useState([]);
  const [miscellaneousTitle, setMiscellaneousTitle] = useState("");
  console.log("hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh", miscellaneousTitle);
  console.log("gggggggggggggggggggggggggggggggggg", miscellaneousImages);
  const location = useLocation();
  const title_id = location?.state?.title_id || {};
  // Added by - Ashlekh on 17-04-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Miscellaneous Detail", path: "/events/miscellaneous_detail" },
    ]);
    window.scrollTo(0, 0);
    miscellaneousDetails();
  }, []);
  // End of code - Ashlekh on 17-04-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 17-04-2025
  // Reason - To get details from backend
  const miscellaneousDetails = async () => {
    try {
      const response = await getMiscellaneousImagesAPI(title_id);
      setMiscellaneousImages(response?.miscellaneous_images);
      setMiscellaneousTitle(
        response?.miscellaneous_images?.[0]?.title_id?.title
      );
    } catch (error) {
      console.error("Error fetching details:", error);
    } finally {
      setShowContent(true);
    }
  };
  // End of code - Ashlekh on 17-04-2025
  // Reason - To get details from backend
  return (
    <div>
      {showContent ? (
        <div className={`${style.mainContainer}`}>
          <NavigationPath navigationPathArray={navigationPath} />
          {miscellaneousImages?.length > 0 ? (
            <div className={`${style.pageTitle}`}></div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          <div className={`${style.title}`}>{miscellaneousTitle}</div>
          <div className={style.miscellaneousImageWrapper}>
            {miscellaneousImages?.map((item, index) => (
              <div key={index} className={style.miscellaneousImageBox}>
                <img
                  className={style.miscellaneousImage}
                  src={config.baseURL + item?.image}
                  alt=""
                />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className={style.loaderContent}>
          <img style={{ height: "30vh" }} src="/adyant_loader.gif" />
        </div>
      )}
    </div>
  );
};
export default MiscellaneousDetail;
