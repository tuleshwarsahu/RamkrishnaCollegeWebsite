/**
 * Created by - Ashlekh on 15-03-2025
 * Reason - To create Administrative page
 */

import { useEffect, useState, useContext } from "react";
import style from "./AdministrativeStaff.module.css";
import parse from "html-react-parser";
import { getAdministrativeStaffDetailsAPI } from "../../../Api/services";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";
import { GlobalContext } from "../../../context/Context";
import config from "../../../Api/config";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
} from '@mui/material';

const AdministrativeStaff = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [administrativeStaffContent, setAdministrativeStaffContent] = useState(
    {}
  );
  // Added by - Ashlekh on 14-04-2025
  // Reason - useState to store admin staff details list
  const [administrativeMemberList, setAdministrativeMemberList] = useState([]);
  // End of code - Ashlekh on 14-04-2025
  // Reason - useState to store admin staff details list
  // Added by - Ashlekh on 15-03-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Administrative Staff", path: "/admin_staff" },
    ]);
    window.scrollTo(0, 0);
    administrativeStaffDetails();
  }, []);
  // End of code - Ashlekh on 15-03-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 15-03-2025
  // Reason - To get details from backend
  const administrativeStaffDetails = async () => {


    try {
      const response = await getAdministrativeStaffDetailsAPI();
      setAdministrativeStaffContent(response?.administrative_staff_details);
      // Added by - Ashlekh on 14-04-2025
      // Reason - To set administrative staff list in useState
      setAdministrativeMemberList(response?.administrative_member_details);
      // End of code - Ashlekh on 14-04-2025
      // Reason - To set administrative staff list in useState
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
          {administrativeStaffContent?.image ? (
            <div className={`${style.bannerImage}`}>
              <img
                className={`${style.image}`}
                src={config.baseURL + administrativeStaffContent?.image}
                alt=""
              />
            </div>
          ) : null}

          <NavigationPath navigationPathArray={navigationPath} />
          {administrativeStaffContent?.description ||
          administrativeStaffContent?.description?.length > 0 ||
          administrativeMemberList?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Administrative Staff</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {administrativeStaffContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(administrativeStaffContent?.description)}{" "}
            </div>
          ) : null}
          {/* Added by - Ashlekh on 14-04-2025
          Reason - To display administrative staff member details */} 
          
          
          <Box my={4}>
      {administrativeStaffContent?.description && (
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          College Administration
        </Typography>
      )}
    
      <TableContainer component={Paper} elevation={3}>
        <Table sx={{
          '& th, & td': {
            borderRight: '1px solid #ddd',
          },
          '& th:last-child, & td:last-child': {
            borderRight: 'none',
          },
        }}>
         
          <TableHead>
            <TableRow sx={{ backgroundColor: 'rgba(229, 236, 232, 1)'}}>
              <TableCell align="center"><strong>Photo</strong></TableCell>
              <TableCell align="center"><strong>Name</strong></TableCell>
              <TableCell align="center"><strong>Designation</strong></TableCell>
              <TableCell align="center"><strong>Educational Qualification</strong></TableCell>
              <TableCell align="center"><strong>Contact Number</strong></TableCell>
              <TableCell align="center"><strong>Email</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {administrativeMemberList.map((item, index) => (
              <TableRow key={index} hover sx={{
                '&:hover': {
                  backgroundColor: '#4682b4',
                '& td': {
                    backgroundColor: '#7b9199',
                    color: '#fff', 
                  },
                },
              }} >
                <TableCell align="center"  sx={{ py: 0.5 }}>
                  
                  <Box display="flex" justifyContent="center" alignItems="center" height="70%">
                  <img
                    src={config.baseURL + item.image}
                    alt={item.name}
                    style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 4}}
                  />
                  </Box>
                </TableCell>
                <TableCell align="center">
                  <Typography fontWeight="500">{item.name}</Typography>
                </TableCell>
                <TableCell align="center">{item.designation}</TableCell>
                <TableCell align="center">{item.educational_qualification}</TableCell>
                <TableCell align="center">{item.contact_number}</TableCell>
                <TableCell align="center">{item.email}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      </Box>
         
          {/* {administrativeMemberList?.length > 0 && (
            <div>
              {administrativeStaffContent?.description && (
                <div className={`${style.collegeAdministrativeTitle}`}>
                  College Adminstration
                </div>
              )}
              <div className={`${style.administrativeStaffTable}`}>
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
                    {administrativeMemberList?.map((item, index) => (
                      <tr key={index}>
                        <td className={`${style.tableCell}`}>
                          <img
                            className={`${style.administrativeStaffImage}`}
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
          )} */}
          {/* End of code - Ashlekh on 14-04-2025
          Reason - To display administrative staff member details */}
        </div>
      ) : (
        <div className={style.loaderContent}>
          <img style={{ height: "30vh" }} src="/adyant_loader.gif" />
        </div>
      )}
    </div>
  );
};
export default AdministrativeStaff;
