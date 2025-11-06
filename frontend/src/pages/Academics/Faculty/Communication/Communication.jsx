/**
 * Created by - Ashlekh on 22-03-2025
 * Reason - To create Communication page
 */

import { useEffect, useState, useContext } from "react";
import style from "./Communication.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../../context/Context";
import { getCommunicationDetailsAPI } from "../../../../Api/services";
import config from "../../../../Api/config";
import NavigationPath from "../../../../components/NavigationPath/NavigationPath";

const Communication = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [communicationContent, setCommunicationContent] = useState({});
  const [facultyTable, setFacultyTable] = useState([]);
  // Added by - Ashlekh on 22-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Communication", path: "/faculty/communication" },
    ]);
    window.scrollTo(0, 0);
    communicationDetails();
  }, []);
  // End of code - Ashlekh on 22-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 22-03-2025
  // Reason - To get details from backend
  const communicationDetails = async () => {
    try {
      const response = await getCommunicationDetailsAPI();
      setCommunicationContent(response?.communication_details);
      setFacultyTable(response?.communication_faculty_table_details);
    } catch (error) {
      console.error("Error fetching details:", error);
    } finally {
      setShowContent(true);
    }
  };
  // End of code - Ashlekh on 22-03-2025
  // Reason - To get details from backend
  return (
    <div>
      {showContent ? (
        <div className={`${style.mainContainer}`}>
          {communicationContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + communicationContent?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {communicationContent?.description ||
          communicationContent?.description?.length > 0 ||
          facultyTable?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Communication</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {communicationContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(communicationContent?.description)}{" "}
            </div>
          ) : null}
          {/* Added by - Ashlekh on 19-04-2025
          Reason - To add faculty table */}
          {facultyTable?.length > 0 && (
            <div>
              {communicationContent?.description && (
                <div className={`${style.facultyMemberTitle}`}>
                  Faculty Members
                </div>
              )}
              <div className={`${style.facultyMemberTable}`}>
                <table className={`${style.tableHeading}`}>
                  <thead>
                    <tr>
                      <th className={`${style.tableHeader}`}>Photo</th>
                      <th
                        className={`${style.tableHeader} ${style.nameHeading}`}
                      >
                        Name
                      </th>
                      <th
                        className={`${style.tableHeader} ${style.designationHeading}`}
                      >
                        Designation
                      </th>
                      <th
                        className={`${style.tableHeader} ${style.educationalQualificationHeading}`}
                      >
                        Educational Qualification
                      </th>
                      <th
                        className={`${style.tableHeader} ${style.contactNumberHeading}`}
                      >
                        Contact Number
                      </th>
                      <th
                        className={`${style.tableHeader} ${style.emailHeading}`}
                      >
                        Email
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {facultyTable?.map((item, index) => (
                      <tr key={index}>
                        <td className={`${style.tableCell}`}>
                          <img
                            className={`${style.facultyMemberStaffImage}`}
                            src={config.baseURL + item.image}
                            alt=""
                          />
                        </td>
                        <td className={`${style.tableCell} ${style.nameData}`}>
                          {item.name}
                        </td>
                        <td
                          className={`${style.tableCell} ${style.designationData}`}
                        >
                          {item.designation}
                        </td>
                        <td
                          className={`${style.tableCell} ${style.educationalQualificationData}`}
                        >
                          {item.educational_qualification}
                        </td>
                        <td
                          className={`${style.tableCell} ${style.contactNumberData}`}
                        >
                          {item.contact_number}
                        </td>
                        <td className={style.tableCell}>{item.email}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {/* End of code - Ashlekh on 19-04-2025
          Reason - To add faculty table */}
        </div>
      ) : (
        <div className={style.loaderContent}>
          <img style={{ height: "30vh" }} src="/adyant_loader.gif" />
        </div>
      )}
    </div>
  );
};
export default Communication;
