/**
 * Created by - Ashlekh on 18-04-2025
 * Reason - To add page for Management Gallery
 */

import { useContext, useEffect, useState } from "react";
import style from "./ManagementGallery.module.css";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import ReactPlayer from "react-player";
import NavigationPath from "../../components/NavigationPath/NavigationPath";
import { getManagementGalleryDetailsAPI } from "../../Api/services";
import { GlobalContext } from "../../context/Context";
import config from "../../Api/config";

const ManagementGallery = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [managementGalleryImage, setManagementGalleryImage] = useState([]);
  const [managementGalleryVideo, setManagementGalleryVideo] = useState([]);
  const [showContent, setShowContent] = useState(false);
  // Added by - Ashlekh on 18-04-2025
  // Reason - This useEffect will executes when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
    managementGalleryDetails();
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Management Gallery", path: "/management_gallery" },
    ]);
  }, []);
  // End of code - Ashlekh on 18-04-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 18-04-2025
  // Reason - To get details from backend
  const managementGalleryDetails = async () => {
    try {
      const response = await getManagementGalleryDetailsAPI();
      setManagementGalleryImage(response?.management_gallery_image);
      setManagementGalleryVideo(response?.management_gallery_video);
    } catch (error) {
      console.error("Error fetching management gallery details:", error);
    } finally {
      setShowContent(true);
    }
  };
  // End of code - Ashlekh on 18-04-2025
  // Reason - To get details from backend

  // Added by - Ashlekh on 18-04-2025
  // Reason - To set youtube video carousel
  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 5,
      slidesToSlide: 5,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1201 },
      items: 4,
      slidesToSlide: 1,
    },
    tablet: {
      breakpoint: { max: 1200, min: 901 },
      items: 3,
      slidesToSlide: 1,
    },
    tablet2: {
      breakpoint: { max: 900, min: 721 },
      items: 2,
      slidesToSlide: 2,
    },
    mobile: {
      breakpoint: { max: 720, min: 601 },
      items: 2,
      slidesToSlide: 1,
    },
    mobile2: {
      breakpoint: { max: 600, min: 0 },
      items: 1,
      slidesToSlide: 1,
    },
  };
  // End of code - Ashlekh on 18-04-2025
  // Reason - To set youtube video carousel
  return (
    <>
      {showContent ? (
        <div>
          <div className={`${style.mainContainer}`}>
            <div className={`${style.navigationPathContainer}`}>
              <NavigationPath navigationPathArray={navigationPath} />
            </div>
            {managementGalleryImage?.length > 0 || managementGalleryVideo?.length > 0 ? (
              <div className={`${style.pageTitle}`}>Management Gallery</div>
            ) : (
              <p className={style.noDetailsAvailableText}>
                No details available
              </p>
            )}
            {managementGalleryImage?.length > 0 ? (
              <div className={`${style.imageContainer}`}>
                {managementGalleryImage?.map((item, index) => (
                  <div key={index} className={`${style.imageSubContainer}`}>
                    <img
                      className={`${style.image}`}
                      src={config.baseURL + item?.image}
                      alt=""
                    />
                  </div>
                ))}
              </div>
            ) : null}
            {managementGalleryVideo?.length > 0 ? (
              <div className={`${style.videoContainer}`}>
                <Carousel responsive={responsive}>
                  {managementGalleryVideo?.map((item, index) => {
                    return (
                      <div key={index}>
                        <ReactPlayer
                          className={`${style.video}`}
                          url={item?.video}
                          controls={true}
                          width={290}
                          height={175}
                        />
                      </div>
                    );
                  })}
                </Carousel>
              </div>
            ) : null}
          </div>
        </div>
      ) : (
        <div className={style.loaderContent}>
          <img style={{ height: "30vh" }} src="adyant_loader.gif" />
        </div>
      )}
    </>
  );
};
export default ManagementGallery;
