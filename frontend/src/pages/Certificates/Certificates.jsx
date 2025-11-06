import React, { useContext, useEffect, useState } from "react";
import { certificate } from "../../Api/services";
import certificateStyle from "./Certificates.module.css";
import parse from "html-react-parser";
import { baseURL } from "../../Api/config";
import { GlobalContext } from "../../context/Context";
import NavigationPath from "../../components/NavigationPath/NavigationPath";

const Certificates = () => {
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);

  const [certificatePageDetails, setCertificatePageDetails] = useState("");
  const [certificates, setCertificates] = useState([]);
  const fetchCertificatesData = async () => {
    try {
      const response = await certificate();
      setCertificatePageDetails(response.certificate_page_content.page_content);
      setCertificates(response.certificates);
    } catch (error) {
      console.error("Error fetching certificate details:", error);
    }
  };
  
  useEffect(() => {
    setNavigationPath([
      { name: "Home", path: "/" },
      {name: "Services and certificates", path: "/certificates"}
    ]);

    window.scrollTo(0, 0);
    fetchCertificatesData();
  }, []);

  if (certificatePageDetails?.trim()?.length < 1 && certificates?.length < 1)
    
    return (
      <p className={certificateStyle.noDetailsAvailableText}>
        No details available
      </p>
    );

  return (
    <div className={certificateStyle.mainContainer}>
      <div className={certificateStyle.certificatePageContentContainer}>
        <NavigationPath navigationPathArray={navigationPath} />
        <div className={certificateStyle.pageTitle}>Services and Certificates</div>
        {certificatePageDetails?.trim()?.length > 1 &&
          parse(certificatePageDetails)}
      </div>

      {certificates.length > 0 && (
        <div className={certificateStyle.certificatesImageContainer}>
          {certificates.map((certificate, index) => {
            return (
              <div className={certificateStyle.certificatesImageWrapper}>
                <img
                  src={baseURL + certificate.certificate_image}
                  className={certificateStyle.certificatesImage}
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Certificates;
