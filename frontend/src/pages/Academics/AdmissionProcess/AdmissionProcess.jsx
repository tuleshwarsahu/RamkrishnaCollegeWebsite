/**
 * Created by - Ashlekh on 25-03-2025
 * Reason - To create Admission Process page
 */
import { useEffect, useState, useContext } from "react";
import style from "./AdmissionProcess.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../context/Context";
import { getAdmissionProcessDetailsAPI } from "../../../Api/services";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";

const AdmissionProcess = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [admissionContent, setAdmissionContent] = useState({});
  // Added by - Ashlekh on 25-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Admission Process", path: "/admission_process" },
    ]);
    window.scrollTo(0, 0);
    admissionProcessDetails();
  }, []);
  // End of code - Ashlekh on 25-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 25-03-2025
  // Reason - To get details from backend
  const admissionProcessDetails = async () => {
    try {
      const response = await getAdmissionProcessDetailsAPI();
      setAdmissionContent(response?.admission_process_details);
    } catch (error) {
      console.error("Error fetching details:", error);
    } finally {
      setShowContent(true);
    }
  };
  // End of code - Ashlekh on 25-03-2025
  // Reason - To get details from backend
  return (
    <div>
      {showContent ? (
        <div className={`${style.mainContainer}`}>
          {admissionContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + admissionContent?.image}
                alt=""
              />
            </div>
          ) : null}
          <NavigationPath navigationPathArray={navigationPath} />
          {admissionContent?.description ||
          admissionContent?.description?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Admission Process</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {admissionContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(admissionContent?.description)}{" "}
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
export default AdmissionProcess;
