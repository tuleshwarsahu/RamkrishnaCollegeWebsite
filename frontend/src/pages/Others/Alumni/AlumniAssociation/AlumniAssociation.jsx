/**
 * Created by - Ashlekh on 29-03-2025
 * Reason - To create Alumni Association page
 */

import { useEffect, useState, useContext } from "react";
import style from "./AlumniAssociation.module.css";
import parse from "html-react-parser";
import { GlobalContext } from "../../../../context/Context";
import NavigationPath from "../../../../components/NavigationPath/NavigationPath";
import { getAlumniAssociationDetailsAPI } from "../../../../Api/services";
import config from "../../../../Api/config";

const AlumniAssociation = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [pageContent, setPageContent] = useState({});
  const [alumniMemberDetails, setAlumniMemberDetails] = useState([]);
  // Added by - Ashlekh on 29-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Alumni Association", path: "/alumni/association" },
    ]);
    window.scrollTo(0, 0);
    getAlumniAssociationDetails();
  }, []);
  // End of code - Ashlekh on 29-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 29-03-2025
  // Reason - To get details from backend
  const getAlumniAssociationDetails = async () => {
    try {
      const response = await getAlumniAssociationDetailsAPI();
      setPageContent(response?.alumni_details);
      setAlumniMemberDetails(response?.alumni_member_details);
    } catch (error) {
      console.error("Error fetching details:", error);
    } finally {
      setShowContent(true);
    }
  };
  // End of code - Ashlekh on 29-03-2025
  // Reason - To get details from backend
  return (
    <div>
      {showContent ? (
        <div className={`${style.mainContainer}`}>
          {pageContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + pageContent?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {pageContent?.description ||
          pageContent?.description?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Alumni Association</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {pageContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(pageContent?.description)}{" "}
            </div>
          ) : null}
          {alumniMemberDetails?.length > 0 && (
            <div>
              <div className={`${style.alumniMemberTitle}`}>
                Alumni Members
              </div>
              <div className={`${style.alumniMemberTable}`}>
                <table className={`${style.tableHeading}`}>
                  <thead>
                    <tr>
                    <th className={style.tableHeader}>S.No</th>
                      <th className={style.tableHeader}>Name</th>
                      <th className={style.tableHeader}>Post</th>
                    </tr>
                  </thead>
                  <tbody>
                    {alumniMemberDetails?.map((member, index) => (
                      <tr key={index}>
                        <td className={style.tableCell}>{index + 1}</td>
                        <td className={style.tableCell}>{member.name}</td>
                        <td className={style.tableCell}>{member.post}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className={style.loaderContent}>
          <img style={{ height: "30vh" }} src="/adyant_loader.gif" />
        </div>
      )}
    </div>
  );
};
export default AlumniAssociation;
