/**
 * Created by - Ashlekh on 22-03-2025
 * Reason - To create Computers page
 */

import { useEffect, useState, useContext } from "react";
import style from "./Computers.module.css";
import parse from "html-react-parser";
import { getComputerDetailsAPI } from "../../../../Api/services";
import { GlobalContext } from "../../../../context/Context";
import config from "../../../../Api/config";
import NavigationPath from "../../../../components/NavigationPath/NavigationPath";

const Computers = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [computersContent, setComputersContent] = useState({});
  const [facultyTable, setFacultyTable] = useState([]);
  // Added by - Ashlekh on 22-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Computers", path: "/faculty/computers" },
    ]);
    window.scrollTo(0, 0);
    computersPageDetails();
  }, []);
  // End of code - Ashlekh on 22-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 22-03-2025
  // Reason - To get details from backend
  const computersPageDetails = async () => {
    try {
      const response = await getComputerDetailsAPI();
      setComputersContent(response?.computer_details);
      setFacultyTable(response?.computer_faculty_table_details);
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
          {computersContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + computersContent?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {computersContent?.description ||
          computersContent?.description?.length > 0 ||
          facultyTable?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Computers</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {computersContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(computersContent?.description)}{" "}
            </div>
          ) : null}
          {/* Added by - Ashlekh on 19-04-2025
          Reason - To add faculty table */}
          {facultyTable?.length > 0 && (
            <div>
              {computersContent?.description && (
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
export default Computers;
