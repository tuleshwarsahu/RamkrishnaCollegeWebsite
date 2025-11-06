/**
 * Created by - Ashlekh on 15-03-2025
 * Reason - To create Other Staff Member page
 */

import { useEffect, useState, useContext } from "react";
import style from "./OtherStaffMembers.module.css";
import parse from "html-react-parser";
import { getOtherStaffMemberDetailsAPI } from "../../../Api/services";
import { GlobalContext } from "../../../context/Context";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";

const OtherStaffMembers = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [otherStaffMemberContent, setOtherStaffMemberContent] = useState({});
  // Added by - Ashlekh on 15-04-2025
  // Reason - useState to store other members list
  const [otherStaffMembersList, setOtherStaffMembersList] = useState([]);
  // End of code - Ashlekh on 15-04-2025
  // Reason - useState to store other members list
  // Added by - Ashlekh on 15-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Other Staff Members", path: "/other_staff" },
    ]);
    window.scrollTo(0, 0);
    otherStaffMemberDetails();
  }, []);
  // End of code - Ashlekh on 15-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 15-03-2025
  // Reason - To get details from backend
  const otherStaffMemberDetails = async () => {
    try {
      const response = await getOtherStaffMemberDetailsAPI();
      setOtherStaffMemberContent(response?.other_staff_members_details);
      // Added by - Ashlekh on 15-04-2025
      // Reason - To set Other Staff Members List (from response)
      setOtherStaffMembersList(response?.other_staff_members_list_details)
      // End of code - Ashlekh on 15-04-2025
      // Reason - To set Other Staff Members List (from response)
    } catch (error) {
      console.error("Error fetching about us details:", error);
    } finally {
      setShowContent(true);
    }
  };
  // End of code - Ashlekh on 15-03-2025
  // Reason - To get details from backend
  return (
    <div>
      {showContent ? (
        <div className={`${style.mainContainer}`}>
          {otherStaffMemberContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + otherStaffMemberContent?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {otherStaffMemberContent?.description ||
          otherStaffMemberContent?.description?.length > 0 ||
          otherStaffMembersList?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Other Staff Members</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {otherStaffMemberContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(otherStaffMemberContent?.description)}{" "}
            </div>
          ) : null}
          {/* Added by - Ashlekh on 15-04-2025
          Reason - To display Other Staff Members list */}
          {otherStaffMembersList?.length > 0 && (
            <div>
              {otherStaffMemberContent?.description && (
                <div className={`${style.academicCalendarTitle}`}>
                  Other Staff Members List
                </div>
              )}
              <div className={`${style.academicCalendarTable}`}>
                <table className={`${style.tableHeading}`}>
                  <thead>
                    <tr>
                      <th className={style.tableHeader}>Name</th>
                      <th className={style.tableHeader}>Designation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {otherStaffMembersList?.map((item, index) => (
                      <tr key={index}>
                        <td className={style.tableCell}>{item.name}</td>
                        <td className={style.tableCell}>
                          {item.designation}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {/* End of code - Ashlekh on 15-04-2025
          Reason - To display Other Staff Members list */}
        </div>
      ) : (
        <div className={style.loaderContent}>
          <img style={{ height: "30vh" }} src="/adyant_loader.gif" />
        </div>
      )}
    </div>
  );
};
export default OtherStaffMembers;
