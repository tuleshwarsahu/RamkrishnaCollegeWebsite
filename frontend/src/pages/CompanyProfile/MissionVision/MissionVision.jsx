import { useContext, useEffect, useState } from "react";
import style from "./missionVision.module.css";
import { getMissionAndVisionDetailsApi } from "../../../Api/services";
import config from "../../../Api/config";
import { GlobalContext } from "../../../context/Context";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";
import parse from "html-react-parser";
const MissionVision = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [missionVisionDetails, setMissionAndVisionDetails] = useState([]);
  const [showContent, setShowContent] = useState(false);
  useEffect(() => {
    window.scrollTo(0, 0);
    getMissionVisionDetails();
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Mission Vision", path: "/company_profile/mission-vision" },
    ]);
  }, []);

  const getMissionVisionDetails = async () => {
    try {
      const response = await getMissionAndVisionDetailsApi();
      setMissionAndVisionDetails(response?.mission_and_vision);
    } catch (error) {
      console.error("Error fetching Mission and Vision details");
    } finally {
      setShowContent(true);
    }
  };
  return (
    <>
      {showContent ? (
        <div>
          <div className={`${style.mainContainer}`}>
            <NavigationPath navigationPathArray={navigationPath} />
            {missionVisionDetails?.length == 0 && (
              <p className={style.noDetailsAvailableText}>
                No details available
              </p>
            )}
            {missionVisionDetails?.length > 0 ? (
              <div className={`${style.titleContainer}`}>
                <div className={`${style.title}`}>Mission and Vision</div>
                <div className={`${style.verticalLine}`}>
                  <div className={`${style.line}`}></div>
                </div>
              </div>
            ) : null}
            <div className={`${style.container}`}>
              {missionVisionDetails?.map((item, index) => (
                <div className={`${style.subContainer}`}>
                  <div className={`${style.iconContainer}`}>
                    <img
                      className={`${style.icon}`}
                      src={config.baseURL + item?.icon}
                      alt=""
                    />
                  </div>
                  <div className={`${style.verticalLine}`}>
                    <div className={`${style.line2}`}></div>
                  </div>
                  <div className={`${style.titleContainer2}`}>{item.title}</div>
                  <div className={`${style.descriptionContainer}`}>
                    {parse(item?.description)}
                  </div>
                </div>
              ))}
            </div>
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
export default MissionVision;
