import { useEffect, useState, useContext } from "react";
import style from "./aboutUs.module.css";
import { getAboutUsDetailsApi } from "../../../Api/services";
import config from "../../../Api/config";
import parse from "html-react-parser";
import ReactPlayer from "react-player";
import { GlobalContext } from "../../../context/Context";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";

const AboutUs = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [aboutusDetails, setAboutUsDetails] = useState({});
  const [aboutUsAchievement, setAboutUsAchievement] = useState([]);
  const [showContent, setShowContent] = useState(false);
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "About us", path: "/company_profile/about_us" },
    ]);

    window.scrollTo(0, 0);
    aboutUsDetails();
  }, []);
  const aboutUsDetails = async () => {
    try {
      const response = await getAboutUsDetailsApi();
      setAboutUsDetails(response?.about_us_details);
      setAboutUsAchievement(response?.about_us_achievement);
    } catch (error) {
      console.error("Error fetching about us details:", error);
    } finally {
      setShowContent(true);
    }
  };

  const colors = [
    "#FFD700", // yellow
    "#FFA500", // orange
    "#A52A2A", // brown
    "#008000", // green
    "#008080", // teal
    "#0000FF", // blue
    "#000080", // navy
    "#800080", // purple
    "#FFC0CB", // pink
  ];
  const serialNoContainerColor = [
    "#D4AF37", // dark yellow
    "#FF8C00", // dark orange
    "#8B4513", // dark brown
    "#006400", // dark green
    "#008080", // dark teal
    "#00008B", // dark blue
    "#000080", // dark navy
    "#4B0082", // dark purple
    "#FF1493", // dark pink
  ];
  // End of code - Ashlekh on 01-08-2024
  // Reason - To add color in serial number

  return (
    <>
      {showContent ? (
        <div>
          <div className={`${style.mainContainer}`}>
            {aboutusDetails?.banner_image ? (
              <div className={`${style.bannerImage}`}>
                <img
                  className={`${style.image}`}
                  src={config.baseURL + aboutusDetails?.banner_image}
                  alt=""
                />
              </div>
            ) : null}
            <NavigationPath navigationPathArray={navigationPath} />
            {aboutusDetails?.description ||
            aboutusDetails?.description?.trim()?.length > 0 ||
            aboutusDetails?.achievement_title ||
            aboutusDetails?.achievement_title?.trim()?.length > 0 ||
            aboutUsAchievement?.length > 0 ||
            aboutusDetails?.video ||
            aboutusDetails?.video?.length > 0 ? (
               <div className={`${style.pageTitle}`}>About Us</div> 
            ) : (
              <p className={style.noDetailsAvailableText}>
                No details available
              </p>
            )}
            {aboutusDetails?.description ? (
              <div className={`${style.description}`}>
                {" "}
                {parse(aboutusDetails?.description)}{" "}
              </div>
            ) : null}
            {aboutusDetails.achievement_title &&
            aboutusDetails?.achievement_title?.trim()?.length > 0 ? (
              <div className={`${style.aboutUsAchievementTitle}`}>
                {aboutusDetails?.achievement_title}
              </div>
            ) : null}
            {aboutUsAchievement != null && aboutUsAchievement?.length > 0 ? (
              <div className={`${style.aboutUsAchievementContainer}`}>
                {aboutUsAchievement.map((item, index) => (
                  <div
                    key={index}
                    className={`${style.aboutUsAchievementSubContainer}`}>
                    <div className={`${style.subContainer1}`}>
                      <div className={`${style.iconContainer}`}>
                        <img
                          className={`${style.icon}`}
                          src={
                            item?.icon
                              ? `${config.baseURL + item?.icon}`
                              : "/RightArrowImage.jpeg"
                          }
                          alt=""
                        />
                      </div>
                      <div className={`${style.titleContainer}`}>
                        {item.title}
                      </div>
                      <div className={`${style.descriptionContainer}`}>
                        {item.description}
                      </div>
                    </div>
                    <div
                      className={`${style.subContainer2}`}
                      style={{
                        backgroundColor: colors[index % colors.length],
                      }}>
                      <div
                        className={`${style.serialNo}`}
                        style={{
                          backgroundColor:
                            serialNoContainerColor[
                              index % serialNoContainerColor.length
                            ],
                        }}>
                        {index + 1}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
            {aboutusDetails?.video != null &&
            aboutusDetails?.video?.length > 0 ? (
              <div className={`${style.youtubeContainer}`}>
                <ReactPlayer
                  className={`${style.video}`}
                  url={aboutusDetails?.video}
                  controls={true}
                  width={500}
                  height={300}
                />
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
export default AboutUs;
