import React from "react";
import { useState, useContext, useEffect } from "react";
import NavigationPath from "../../components/NavigationPath/NavigationPath";
import { GlobalContext } from "../../context/Context";
import Style from "./NewProductsDetails.module.css";
import { getProductDetailsApi } from "../../Api/services";
import config, { baseURL } from "../../Api/config";
import { Link } from "react-router-dom";
import { IoCloudDownloadOutline } from "react-icons/io5";
import { MdDownload } from "react-icons/md";
import parse from "html-react-parser";

const NewProductsDetails = () => {
  const [itemType, setItemType] = useState([]);
  const { navigationPath, setNavigationPath } = useContext(GlobalContext);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [productImageAndDescription, setProductImageAndDescription] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  var colorIndex = 0;
  var colors = [
    "#227fbb",
    "#1aaf5d",
    "#8f3faf",
    "#2b3e51",
    "#00a185",
    "#f2c500",
  ];

  const getColor = () => {
    if (colorIndex < 6) {
      var color = colors[colorIndex];
      colorIndex++;
      return color;
    } else {
      colorIndex = 0;
      var color = colors[colorIndex];
      colorIndex++;

      return color;
    }
  };

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    setNavigationPath([
      { name: "Home", path: "/" },
      { name: "Products", path: "/all-products" },
    ]);

    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await getProductDetailsApi();
      setItemType(response.item_type);
      setProductImageAndDescription(response?.product_image_and_description);
    } catch (error) {
      console.error("Error fetching details:", error);
    }
  };

  const truncateDescription = (description) => {

  const characters = description?.split("");
  if (windowWidth > 720 && characters?.length > 220) {
    return characters.slice(0, 200).join("") + "...";
  }
  if (windowWidth <= 720 && characters?.length > 160) {
    return characters.slice(0, 160).join("") + "...";
  }
  return description;
  };

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
    truncateDescription();
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [windowWidth]);

  const openPopup = (product) => {
    setSelectedProduct(product);
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setSelectedProduct(null);
    setIsPopupOpen(false);
  };

  useEffect(() => {
    if (isPopupOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isPopupOpen]);
  return (
    <div className={Style.mainContainer}>
      <NavigationPath navigationPathArray={navigationPath} />
      <div className={Style.subContainer}>
        <div className={Style.pageTitle}>Products</div>
        {itemType?.length > 0 || productImageAndDescription?.length > 0 ? (
          <div>
            <div className={Style.itemsContainer}>
              {itemType.map((data, index) => (
                data.is_active == true && (
                  <div className={Style.productList}
                    key={index}
                  >
                    <div
                      className={Style.itemTypeContainer}
                      style={{ backgroundColor: getColor() }}>
                      <img
                        className={Style.images}
                        src={
                          data?.logo?.length > 0
                            ? baseURL + data.logo
                            : "product_type_default_image2_removebg.png"
                        }
                      />
                      <div className={Style.itemTypeText}>{data.name}</div>
                    </div>
                    <div className={Style.linkContainer}>
                      {
                        data.PdfFile != null ? (
                          <div className={Style.linkButton}>
                            <Link
                              className={Style.clickHere}
                              to={`${config.baseURL}${data.PdfFile}`}
                              target="_blank">
                              Download details
                            </Link>
                            <MdDownload className={Style.downloadButton} />
                          </div>
                        ) : 
                        null
                      }
                    </div>
                  </div>
                )
              ))}
            </div>
            <div className={`${Style.productImageAndDescriptionContainer}`}>
              {productImageAndDescription?.map((item, index) => {
                return(
                  <div key={index} className={`${Style.productImageAndDescriptionSubContainer}`}>
                    <img 
                      className={`${Style.productImage}`}
                      src={config.baseURL + item?.image}
                      alt=""
                    />
                    <div className={`${Style.productDescription}`}>
                      {parse(truncateDescription(item?.description))}
                    </div>
                    <div className={`${Style.readMoreButton}`}
                      onClick={() => openPopup(item)}
                    >
                      Read more
                    </div>
                  </div>
                );
              })}
            </div>
            {isPopupOpen && (
              <div className={`${Style.popupOverlay}`}>
                <div className={`${Style.popupContainer}`}>
                  <span className={`${Style.closeButton}`} onClick={closePopup}>
                    &times;
                  </span>
                  <img
                    className={`${Style.popupImage}`}
                    src={config.baseURL + selectedProduct?.image}
                    alt=""
                  />
                  <div className={`${Style.popupDescription}`}>
                    {parse(selectedProduct?.description)}
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className={Style.noDetails}>
            <p className={Style.noDetailText}>No details available</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewProductsDetails;
