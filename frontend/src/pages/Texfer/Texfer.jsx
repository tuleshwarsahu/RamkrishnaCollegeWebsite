import { useContext, useEffect, useState } from "react";
import style from "./texfer.module.css";
import { getTexferDetailsApi } from "../../Api/services";
import config from "../../Api/config";
import parse from "html-react-parser";
import { GlobalContext } from "../../context/Context";
import NavigationPath from "../../components/NavigationPath/NavigationPath";

const Texfer = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [texferData, setTexferData] = useState({});
  const [showContent, setShowContent] = useState(false);
  useEffect(() => {
    window.scrollTo(0, 0);
    texferDetails();
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Texfer", path: "/texfer" },
    ]);
  }, []);
  const texferDetails = async () => {
    try {
      const response = await getTexferDetailsApi();
      setTexferData(response?.texfer);
    } catch (error) {
      console.error("Error fetching texfer details:", error);
    } finally {
      setShowContent(true);
    }
  };
  return (
    <>
      {showContent ? (
        <div>
          <div className={`${style.mainContainer}`}>
            {texferData?.banner_image != null ? (
              <div className={`${style.bannerImageContainer}`}>
                <img
                  className={`${style.bannerImage}`}
                  src={config.baseURL + texferData?.banner_image}
                  alt=""
                />
              </div>
            ) : null}
            <NavigationPath navigationPathArray={navigationPath} />
            {texferData?.description &&
            texferData?.description?.trim()?.length > 0 ? (
              <div className={style.pageTitle}>
                <img className={style.headingImage} src="headingdesign.png" />
                <div className={style.headingTitle}>
                  <span className={style.title1}>Te</span>
                  <span className={style.title2}>xfer</span>
                </div>
              </div>
            ) : (
              <p className={`${style.noDetailsAvailableText}`}>
                No details available
              </p>
            )}
            {texferData?.description &&
            texferData?.description?.trim()?.length > 0 ? (
              <div className={`${style.descriptionContainer}`}>
                {" "}
                {parse(texferData?.description)}{" "}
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
export default Texfer;
