/**
 * Created by - Ashlekh on 22-03-2025
 * Reason - To create Academics Management page
 */
import { useEffect, useState, useContext } from "react";
import style from "./AcademicsManagement.module.css";
import parse from "html-react-parser";
import { getAcademicsManagementDetailsAPI } from "../../../../Api/services";
import config from "../../../../Api/config";
import { GlobalContext } from "../../../../context/Context";
import NavigationPath from "../../../../components/NavigationPath/NavigationPath";

const AcademicsManagement = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [academicsManagement, setAcademicsManagement] = useState({});
  const [academicManagementTable, setAcademicManagementTable] = useState([]);
  // Added by - Ashlekh on 22-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Academics Management", path: "/faculty/management" },
    ]);
    window.scrollTo(0, 0);
    academicsManagementDetails();
  }, []);
  // End of code - Ashlekh on 22-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 22-03-2025
  // Reason - To get details from backend
  const academicsManagementDetails = async () => {
    try {
      const response = await getAcademicsManagementDetailsAPI();
      setAcademicsManagement(response?.academics_management_details);
      setAcademicManagementTable(response?.academic_management_table_details);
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
          {academicsManagement?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + academicsManagement?.image}
                alt=""
              />
            </div>
          ) : null}
          <NavigationPath navigationPathArray={navigationPath} />
          {academicsManagement?.description ||
          academicsManagement?.description?.length > 0 ||
          academicManagementTable?.length > 0
          ? (
            <div className={`${style.pageTitle}`}>Academics Management</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {academicsManagement?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(academicsManagement?.description)}{" "}
            </div>
          ) : null}
          {/* Added by - Ashlekh on 18-04-2025
          Reason - To add academic managment table */}
          {academicManagementTable?.length > 0 && (
            <div>
              {academicsManagement?.description && (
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
                    {academicManagementTable?.map((item, index) => (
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
          {/* End of code - Ashlekh on 18-04-2025
          Reason - To add academic management table */}
        </div>
      ) : (
        <div className={style.loaderContent}>
          <img style={{ height: "30vh" }} src="/adyant_loader.gif" />
        </div>
      )}
    </div>
  );
};
export default AcademicsManagement;
