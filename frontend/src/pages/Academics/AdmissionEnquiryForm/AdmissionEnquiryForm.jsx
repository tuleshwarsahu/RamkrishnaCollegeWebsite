/**
 * Created by - Ashlekh on 01-04-2025
 * Reason - To create Admission Enquiry page
 */
import { useEffect, useState, useContext } from "react";
import style from "./AdmissionEnquiryForm.module.css";
import parse from "html-react-parser";
import {
  getAdmissionEnquiryDetailAPI,
  postAdmissionRequestDetailsAPI,
} from "../../../Api/services";
import config from "../../../Api/config";
import NavigationPath from "../../../components/NavigationPath/NavigationPath";
import { GlobalContext } from "../../../context/Context";
import { Box, TextField, Grid, Typography, Button } from "@mui/material";
import notificationObject from "../../../components/Widgets/Notification/Notification";

const AdmissionEnquiryForm = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [pageContent, setPageContent] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    mobile_number: "",
    parent_or_guardian_name: "",
    parent_or_guardian_mobile_number: "",
    parent_or_guardian_occupation: "",
    course: "",
    passout_year: "",
    percentage: "",
    school_or_college: "",
    board_or_university: "",
  });
  const [errors, setErrors] = useState({});
  // Added by - Ashlekh on 01-04-2025
  // Reason - This useEffect will execute when page loads
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Admission Enquiry Form", path: "/admission_enquiry_form" },
    ]);
    window.scrollTo(0, 0);
    admissionEnquiryDetails();
  }, []);
  // End of code - Ashlekh on 01-04-2025
  // Reason - This useEffect will executes when page loads

  // Added by - Ashlekh on 01-04-2025
  // Reason - To get details from backend
  const admissionEnquiryDetails = async () => {
    try {
      const response = await getAdmissionEnquiryDetailAPI();
      setPageContent(response?.admission_enquiry_detail);
    } catch (error) {
      console.error("Error fetching details:", error);
    } finally {
      setShowContent(true);
    }
  };
  // End of code - Ashlekh on 01-04-2025
  // Reason - To get details from backend

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      const response = await postAdmissionRequestDetailsAPI({
        name: formData.name,
        mobile_number: formData.mobile_number,
        parent_or_guardian_name: formData.parent_or_guardian_name,
        parent_or_guardian_mobile_number:
          formData.parent_or_guardian_mobile_number || null,
        parent_or_guardian_occupation:
          formData.parent_or_guardian_occupation || null,
        course: formData.course,
        passout_year: formData.passout_year,
        percentage: formData.percentage
          ? parseFloat(formData.percentage)
          : null,
        school_or_college: formData.school_or_college || null,
        board_or_university: formData.board_or_university || null,
      });

      if (response?.message) {
        notificationObject.success("Submitted Successfully");
        setFormData({
          name: "",
          mobile_number: "",
          parent_or_guardian_name: "",
          parent_or_guardian_mobile_number: "",
          parent_or_guardian_occupation: "",
          course: "",
          passout_year: "",
          percentage: "",
          school_or_college: "",
          board_or_university: "",
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
        setErrors({});
      }
    } catch (error) {
      console.error("Error during submission:", error);
        notificationObject.error("Something went wrong. Please try again.");
    }
  };

  const validate = () => {
    const newErrors = {};
    const nameRegex = /^[A-Za-z\s]+$/;
    const contactNumberRegex = /^[1-9]\d{9}$/;
    const percentageRegex = /^[0-9]{1,2}(\.[0-9]{1,2})?$/;

    if (!formData.name) {
      newErrors.name = "Please enter your name.";
    } else if (!nameRegex.test(formData.name)) {
      newErrors.name = "Only alphabets are allowed.";
    }

    if (!formData.mobile_number) {
      newErrors.mobile_number = "Please enter your mobile number.";
    } else if (!contactNumberRegex.test(formData.mobile_number.trim())) {
      newErrors.mobile_number = "Please enter a valid 10-digit mobile number.";
    }

    if (!formData.parent_or_guardian_name) {
      newErrors.parent_or_guardian_name =
        "Please enter the name of your Parent/Guardian.";
    } else if (!nameRegex.test(formData.parent_or_guardian_name)) {
      newErrors.parent_or_guardian_name = "Only alphabets are allowed.";
    }

    if (!formData.passout_year) {
      newErrors.passout_year = "Please enter the year you passed out.";
    }

    if (!formData.course) {
      newErrors.course = "Please enter the course you are interested in.";
    }

    if (
      formData.percentage &&
      !percentageRegex.test(formData.percentage.trim())
    ) {
      newErrors.percentage = "Please enter a valid percentage (e.g., 56.78).";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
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
          {pageContent?.description || pageContent?.description?.length > 0 ? (
            <div className={`${style.pageTitle}`}>Admission Enquiry</div>
          ) : (
            <p className={style.noDetailsAvailableText}>No details available</p>
          )}
          {pageContent?.description ? (
            <div className={`${style.description}`}>
              {" "}
              {parse(pageContent?.description)}{" "}
            </div>
          ) : null}
          <div className={`${style.formTitle}`}>Admission Enquiry Form</div>
          <div className={`${style.formInputContainer}`}>
            <TextField
              label="Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              fullWidth
              required
              error={!!errors.name}
              helperText={errors.name}
              className={`${style.customTextField}`}
              style={{ marginBottom: "10px" }}
            />
            <TextField
              label="Mobile Number"
              name="mobile_number"
              value={formData.mobile_number}
              onChange={handleChange}
              fullWidth
              required
              error={!!errors.mobile_number}
              helperText={errors.mobile_number}
              className={`${style.customTextField}`}
              style={{ marginBottom: "10px" }}
            />
            <TextField
              label="Parents/Guardian Name"
              name="parent_or_guardian_name"
              value={formData.parent_or_guardian_name}
              onChange={handleChange}
              fullWidth
              required
              error={!!errors.parent_or_guardian_name}
              helperText={errors.parent_or_guardian_name}
              className={`${style.customTextField}`}
              style={{ marginBottom: "10px" }}
            />
            <TextField
              label="Parent/Guardian Phone Number"
              name="parent_or_guardian_mobile_number"
              value={formData.parent_or_guardian_mobile_number}
              onChange={handleChange}
              fullWidth
              error={!!errors.parent_or_guardian_mobile_number}
              helperText={errors.parent_or_guardian_mobile_number}
              className={`${style.customTextField}`}
              style={{ marginBottom: "10px" }}
            />
            <TextField
              label="Parent/Guardian Occupation"
              name="parent_or_guardian_occupation"
              value={formData.parent_or_guardian_occupation}
              onChange={handleChange}
              fullWidth
              error={!!errors.parent_or_guardian_occupation}
              helperText={errors.parent_or_guardian_occupation}
              className={`${style.customTextField}`}
              style={{ marginBottom: "10px" }}
            />
            <TextField
              label="Course (to be admitted in)"
              name="course"
              value={formData.course}
              onChange={handleChange}
              fullWidth
              required
              error={!!errors.course}
              helperText={errors.course}
              className={`${style.customTextField}`}
              style={{ marginBottom: "10px" }}
            />
            <TextField
              label="Course (passed out)"
              name="passout_year"
              value={formData.passout_year}
              onChange={handleChange}
              fullWidth
              required
              error={!!errors.passout_year}
              helperText={errors.passout_year}
              className={`${style.customTextField}`}
              style={{ marginBottom: "10px" }}
            />
            <TextField
              label="Percentage"
              name="percentage"
              value={formData.percentage}
              onChange={handleChange}
              fullWidth
              error={!!errors.percentage}
              helperText={errors.percentage}
              className={`${style.customTextField}`}
              style={{ marginBottom: "10px" }}
            />
            <TextField
              label="School/College"
              name="school_or_college"
              fullWidth
              value={formData.school_or_college}
              onChange={handleChange}
              error={!!errors.school_or_college}
              helperText={errors.school_or_college}
              className={`${style.customTextField}`}
              style={{ marginBottom: "10px" }}
            />
            <TextField
              label="Board/University"
              name="board_or_university"
              fullWidth
              value={formData.board_or_university}
              onChange={handleChange}
              error={!!errors.board_or_university}
              helperText={errors.board_or_university}
              className={`${style.customTextField}`}
              style={{ marginBottom: "10px" }}
            />
            <Button
              className={style.submitButton}
              variant="contained"
              color="primary"
              onClick={handleSubmit}
              //   fullWidth
            >
              Submit
            </Button>
          </div>
        </div>
      ) : (
        <div className={style.loaderContent}>
          <img style={{ height: "30vh" }} src="/adyant_loader.gif" />
        </div>
      )}
    </div>
  );
};
export default AdmissionEnquiryForm;
