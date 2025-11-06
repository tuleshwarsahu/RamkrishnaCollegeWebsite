/**
 * Created by - Ashish Dewangan on 08-07-2024
 * Reason - Created login page
 */
import { useContext, useEffect, useState } from "react";

import loginStyle from "./Login.module.css";

import { Link, useLocation, useNavigate } from "react-router-dom";
import { login } from "../../Api/services";
import {
  checkIfMinimumThanMinValue,
  checkIsEmailInvalid,
  checkIsEmpty,
} from "../../utils/validations";

import { GlobalContext } from "../../context/Context";

const Login = (props) => {
  const { user, setUser } = useContext(GlobalContext);
  const navigate = useNavigate();
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  /**
   * Added by - Ashish Dewangan on 08-07-2024
   * Reason - To navigate to home page if token exists
   */
  useEffect(() => {
    if (localStorage.getItem("access")) {
      navigate("/");
    }
  }, []);
  /**
   * End of addition by - Ashish Dewangan on 08-07-2024
   * Reason - To navigate to home page if token exists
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
   * Reason - To post login details when user submits the form
   */
  const postLoginDetails = async (e) => {
    const data = {
      email: e.target.email.value,
      password: e.target.password.value,
    };
    if (isValidOnSubmit(data)) {
      const response = await login(data);
      console.log(response);

      if (response.refresh) {
        localStorage.setItem("refresh", response.refresh);
        localStorage.setItem("access", response.access);
        setUser(response.user);
        navigate("/");
      }
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    postLoginDetails(e);
  };

  /**
   * End of code addition by - Ashish Dewangan on 08-07-2024
   * Reason - To post login details when user submits the form
   */
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className={`${loginStyle.formInputContainer}`}>
          <input
            className={`${loginStyle.formInput}`}
            type="text"
            name="email"
            maxLength={50}
            onChange={(e) => setEmailError("")}
            onBlur={(e) => isValidOnBlur("email", e.target.value)}
          />
          <div className={`${loginStyle.formInputError}`}>{emailError}</div>
        </div>
        <div className={`${loginStyle.formInputContainer}`}>
          <input
            className={`${loginStyle.formInput}`}
            type="password"
            autoComplete="new-password"
            name="password"
            maxLength={12}
            onChange={(e) => setPasswordError("")}
            onBlur={(e) => isValidOnBlur("password", e.target.value)}
          />
          <div className={`${loginStyle.formInputError}`}>{passwordError}</div>
        </div>
        <div className={`${loginStyle.formButtonContainer}`}>
          <input type="submit" value={"Login"} />
        </div>
        <Link to="/signup">Signup</Link>
      </form>
    </div>
  );
};

export default Login;
