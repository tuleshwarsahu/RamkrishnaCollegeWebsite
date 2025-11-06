/**
 * Created by - Ashlekh on 22-03-2025
 * Reason - To create Commerce page
 */
import { useEffect, useState, useContext } from "react";
import style from "./Commerce.module.css";
import parse from "html-react-parser";
import { getCommerceDetailsAPI } from "../../../../Api/services";
import { GlobalContext } from "../../../../context/Context";
import config from "../../../../Api/config";
import NavigationPath from "../../../../components/NavigationPath/NavigationPath";

const Commerce = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [commerceContent, setCommerceContent] = useState({});
  const [facultyTable, setFacultyTable] = useState([]);
  // Added by - Ashlekh on 22-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Commerce", path: "/faculty/commerce" },
    ]);
    window.scrollTo(0, 0);
    commerceDetails();
  }, []);
  // End of code - Ashlekh on 22-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 22-03-2025
  // Reason - To get details from backend
  const commerceDetails = async () => {
    try {
      const response = await getCommerceDetailsAPI();
      setCommerceContent(response?.commerce_details);
      setFacultyTable(response?.commerce_faculty_details);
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
          {commerceContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + commerceContent?.image}
                alt=""
              />
            </div>
          ) : null}
          <NavigationPath navigationPathArray={navigationPath} />
          {commerceContent?.description ||
          commerceContent?.description?.length > 0 ||
          facultyTable?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Commerce</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {commerceContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(commerceContent?.description)}{" "}
            </div>
          ) : null}
          {/* Added by - Ashlekh on 19-04-2025
          Reason - To add faculty table */}
          {facultyTable?.length > 0 && (
            <div>
              {commerceContent?.description && (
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
export default Commerce;
