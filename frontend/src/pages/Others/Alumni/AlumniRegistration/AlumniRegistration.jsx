/**
 * Created by - Ashlekh on 31-03-2025
 * Reason - To have Alumni Registration page
 */

import { useContext, useEffect, useState } from "react";
import NavigationPath from "../../../../components/NavigationPath/NavigationPath";
import { GlobalContext } from "../../../../context/Context";
import style from "./AlumniRegistration.module.css";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Box, TextField, Grid, Typography, Button } from "@mui/material";
import {
  alumniRegistrationDetailsAPI,
  getAlumniRegistrationDetailsAPI,
} from "../../../../Api/services";
import notificationObject from "../../../../components/Widgets/Notification/Notification";
import config from "../../../../Api/config";
import parse from "html-react-parser";

const AlumniRegistration = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [showContent, setShowContent] = useState(false);
  const [pageContent, setPageContent] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    mobile_number: "",
    degree: "",
    year_passed_out: "",
    email: "",
    occupation: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Alumni Registration", path: "/alumni/registration" },
    ]);
    getAlumniRegistrationDetails();
  }, []);

  // Added by - Ashlekh on 01-04-2025
  // Reason - To get details from backend
  const getAlumniRegistrationDetails = async () => {
    try {
      const response = await getAlumniRegistrationDetailsAPI();
      setPageContent(response?.alumni_registration_detail);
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
      const response = await alumniRegistrationDetailsAPI({
        name: formData.name,
        mobile_number: formData.mobile_number,
        degree: formData.degree,
        year_passed_out: formData.year_passed_out,
        email: formData.email || null,
        occupation: formData.occupation,
      });

      if (response?.message) {
        notificationObject.success("Submitted Successfully");
        setFormData({
          name: "",
          mobile_number: "",
          degree: "",
          year_passed_out: "",
          email: "",
          occupation: "",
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
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const contactNumberRegex = /^[1-9]\d{9}$/;

    if (!formData.name) {
      newErrors.name = "Please enter name.";
    } else if (!nameRegex.test(formData.name)) {
      newErrors.name = "Only alphabets are allowed";
    }

    if (!formData.mobile_number) {
      newErrors.mobile_number = "Please Enter mobile number";
    } else if (!contactNumberRegex.test(formData.mobile_number.trim())) {
      newErrors.mobile_number = "Please enter valid mobile number.";
    }

    if (!formData.degree) {
      newErrors.degree = "Please enter your degree.";
    }
    if (!formData.year_passed_out) {
      newErrors.year_passed_out = "Please enter year passed out.";
    } else if (isNaN(formData.year_passed_out)) {
      newErrors.year_passed_out = "Enter a valid 4-digit year.";
    }

    if (!formData.occupation) {
      newErrors.occupation = "Please enter your present occupation.";
    }
    if (formData.email && !emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return (
    <div className={`${style.mainContainer}`}>
      <div className={`${style.navigationPathContainer}`}>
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
      </div>
      <div className={`${style.pageTitle}`}>Alumni Registration</div>
      {pageContent?.description ? (
        <div className={`${style.description}`}>
          {" "}
          {parse(pageContent?.description)}{" "}
        </div>
      ) : null}
      <div className={`${style.inputBoxContainer}`}>
        <TextField
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          fullWidth
          required
          error={!!errors.name}
          helperText={errors.name}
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
          style={{ marginBottom: "10px" }}
        />
        <TextField
          label="Degree"
          name="degree"
          value={formData.degree}
          onChange={handleChange}
          fullWidth
          required
          error={!!errors.degree}
          helperText={errors.degree}
          style={{ marginBottom: "10px" }}
        />
        <TextField
          label="Year Passed Out"
          name="year_passed_out"
          value={formData.year_passed_out}
          onChange={handleChange}
          fullWidth
          required
          error={!!errors.year_passed_out}
          helperText={errors.year_passed_out}
          style={{ marginBottom: "10px" }}
        />
        <TextField
          label="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          fullWidth
          error={!!errors.email}
          helperText={errors.email}
          style={{ marginBottom: "10px" }}
        />
        <TextField
          label="Occupation"
          name="occupation"
          value={formData.occupation}
          onChange={handleChange}
          fullWidth
          required
          error={!!errors.occupation}
          helperText={errors.occupation}
          style={{ marginBottom: "10px" }}
        />
        <Button
          className={style.submitButton}
          variant="contained"
          color="primary"
          onClick={handleSubmit}
          // fullWidth
        >
          Submit
        </Button>
      </div>
    </div>
  );
};
export default AlumniRegistration;
