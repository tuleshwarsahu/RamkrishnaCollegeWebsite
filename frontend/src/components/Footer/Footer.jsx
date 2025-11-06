import React, { useContext, useEffect, useState } from "react";
import footerStyle from "./footer.module.css";
import { GlobalContext } from "../../context/Context";
import {
  MdOutlineEmail,
  MdOutlinePhoneAndroid,
  MdOutlineLocationOn,
  MdOutlinePhone,
} from "react-icons/md";
import { certificate, getFooterDetailsAPI } from "../../Api/services";
import config, { baseURL } from "../../Api/config";
import { Link } from "react-router-dom";
import { FloatingWhatsApp } from "react-floating-whatsapp";
import TopToPage from "../TopToPage/TopToPage";

const Footer = () => {
  const { settingDetail, setSettingDetail } = useContext(GlobalContext);
  const [footerLinks, setFooterLinks] = useState([]);
  // const [certificates, setCertificates] = useState([]);
  // const fetchCertificatesData = async () => {
  //   try {
  //     const response = await certificate();
  //     setCertificates(response.certificates);
  //   } catch (error) {
  //     console.error("Error fetching certificate details:", error);
  //   }
  // };
  const getFooterData = async () => {
    try {
      // const response = await certificate();
      // setCertificates(response.certificates);
      const response = await getFooterDetailsAPI();
      setFooterLinks(response?.footer_link_detail);
    } catch (error) {
      console.error("Error fetching certificate details:", error);
    }
  };
  useEffect(() => {
    // fetchCertificatesData();
    getFooterData();
  }, []);
  return (
    <div>
      <div className={`${footerStyle.footerContainer}`}>
        {settingDetail?.whatsapp_number?.trim()?.length > 0 && (
          <div className={`${footerStyle.whatsAppIcon}`} draggable={true}>
            <FloatingWhatsApp
              style={{ left: 30 }}
              buttonStyle={{ left: 30, width: 40, height: 40 }}
              phoneNumber={`91${settingDetail.whatsapp_number}`}
              avatar={settingDetail.logo ? baseURL + settingDetail.logo : null}
              accountName="Ramkrishna"
              allowClickAway={true}
            />
          </div>
        )}
        <div className={`${footerStyle.flexRow}`}>
          {/* <div className={`${footerStyle.flexColumn}`}> */}
          <div className={`${footerStyle.flexColumn1}`}>
            <div className={`${footerStyle.columnTitle}`}>Get in touch</div>

            <div className={`${footerStyle.columnContent}`}>
              {settingDetail?.office_address &&
                settingDetail?.office_address?.trim()?.length > 0 && (
                  <div className={`${footerStyle.contentText}`}>
                    <div>
                      <MdOutlineLocationOn
                        className={`${footerStyle.contentIcon}`}
                      />
                    </div>
                    <div className={footerStyle.contactContainer}>
                      <div className={footerStyle.contactHeading}>
                        Office address:
                      </div>
                      <div className={footerStyle.contactContent}>
                        {settingDetail?.office_address}
                      </div>
                    </div>
                  </div>
                )}
              {settingDetail?.factory_address &&
                settingDetail?.factory_address?.trim()?.length > 0 && (
                  <div
                    className={`${footerStyle.contentText} ${footerStyle.factoryAddress}`}
                  >
                    <div>
                      <MdOutlineLocationOn
                        className={`${footerStyle.contentIcon}`}
                      />
                    </div>
                    <div className={footerStyle.contactContainer}>
                      <div className={footerStyle.contactHeading}>
                        Factory address:
                      </div>
                      <div className={footerStyle.contactContent}>
                        {settingDetail?.factory_address}
                      </div>
                    </div>
                  </div>
                )}
              {settingDetail?.career_contact_number &&
                settingDetail?.career_contact_number?.trim()?.length > 0 && (
                  <div className={`${footerStyle.contentText}`}>
                    <div>
                      <MdOutlinePhone
                        className={`${footerStyle.contentIcon}`}
                      />
                    </div>
                    <div className={footerStyle.contactContainer}>
                      <div className={footerStyle.contactHeading}>
                        For general query:
                      </div>
                      <div className={footerStyle.contactContent}>
                        {settingDetail?.career_contact_number}
                      </div>
                    </div>
                  </div>
                )}
              {settingDetail?.business_contact_number &&
                settingDetail?.business_contact_number?.trim()?.length > 0 && (
                  <div className={`${footerStyle.contentText}`}>
                    <div>
                      <MdOutlinePhone
                        className={`${footerStyle.contentIcon}`}
                      />
                    </div>
                    <div className={footerStyle.contactContainer}>
                      <div className={footerStyle.contactHeading}>
                        {/* For institutional business and tenders: */}
                        Contact Number
                      </div>
                      <div className={footerStyle.contactContent}>
                        {settingDetail?.business_contact_number}
                      </div>
                    </div>
                  </div>
                )}
              {settingDetail?.email ||
              settingDetail?.email?.trim()?.length > 0 ||
              settingDetail?.second_email ||
              settingDetail?.second_email?.trim()?.length > 0 ? (
                <div className={footerStyle.contentText}>
                  <div>
                    <MdOutlineEmail className={footerStyle.contentIcon} />
                  </div>
                  <div className={footerStyle.contactContainer}>
                    <div className={footerStyle.contactHeading}>Email:</div>
                    <div className={footerStyle.contactContent}>
                      {settingDetail?.email ||
                      settingDetail?.email?.trim()?.length > 0 ? (
                        <div style={{ marginBottom: 3 }}>
                          {settingDetail?.email}
                        </div>
                      ) : null}
                      {settingDetail?.second_email ||
                      settingDetail?.second_email?.trim()?.length > 0 ? (
                        <div style={{ marginBottom: 3 }}>
                          {settingDetail?.second_email}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              ) : null}
              {settingDetail?.hr_email &&
                settingDetail?.hr_email?.trim()?.length > 0 && (
                  <div
                    className={`${footerStyle.contentText} ${footerStyle.hrEmail}`}
                  >
                    <div>
                      <MdOutlineEmail
                        className={`${footerStyle.contentIcon}`}
                      />
                    </div>
                    <div className={footerStyle.contactContainer}>
                      <div className={footerStyle.contactHeading}>
                        Hr email:
                      </div>
                      <div className={footerStyle.contactContent}>
                        {/* {settingDetail?.email} */}
                        {settingDetail?.hr_email}
                      </div>
                    </div>
                  </div>
                )}
              {settingDetail?.domestic_sales_contact_number &&
                settingDetail?.domestic_sales_contact_number?.trim()?.length >
                  0 && (
                  <div className={`${footerStyle.contentText}`}>
                    <div>
                      <MdOutlinePhone
                        className={`${footerStyle.contentIcon}`}
                      />
                    </div>
                    <div className={footerStyle.contactContainer}>
                      <div className={footerStyle.contactHeading}>
                        For domestic sales:
                      </div>
                      <div className={footerStyle.contactContent}>
                        {settingDetail?.domestic_sales_contact_number}
                      </div>
                    </div>
                  </div>
                )}
              {settingDetail?.international_sales_contact_number ||
              settingDetail?.international_sales_contact_number?.trim()
                ?.length > 0 ||
              settingDetail?.first_email_for_international_sales ||
              settingDetail?.first_email_for_international_sales?.trim()
                ?.length > 0 ||
              settingDetail?.second_email_for_international_sales ||
              settingDetail?.second_email_for_international_sales?.trim()
                ?.length > 0 ? (
                <div
                  className={`${footerStyle.contentText} ${footerStyle.internationalSalesNumberContainer}`}
                >
                  <div>
                    <MdOutlineEmail className={footerStyle.contentIcon} />
                  </div>
                  <div className={footerStyle.contactContainer}>
                    <div className={footerStyle.contactHeading}>
                      For international sales:
                    </div>
                    <div className={footerStyle.contactContent}>
                      {settingDetail?.international_sales_contact_number ||
                      settingDetail?.international_sales_contact_number?.trim()
                        ?.length > 0 ? (
                        <div style={{ marginBottom: 3 }}>
                          {settingDetail?.international_sales_contact_number}
                        </div>
                      ) : null}
                      {settingDetail?.first_email_for_international_sales ||
                      settingDetail?.first_email_for_international_sales?.trim()
                        ?.length > 0 ? (
                        <div style={{ marginBottom: 3 }}>
                          {settingDetail?.first_email_for_international_sales}
                        </div>
                      ) : null}
                      {settingDetail?.second_email_for_international_sales ||
                      settingDetail?.second_email_for_international_sales?.trim()
                        ?.length > 0 ? (
                        <div style={{ marginBottom: 3 }}>
                          {settingDetail?.second_email_for_international_sales}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
          {/* <div className={`${footerStyle.flexColumn}`}> */}
          <div className={`${footerStyle.flexColumn2}`}>
            <div className={`${footerStyle.columnTitle}`}>Quick Access</div>
            {/* <div className={`${footerStyle.columnContent}`}> */}
            <div className={`${footerStyle.impLinkColumn}`}>
              <div className={`${footerStyle.column1}`}>
                <div className={`${footerStyle.contentText} `}>
                  <Link
                    to="/privacy-policy"
                    className={`${footerStyle.linkText} `}
                    style={{ marginBottom: "6px" }}
                  >
                    Privacy Policy
                  </Link>
                  <span className={`${footerStyle.orOperator} `}> || </span>
                </div>
                <div className={`${footerStyle.contentText} `}>
                  <Link
                    to="/"
                    className={`${footerStyle.linkText} `}
                    style={{ marginBottom: "6px" }}
                  >
                    Home
                  </Link>
                  <span className={`${footerStyle.orOperator} `}> || </span>
                </div>
                <div className={`${footerStyle.contentText} `}>
                  <Link
                    to="/about_college/vision"
                    className={`${footerStyle.linkText} `}
                    style={{ marginBottom: "6px" }}
                  >
                    Vision
                  </Link>
                  <span className={`${footerStyle.orOperator} `}> || </span>
                </div>

                <div className={`${footerStyle.contentText} `}>
                  <Link
                    to="/about_college/mission"
                    className={`${footerStyle.linkText} `}
                    style={{ marginBottom: "6px" }}
                  >
                    Mission
                  </Link>
                  <span className={`${footerStyle.orOperator} `}> || </span>
                </div>

                <div className={`${footerStyle.contentText} `}>
                  <Link
                    to="/about_college/objectives"
                    className={`${footerStyle.linkText} `}
                    style={{ marginBottom: "6px" }}
                  >
                    {/* Why us */}
                    Objectives
                  </Link>
                  <span className={`${footerStyle.orOperator} `}> || </span>
                </div>
                <div className={`${footerStyle.contentText} `}>
                  <span className={`${footerStyle.orOperator} `}> || </span>
                </div>
              </div>

              <div className={`${footerStyle.column2}`}>
                <div className={`${footerStyle.contentText} `}>
                  <Link
                    to="/terms-and-conditions"
                    className={`${footerStyle.linkText} `}
                    style={{ marginBottom: "6px" }}
                  >
                    T&C
                  </Link>
                  <span className={`${footerStyle.orOperator} `}> || </span>
                </div>
                <div className={`${footerStyle.contentText} `}>
                  <Link
                    to="/principal_desk"
                    className={`${footerStyle.linkText} `}
                    style={{ marginBottom: "6px" }}
                  >
                    Principal's desk
                  </Link>
                  <span className={`${footerStyle.orOperator} `}> || </span>
                </div>
                <div className={`${footerStyle.contentText} `}>
                  <Link
                    to="/gallery"
                    className={`${footerStyle.linkText} `}
                    style={{ marginBottom: "6px" }}
                  >
                    {/* gallery */}
                    Gallery
                  </Link>
                  <span className={`${footerStyle.orOperator} `}> || </span>
                </div>

                <div className={`${footerStyle.contentText} `}>
                  <Link
                    to="/management"
                    className={`${footerStyle.linkText} `}
                    style={{ marginBottom: "6px" }}
                  >
                    Management
                  </Link>
                  <span className={`${footerStyle.orOperator} `}> || </span>
                </div>

                <div className={`${footerStyle.contentText} `}>
                  <Link
                    to="/contact-us"
                    className={`${footerStyle.linkText} `}
                    style={{ marginBottom: "6px" }}
                  >
                    {/* Contact us */}
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className={`${footerStyle.flexColumn2ForMobile}`}>
            <div className={`${footerStyle.columnTitle}`}>Quick Access</div>
            <div className={`${footerStyle.impLinkColumnForMobile}`}>
              <div className={`${footerStyle.contentText} `}>
                <Link
                  to="/privacy-policy"
                  className={`${footerStyle.linkText} `}
                  style={{ marginBottom: "6px" }}
                >
                  Privacy Policy
                </Link>
                <span className={`${footerStyle.orOperator} `}> || </span>
              </div>
              <div className={`${footerStyle.contentText} `}>
                <Link
                  to="/terms-and-conditions"
                  className={`${footerStyle.linkText} `}
                  style={{ marginBottom: "6px" }}
                >
                  T&C
                </Link>
                <span className={`${footerStyle.orOperator} `}> || </span>
              </div>
              <div className={`${footerStyle.contentText} `}>
                <Link
                  to="/"
                  className={`${footerStyle.linkText} `}
                  style={{ marginBottom: "6px" }}
                >
                  Home
                </Link>
                <span className={`${footerStyle.orOperator} `}> || </span>
              </div>
              <div className={`${footerStyle.contentText} `}>
                <Link
                  to="/about_college/vision"
                  className={`${footerStyle.linkText} `}
                  style={{ marginBottom: "6px" }}
                >
                  Vision
                </Link>
                <span className={`${footerStyle.orOperator} `}> || </span>
              </div>
              <div className={`${footerStyle.contentText} `}>
                <Link
                  to="/about_college/mission"
                  className={`${footerStyle.linkText} `}
                  style={{ marginBottom: "6px" }}
                >
                  Mission
                </Link>
                <span className={`${footerStyle.orOperator} `}> || </span>
              </div>
              <div className={`${footerStyle.contentText} `}>
                <Link
                  to="/about_college/objectives"
                  className={`${footerStyle.linkText} `}
                  style={{ marginBottom: "6px" }}
                >
                  Objectives
                </Link>
                <span className={`${footerStyle.orOperator} `}> || </span>
              </div>
              <div className={`${footerStyle.contentText} `}>
                <Link
                  to="/principal_desk"
                  className={`${footerStyle.linkText} `}
                  style={{ marginBottom: "6px" }}
                >
                  Principal's Desk
                </Link>
                <span className={`${footerStyle.orOperator} `}> || </span>
              </div>
              <div className={`${footerStyle.contentText} `}>
                <Link
                  to="/gallery"
                  className={`${footerStyle.linkText} `}
                  style={{ marginBottom: "6px" }}
                >
                  Gallery
                </Link>
                <span className={`${footerStyle.orOperator} `}> || </span>
              </div>
              <div className={`${footerStyle.contentText} `}>
                <Link
                  to="/management"
                  className={`${footerStyle.linkText} `}
                  style={{ marginBottom: "6px" }}
                >
                  Management
                </Link>
                <span className={`${footerStyle.orOperator} `}> || </span>
              </div>
              <div className={`${footerStyle.contentText} `}>
                <Link
                  to="/contact-us"
                  className={`${footerStyle.linkText} `}
                  style={{ marginBottom: "6px" }}
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
          {footerLinks?.length > 0 && (
            <div className={`${footerStyle.flexColumn3}`}>
              <div className={`${footerStyle.columnTitle}`}>
                Important Links
              </div>

              <div className={`${footerStyle.columnContent}`}>
                {footerLinks?.map((item, index) => (
                  <div key={index} className={`${footerStyle.linkItem}`}>
                    <Link
                      to={item.url}
                      className={`${footerStyle.link}`}
                      target="_blank"
                    >
                      {item.name}
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <div className={`${footerStyle.bottomFooterContainer}`}>
        {/* <div className={` ${footerStyle.contentText} `}>  */}
        <div className={` ${footerStyle.poweredByContentText} `}>
          <Link
            className={`${footerStyle.poweredByLinkText} `}
            to={`https://adyant.co.in/`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Powered by Adyant SoftTech
          </Link>
        </div>
        {settingDetail?.copyright_text &&
          settingDetail?.copyright_text?.trim()?.length > 0 && (
            /* <div className={` ${footerStyle.contentText} `}> */
            <div className={` ${footerStyle.copyrightContentText} `}>
              <span className={`${footerStyle.footerVerticalLine}`}> || </span>
              {settingDetail?.copyright_text}
            </div>
          )}
      </div>
      <TopToPage />
    </div>
  );
};
export default Footer;
