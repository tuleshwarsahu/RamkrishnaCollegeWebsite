/**
 * Created by - Ashish Dewangan on 08-07-2024
 * Reason - Created signup page
 */
import { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import signupStyle from "./Signup.module.css";


import {
  checkIfMinimumThanMinValue,
  checkIsEmailInvalid,
  checkIsEmpty,
} from "../../utils/validations";
import { signup } from "../../Api/services";

const Signup = (props) => {
  const navigate = useNavigate();
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [contactNumberError, setContactNumberError] = useState("");
  const [firstNameError, setFirstNameError] = useState("");
  const [lastNameError, setLastNameError] = useState("");
  /**
   * Added by - Ashish Dewangan on 08-07-2024
   * Reason - To navigate to home page if token does exist
   */
  useEffect(() => {
    if (localStorage.getItem("access")) {
      navigate("/");
    }
  }, []);
  /**
   * End of addition by - Ashish Dewangan on 08-07-2024
   * Reason - To navigate to home page if token does exist
   */

  /**
   * Added by - Ashish Dewangan on 08-07-2024
   * Reason - To validate input on blur
   */
  const isValidOnBlur = (input, value) => {
    if (input == "email") {
      if (checkIsEmpty(value)) {
        setEmailError("Please enter email address");
        return false;
      } else {
        if (checkIsEmailInvalid(value)) {
          setEmailError("Please type correct email format");
          return false;
        }
      }
    }
    if (input == "password") {
      if (checkIsEmpty(value)) {
        setPasswordError("Please enter password");
        return false;
      } else {
        if (checkIfMinimumThanMinValue(value, 8)) {
          setPasswordError("Password must contain 8 characters");
        }
      }
    }
  };
  /**
   * End of code by - Ashish Dewangan on 08-07-2024
   * Reason - To validate input on blur
   */

  /**
   * Added by - Ashish Dewangan on 08-07-2024
   * Reason - To validate input on form submit
   */
  const isValidOnSubmit = (data) => {
    if (checkIsEmpty(data.email)) {
      setEmailError("Please enter email address");
      return false;
    } else {
      if (checkIsEmailInvalid(data.email)) {
        setEmailError("Please type correct email format");
        return false;
      }
    }

    if (checkIsEmpty(data.password)) {
      setPasswordError("Please enter password");
      return false;
    } else {
      if (checkIfMinimumThanMinValue(data.password, 8)) {
        setPasswordError("Password must contain 8 characters");
      }
    }
    return true;
  };
  /**
   * End of code addition by - Ashish Dewangan on 08-07-2024
   * Reason - To validate input on form submit
   */

  /**
   * Added by - Ashish Dewangan on 08-07-2024
   * Reason - To post signup details when user submits the form
   */
  const postSignupDetails = async (e) => {
    const data = {
      email: e.target.email.value,
      password: e.target.password.value,
    };
    if (isValidOnSubmit(data)) {
      const response = await signup(data);
      console.log(response);
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    postSignupDetails(e);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className={`${signupStyle.formInputContainer}`}>
          <input
            className={`${signupStyle.formInput}`}
            type="text"
            name="email"
            maxLength={50}
            onChange={(e) => setEmailError("")}
            onBlur={(e) => isValidOnBlur("email", e.target.value)}
          />
          <div className={`${signupStyle.formInputError}`}>{emailError}</div>
        </div>
        <div className={`${signupStyle.formInputContainer}`}>
          <input
            className={`${signupStyle.formInput}`}
            type="password"
            autoComplete="new-password"
            name="password"
            maxLength={12}
            onChange={(e) => setPasswordError("")}
            onBlur={(e) => isValidOnBlur("password", e.target.value)}
          />
          <div className={`${signupStyle.formInputError}`}>{passwordError}</div>
        </div>
        <div className={`${signupStyle.formInputContainer}`}>
          <input
            className={`${signupStyle.formInput}`}
            type="password"
            autoComplete="new-password"
            name="confirm_password"
            maxLength={12}
            onChange={(e) => setConfirmPasswordError("")}
            onBlur={(e) => isValidOnBlur("confirm_password", e.target.value)}
          />
          <div className={`${signupStyle.formInputError}`}>
            {confirmPasswordError}
          </div>
        </div>

        <div className={`${signupStyle.formInputContainer}`}>
          <input
            className={`${signupStyle.formInput}`}
            type="text"
            name="first_name"
            maxLength={50}
            onChange={(e) => setFirstNameError("")}
            onBlur={(e) => isValidOnBlur("first_name", e.target.value)}
          />
          <div className={`${signupStyle.formInputError}`}>
            {firstNameError}
          </div>
        </div>

        <div className={`${signupStyle.formInputContainer}`}>
          <input
            className={`${signupStyle.formInput}`}
            type="text"
            name="last_name"
            maxLength={50}
            onChange={(e) => setLastNameError("")}
            onBlur={(e) => isValidOnBlur("last_name", e.target.value)}
          />
          <div className={`${signupStyle.formInputError}`}>{lastNameError}</div>
        </div>

        <div className={`${signupStyle.formInputContainer}`}>
          <input
            className={`${signupStyle.formInput}`}
            type="text"
            name="contact_number"
            maxLength={50}
            onChange={(e) => setContactNumberError("")}
            onBlur={(e) => isValidOnBlur("contact_number", e.target.value)}
          />
          <div className={`${signupStyle.formInputError}`}>
            {contactNumberError}
          </div>
        </div>

        <div className={`${signupStyle.formButtonContainer}`}>
          <input type="submit" value={"Signup"} />
        </div>
        <Link to="/login">Login</Link>
      </form>
    </div>
  );
};

export default Signup;
