/**
 * Created by - Ashlekh on 15-03-2025
 * Reason - To create Management page
 */

import { useEffect, useState, useContext } from "react";
import style from "./Management.module.css";
import parse from "html-react-parser";
import { getManagementDetailsAPI } from "../../../Api/services";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";
import { GlobalContext } from "../../../context/Context";
import { Modal } from "antd";

const Management = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [managementContent, setMangementContent] = useState({});
  // Added by - Ashlekh on 12-04-2025
  // Reason - Usestate to store management team details
  const [managementTeamDetails, setManagementTeamDetails] = useState([]);
  // End of code - Ashlekh on 12-04-2025
  // Reason - Usestate to store management team details

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  // Added by - Ashlekh on 15-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Management", path: "/management" },
    ]);
    window.scrollTo(0, 0);
    managementDetails();
  }, []);
  // End of code - Ashlekh on 15-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 15-03-2025
  // Reason - To get details from backend
  const managementDetails = async () => {
    try {
      const response = await getManagementDetailsAPI();
      setMangementContent(response?.management_details);
      // Added by - Ashlekh on 12-04-2025
      // Reason - To set management team details
      setManagementTeamDetails(response?.management_team_details);
      // End of code - Ashlekh on 12-04-2025
      // Reason - To set management team details
    } catch (error) {
      console.error("Error fetching about us details:", error);
    } finally {
      setShowContent(true);
    }
  };
  // End of code - Ashlekh on 15-03-2025
  // Reason - To get details from backend

  const showModal = (item) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
  };
  return (
    <div>
      {showContent ? (
        <div className={`${style.mainContainer}`}>
          {managementContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + managementContent?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {managementContent?.description ||
          managementContent?.description?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Management</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {managementContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(managementContent?.description)}{" "}
            </div>
          ) : null}
          {/* Added by - Ashlekh on 12-04-2025
          Reason - To display management team details */}
          {managementTeamDetails?.map((item, index) => {
            return (
              <div
                key={index}
                // style={{
                //   backgroundImage:
                //     "url(" + baseURL + item.background_image + ")",
                // }}
                className={`${style.managementPageImageAndDescriptionContainer}`}
              >
                {window.innerWidth >= 720 ? (
                  <div
                    className={`${style.managementPageImageAndDescriptionSubContainer}`}
                  >
                    <img
                      className={`${style.managementPageImage}`}
                      src={config.baseURL + item?.image}
                      alt=""
                      style={{ order: index % 2 == 0 ? 0 : 1 }}
                    />
                    <div
                      className={`${style.managementPageDescriptionContainer}`}
                      style={{ order: index % 2 == 0 ? 1 : 0 }}
                    >
                      <div className={`${style.managementMemberName}`}>
                        {item?.name}
                      </div>
                      <div className={`${style.managementMemberDesignation}`}>
                        {item?.designation}
                      </div>
                      {item?.description?.length > 0 && (
                        <div className={`${style.managementPageDescription}`}>
                          {parse(
                            item?.description?.slice(0, 400) +
                              (item?.description?.length > 400 ? "..." : "")
                          )}
                        </div>
                      )}
                      {item?.description?.length > 0 && (
                        <div className={`${style.readMoreContainer}`}>
                          <div
                            className={`${style.readMore}`}
                            onClick={() => showModal(item)}
                          >
                            Read More
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div
                    className={`${style.managementPageImageAndDescriptionSubContainer}`}
                  >
                    <img
                      className={`${style.managementPageImage}`}
                      src={config.baseURL + item?.image}
                      alt=""
                    />
                    <div
                      className={`${style.managementPageDescriptionContainer}`}
                    >
                      <div className={`${style.managementMemberName}`}>
                        {item?.name}
                      </div>
                      <div className={`${style.managementMemberDesignation}`}>
                        {item?.designation}
                      </div>
                      <div className={`${style.managementPageDescription}`}>
                        {parse(
                          item?.description?.slice(0, 400) +
                            (item?.description?.length > 400 ? "..." : "")
                        )}
                      </div>
                      <div className={`${style.readMoreContainer}`}>
                        <div
                          className={`${style.readMore}`}
                          onClick={() => showModal(item)}
                        >
                          Read More
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          <Modal
            open={isModalOpen}
            onCancel={handleCancel}
            footer={null}
            centered
          >
            {selectedItem && (
              <div
                className={`${style.managementImageAndDescriptionContainer}`}
              >
                <img
                  src={config.baseURL + selectedItem.image}
                  alt=""
                  className={`${style.managementImage}`}
                />
                <div className={`${style.managementMemberName}`}>
                  {selectedItem?.name}
                </div>
                <div className={`${style.managementMemberDesignation}`}>
                  {selectedItem?.designation}
                </div>
                <div>{parse(selectedItem.description)}</div>
              </div>
            )}
          </Modal>
          {/* End of code - Ashlekh on 12-04-2025
          Reason - To display management team details */}
        </div>
      ) : (
        <div className={style.loaderContent}>
          <img style={{ height: "30vh" }} src="/adyant_loader.gif" />
        </div>
      )}
    </div>
  );
};
export default Management;
