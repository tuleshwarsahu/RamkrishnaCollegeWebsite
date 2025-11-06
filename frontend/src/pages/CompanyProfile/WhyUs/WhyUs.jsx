import { useContext, useEffect, useState } from "react";
import style from "./whyUs.module.css";
import { getWhyUsDetailsApi } from "../../../Api/services";
import parse from "html-react-parser";
import config from "../../../Api/config";
import { GlobalContext } from "../../../context/Context";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";
import { IoStar } from "react-icons/io5";

const WhyUs = () => {
  const [whyUsStrength, setWhyUsStrength] = useState({});
  const [whyUsList, setWhyUsList] = useState([]);
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  useEffect(() => {
    window.scrollTo(0, 0);
    whyUsDetails();
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Objective", path: "/college_profile/objective" },
    ]);
  }, []);

  const whyUsDetails = async () => {
    try {
      const response = await getWhyUsDetailsApi();
      setWhyUsStrength(response?.why_us_strength);
      setWhyUsList(response?.why_us);
    } catch (error) {
      console.error("Error fetching why us details:", error);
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
            {whyUsList?.length > 0 ||
            whyUsStrength?.description ||
            whyUsStrength?.description?.trim()?.length > 0 ? (
              <div className={`${style.pageTitle}`}>Why Us</div>
            ) : (
              <p className={style.noDetailsAvailableText}>
                No details available
              </p>
            )}
            <div className={`${style.subContainer}`}>
              {whyUsList?.length > 0 ? (
                <div className={`${style.subContainer1}`}>
                  <div className={`${style.titleContainer}`}>
                    Why Choose Us?
                  </div>
                  <div className={`${style.listContainer}`}>
                    {whyUsList.map((item, index) => (
                      <div className={`${style.listSubContainer}`}>
                        {item?.icon ? (
                          <img
                            className={`${style.image}`}
                            src={config.baseURL + item?.icon}
                            alt=""
                          />
                        ) : (
                          <img
                            src="/why_us_default_image_removebg.png"
                            className={style.image}
                          />
                        )}
                        <div className={`${style.descriptionContainer}`}>
                          {parse(item.description)}{" "}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className={`${style.subContainer2}`}>
                {whyUsStrength?.description ? (
                  <div className={`${style.description}`}>
                    {" "}
                    {parse(whyUsStrength?.description)}{" "}
                  </div>
                ) : null}
              </div>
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
export default WhyUs;
