/**
 * Created by - Ashlekh on 27-03-2025
 * Reason - To create Independence Day And Republic Day page
 */

import { useEffect, useState, useContext } from "react";
import style from "./Miscellaneous.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../context/Context";
import { getMiscellaneousDetailsAPI } from "../../../Api/services";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";
import { Link } from "react-router-dom";

const Miscellaneous = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [pageContent, setPageContent] = useState({});
  // Added by - Ashlekh on 16-04-2025
  // Reason - useState to store miscellaneous title & images
  const [miscellaneousTitleAndImages, setMiscellaneousTitleAndImages] =
    useState([]);
  const [miscellaneousImages, setMiscellaneousImages] = useState([]);
  // End of code - Ashlekh on 16-04-2025
  // Reason - useState to store miscellaneous title & images
  // Added by - Ashlekh on 27-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Miscellaneous", path: "/events/miscellaneous" },
    ]);
    window.scrollTo(0, 0);
    miscellaneousDetails();
  }, []);
  // End of code - Ashlekh on 27-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 27-03-2025
  // Reason - To get details from backend
  const miscellaneousDetails = async () => {
    try {
      const response = await getMiscellaneousDetailsAPI();
      setPageContent(response?.miscellaneous_details);
      // Added by - Ashlekh on 16-04-2025
      // Reason - To set title and images from backend
      setMiscellaneousTitleAndImages(response?.miscellaneous_title_and_image);
      // End of code - Ashlekh on 16-04-2025
      // Reason - To set title and images from backend
    } catch (error) {
      console.error("Error fetching details:", error);
    } finally {
      setShowContent(true);
    }
  };
  // End of code - Ashlekh on 27-03-2025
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
          pageContent?.description?.length > 0 ||
          // Added by - Ashlekh on 18-04-2025
          // Reason - To add condition
          miscellaneousTitleAndImages?.length > 0 ? (
            // End of code - Ashlekh on 18-04-2025
            // Reason - To add condition
            <div className={`${style.pageTitle}`}>Miscellaneous</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {pageContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(pageContent?.description)}{" "}
            </div>
          ) : null}
          {/* Added by - Ashlekh on 16-04-2025
          Reason - To show miscellaneous title and images */}
          {miscellaneousTitleAndImages?.map((item, index) => (
            <div
              key={index}
              className={`${style.miscellaneousTitleAndImagesContainer}`}
            >
              <div className={`${style.miscellaneousTitle}`}>{item?.title}</div>
              <div className={`${style.miscellaneousImageContainer}`}>
                {item?.images?.map((image, imageIndex) => {
                  if (imageIndex >= 4) return null;
                  return (
                    <div className={`${style.miscellaneousImageSubContainer}`}>
                      <Link
                        to={`/events/miscellaneous_detail`}
                        state={{ title_id: image?.title_id }}
                      >
                        <img
                          key={imageIndex}
                          className={`${style.miscellaneousImage}`}
                          src={config?.baseURL + image?.image_url}
                          alt=""
                        />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
          {/* End of code - Ashlekh on 16-04-2025
          Reason - To show miscellaneous title and images */}
        </div>
      ) : (
        <div className={style.loaderContent}>
          <img style={{ height: "30vh" }} src="/adyant_loader.gif" />
        </div>
      )}
    </div>
  );
};
export default Miscellaneous;
